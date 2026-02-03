import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import CourseList from '../pages/CourseList';
import StudentList from '../pages/StudentList';
import CourseDetails from '../pages/CourseDetails';
import { useAuth } from '../hooks/useAuth';

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={isAuthenticated ? <Dashboard /> : <Login />} 
      />
      <Route 
        path="/courses" 
        element={<CourseList />} 
      />
      <Route 
        path="/courses/:courseId" 
        element={<CourseDetails />} 
      />
      <Route 
        path="/students" 
        element={isAuthenticated ? <StudentList /> : <Login />} 
      />
    </Routes>
  );
}

export default AppRoutes; 