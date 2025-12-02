import { createContext } from 'react';
import type { Task } from '@/types/task_type';

export interface TaskContextType {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: number, updatedTask: Partial<Task>) => void;
  deleteTask: (id: number) => void;
  markAsCompleted: (id: number) => void;
  isLoading: boolean;
}

export const TaskContext = createContext<TaskContextType | undefined>(
  undefined,
);
