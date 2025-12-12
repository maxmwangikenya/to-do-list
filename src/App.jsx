// src/App.jsx
import { Navigate, Route, Routes, useLocation, Outlet } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Tasks from './pages/Tasks';
import Users from './pages/Users';
import Trash from './pages/Trash';
import TaskDetails from './pages/TaskDetails';
import { Toaster } from 'sonner';

function MainLayout() {
  const user = null; // Replace with real auth logic later
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="w-full h-screen flex flex-col md:flex-row">
      {/* Sidebar (desktop only) */}
      <div className="w-1/5 h-screen bg-gray-100 sticky top-0 hidden md:block p-4">
        <h2 className="text-lg font-bold">Task Manager</h2>
        {/* Add real sidebar links later */}
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <Outlet /> {/* This renders child routes like Dashboard, Tasks, etc. */}
      </div>
    </div>
  );
}

function App() {
  return (
    <main>
      <Routes>
        {/* Protected routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="completed/:status" element={<Tasks />} />
          <Route path="in-progress/:status" element={<Tasks />} />
          <Route path="todo/:status" element={<Tasks />} />
          <Route path="team" element={<Users />} />
          <Route path="trashed" element={<Trash />} />
          <Route path="task/:id" element={<TaskDetails />} />
        </Route>

        {/* Public routes */}
        <Route path="login" element={<Login />} />
      </Routes>

      {/* Toast notifications */}
      <Toaster richColors />
    </main>
  );
}

export default App;