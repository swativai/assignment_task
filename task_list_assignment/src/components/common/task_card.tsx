import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import type { Task } from '@/types/task_type';
import { useTasks } from '@/context/useTask';

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const navigate = useNavigate();
  const { markAsCompleted, deleteTask } = useTasks();

  const handleMarkCompleted = () => {
    if (task.status === 'Completed') return;
    markAsCompleted(task.id);
    toast.success('Task marked as completed! ✅');
  };

  const handleDelete = (id: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    deleteTask(id);
    toast.success('Task deleted successfully');
  };

  const handleEdit = () => {
    navigate(`/tasks/edit/${task.id}`);
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div
      className={`border rounded-lg shadow-md p-4 hover:shadow-lg transition ${
        task.status === 'Completed' ? 'bg-gray-50 opacity-75' : 'bg-white'
      }`}
    >
      <div className='flex justify-between items-start mb-3'>
        <h3
          className={`text-lg font-bold text-gray-800 ${
            task.status === 'Completed' ? 'line-through' : ''
          }`}
        >
          {task.title}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
            task.status,
          )}`}
        >
          {task.status}
        </span>
      </div>

      <p className='text-gray-600 text-sm mb-3 line-clamp-2'>
        {task.description}
      </p>

      <div className='flex items-center gap-2 text-sm text-gray-500 mb-4'>
        <span>📅</span>
        <span className='font-medium'>
          Due: {formatDate(task.dueDate.toString())}
        </span>
      </div>

      <div className='flex gap-2'>
        {task.status !== 'Completed' && (
          <>
            <button
              onClick={handleEdit}
              className='flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition'
            >
              Edit
            </button>
            <button
              onClick={handleMarkCompleted}
              className='flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition'
            >
              Complete
            </button>
          </>
        )}
        <button
          onClick={() => handleDelete(task.id)}
          className={`${
            task.status === 'Completed' ? 'flex-1' : ''
          } bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
