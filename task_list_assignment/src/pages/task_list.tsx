import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { TaskCard } from '@/components/common/task_card';
import { useTasks } from '@/context/useTask';

export const TaskList = () => {
  const { tasks, isLoading } = useTasks();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus = statusFilter ? task.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const dateA = new Date(a.dueDate).getTime();
    const dateB = new Date(b.dueDate).getTime();
    return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
  });

  return (
    <div className='min-h-screen bg-gray-50'>
      <nav className='bg-blue-600 text-white p-4 shadow-md'>
        <div className='container mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Task Manager</h1>
          <button
            onClick={handleLogout}
            className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition'
          >
            Logout
          </button>
        </div>
      </nav>

      <div className='container mx-auto p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-3xl font-bold text-gray-800'>My Tasks</h2>
          <button
            onClick={() => navigate('/tasks/add')}
            className='bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition'
          >
            + Add New Task
          </button>
        </div>

        <div className='bg-white p-4 rounded-lg shadow-md mb-6'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Search by Title
              </label>
              <input
                type='text'
                placeholder='Search tasks...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none'
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Filter by Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className='w-full border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none'
              >
                <option value=''>All Status</option>
                <option value='Pending'>Pending</option>
                <option value='In Progress'>In Progress</option>
                <option value='Completed'>Completed</option>
              </select>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                Sort by Due Date
              </label>
              <button
                onClick={() =>
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
                }
                className='w-full border border-gray-300 p-2 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2'
              >
                {sortOrder === 'asc' ? '📅 Oldest First' : '📅 Newest First'}
              </button>
            </div>
          </div>
        </div>

        <div className='mb-4 text-gray-600'>
          Showing {sortedTasks.length} of {tasks.length} tasks
        </div>

        {isLoading ? (
          <div className='text-center py-12'>
            <div className='inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent'></div>
            <p className='mt-4 text-gray-600'>Loading tasks...</p>
          </div>
        ) : sortedTasks.length === 0 ? (
          <div className='text-center py-12 bg-white rounded-lg shadow'>
            <p className='text-gray-500 text-lg'>No tasks found</p>
            <button
              onClick={() => navigate('/tasks/add')}
              className='mt-4 text-blue-600 hover:underline'
            >
              Create your first task
            </button>
          </div>
        ) : (
          <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {sortedTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
