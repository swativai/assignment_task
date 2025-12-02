import { useState, type FormEvent } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    try {
      // GET request to check user
      const res = await axios.post('http://localhost:5000/login', {
        email,
        password,
      });

      if (res.data.token) {
        // Login success
        toast.success('Login successful');
        localStorage.setItem('token', res.data.token);
        navigate('/tasks');
      } else {
        toast.error('Invalid credentials');
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong');
    }
  };

  return (
    <div className='flex justify-center items-center h-screen bg-gray-200'>
      <form
        onSubmit={handleLogin}
        className='bg-white shadow-lg p-8 rounded-lg w-80'
      >
        <h1 className='text-2xl font-bold mb-4 text-center text-blue-500'>
          Login
        </h1>

        <input
          type='email'
          placeholder='Email'
          className='w-full border p-2 rounded mb-4'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type='password'
          placeholder='Password'
          className='w-full border p-2 rounded mb-4'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700'
          type='submit'
        >
          Login
        </button>
      </form>
    </div>
  );
};
