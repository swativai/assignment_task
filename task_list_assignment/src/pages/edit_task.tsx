import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import type { Task } from '@/types/task_type';
import { useTasks } from '@/context/useTask';

export const EditTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { tasks, updateTask } = useTasks();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending' as Task['status'],
    dueDate: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({
    title: '',
    description: '',
    dueDate: '',
  });

  useEffect(() => {
    const task = tasks.find((t) => t.id === Number(id));
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        dueDate: task.dueDate.toISOString().split('T')[0],
      });
    } else {
      toast.error('Task not found');
      navigate('/tasks');
    }
  }, [id, tasks, navigate]);

  const validateForm = () => {
    const newErrors = { title: '', description: '', dueDate: '' };

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.put(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          id: Number(id),
          title: formData.title,
          description: formData.description,
          status: formData.status,
          dueDate: formData.dueDate,
          completed: formData.status === 'Completed',
        },
      );

      console.log('Task updated:', response.data);

      updateTask(Number(id), {
        title: formData.title,
        description: formData.description,
        status: formData.status,
        dueDate: new Date(formData.dueDate),
      });

      toast.success('Task updated successfully! 🎉');
      navigate('/tasks');
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/tasks');
  };

  return (
    <div className='min-h-screen bg-gray-50 py-8'>
      <div className='max-w-2xl mx-auto px-4'>
        <div className='mb-6'>
          <button
            onClick={handleCancel}
            className='text-blue-600 hover:text-blue-800 mb-4 flex items-center gap-2'
          >
            ← Back to Tasks
          </button>
          <h1 className='text-3xl font-bold text-gray-800'>Edit Task</h1>
          <p className='text-gray-600 mt-2'>
            Update task details (Task ID: {id})
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className='bg-white shadow-lg rounded-lg p-6 space-y-6'
        >
          <div>
            <label className='block text-gray-700 font-semibold mb-2'>
              Title <span className='text-red-500'>*</span>
            </label>
            <input
              type='text'
              name='title'
              value={formData.title}
              onChange={handleChange}
              placeholder='Enter task title'
              className={`w-full border ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              } rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none`}
            />
            {errors.title && (
              <p className='text-red-500 text-sm mt-1'>{errors.title}</p>
            )}
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-2'>
              Description <span className='text-red-500'>*</span>
            </label>
            <textarea
              name='description'
              value={formData.description}
              onChange={handleChange}
              placeholder='Enter task description'
              rows={4}
              className={`w-full border ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              } rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none`}
            ></textarea>
            {errors.description && (
              <p className='text-red-500 text-sm mt-1'>{errors.description}</p>
            )}
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-2'>
              Status <span className='text-red-500'>*</span>
            </label>
            <select
              name='status'
              value={formData.status}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none'
            >
              <option value='Pending'>Pending</option>
              <option value='In Progress'>In Progress</option>
              <option value='Completed'>Completed</option>
            </select>
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-2'>
              Due Date <span className='text-red-500'>*</span>
            </label>
            <input
              type='date'
              name='dueDate'
              value={formData.dueDate}
              onChange={handleChange}
              className={`w-full border ${
                errors.dueDate ? 'border-red-500' : 'border-gray-300'
              } rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none`}
            />
            {errors.dueDate && (
              <p className='text-red-500 text-sm mt-1'>{errors.dueDate}</p>
            )}
          </div>

          <div className='flex gap-4 pt-4'>
            <button
              type='submit'
              disabled={isSubmitting}
              className='flex-1 bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition'
            >
              {isSubmitting ? 'Updating Task...' : 'Update Task'}
            </button>
            <button
              type='button'
              onClick={handleCancel}
              disabled={isSubmitting}
              className='flex-1 bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-300 transition'
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
