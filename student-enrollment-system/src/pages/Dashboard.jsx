import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Welcome, {user?.name || 'Student'}!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Course Registration Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Course Registration</h2>
          <p className="text-gray-600 mb-4">Browse and register for available courses.</p>
          <Link to="/courses" className="btn-primary block text-center">
            View Courses
          </Link>
        </div>

     

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">My Profile</h2>
          <p className="text-gray-600 mb-4">Update your personal information.</p>
          <Link to="/profile" className="btn-primary block text-center">
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard; 