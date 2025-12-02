import { useState, useEffect, type ReactNode } from 'react';
import axios from 'axios';
import { generateRandomDate } from '@/utils/generate_random_date';

import type { Task, TodoAPIResponse } from '@/types/task_type';
import { TaskContext } from './task_context';

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get<TodoAPIResponse[]>(
          'https://jsonplaceholder.typicode.com/todos',
        );

        const formatted: Task[] = res.data.slice(0, 20).map((task) => ({
          id: task.id,
          title: task.title,
          description: 'Dummy description',
          status: task.completed
            ? 'Completed'
            : task.id % 3 === 0
            ? 'In Progress'
            : 'Pending',
          dueDate: generateRandomDate(),
        }));

        setTasks(formatted);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const addTask = (newTask: Omit<Task, 'id'>) => {
    setTasks([
      { ...newTask, id: Math.max(0, ...tasks.map((t) => t.id)) + 1 },
      ...tasks,
    ]);
  };

  const updateTask = (id: number, updated: Partial<Task>) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const markAsCompleted = (id: number) => {
    updateTask(id, { status: 'Completed' });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        addTask,
        updateTask,
        deleteTask,
        markAsCompleted,
        isLoading,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
