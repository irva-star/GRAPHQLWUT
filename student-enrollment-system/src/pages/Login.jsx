import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useMutation } from '@apollo/client';
import { LOGIN_STUDENT } from '../graphql/mutations';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loginStudent, { error: mutationError }] = useMutation(LOGIN_STUDENT);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginStudent({
        variables: {
          email: formData.email,
          password: formData.password
        }
      });

      console.log('Login response:', data); // Debug log

      if (data?.loginStudent?.student) {
        const { 
          token,
          student: {
            id,
            studentNumber,
            firstName,
            lastName,
            email,
            program,
            enrolledCourses,
            createdAt
          }
        } = data.loginStudent;

        const studentData = {
          id,
          studentNumber,
          firstName,
          lastName,
          email,
          program,
          enrolledCourses,
          createdAt
        };

        localStorage.setItem('token', token);
        login(studentData);
        navigate('/dashboard');
      } else {
        console.error('Invalid login response:', data);
      }
    } catch (err) {
      console.error('Login error:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Login to Your Account
        </h2>
        
        {mutationError && (
          <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-lg">
            {mutationError.message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>

          <button type="submit" className="btn-primary w-full">
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-700">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login; 