import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/login';
import { TaskList } from './pages/task_list';
import { EditTask } from './pages/edit_task';
import { Toaster } from './components/ui/sonner';
import { ProtectedRoute } from './routes/protected_route';
import { TaskProvider } from './context/task_provider';
import { AddTask } from './pages/add_task';

function App() {
  return (
    <>
      <BrowserRouter>
        <TaskProvider>
          <Routes>
            <Route path='/login' element={<Login />} />

            <Route
              path='/tasks'
              element={
                <ProtectedRoute>
                  <TaskList />
                </ProtectedRoute>
              }
            />
            <Route
              path='/tasks/add'
              element={
                <ProtectedRoute>
                  <AddTask />
                </ProtectedRoute>
              }
            />
            <Route
              path='/tasks/edit/:id'
              element={
                <ProtectedRoute>
                  <EditTask />
                </ProtectedRoute>
              }
            />

            <Route path='/' element={<Navigate to='/login' replace />} />
            <Route path='*' element={<Navigate to='/login' replace />} />
          </Routes>
        </TaskProvider>
      </BrowserRouter>
      <Toaster position='top-right' />
    </>
  );
}

export default App;
