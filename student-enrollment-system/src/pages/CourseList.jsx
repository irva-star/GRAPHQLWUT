import { useAuth } from '../hooks/useAuth';
import { useQuery, useMutation } from '@apollo/client';
import { GET_COURSES } from '../graphql/queries';
import { ENROLL_COURSE } from '../graphql/mutations';
import { Link } from 'react-router-dom';

function CourseList() {
  const { user } = useAuth();
  const { loading, error, data, refetch } = useQuery(GET_COURSES);
  const [enrollCourse, { error: enrollError }] = useMutation(ENROLL_COURSE, {
    onCompleted: () => {
      // Refetch courses after successful enrollment
      refetch();
    }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const handleEnroll = async (courseId) => {
    try {
      if (!user) {
        throw new Error('Please login to enroll in courses');
      }

      await enrollCourse({
        variables: {
          studentId: user.id,
          courseId: courseId
        }
      });
    } catch (err) {
      console.error('Enrollment error:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Available Courses</h1>
        <div className="flex gap-4">
          <input
            type="search"
            placeholder="Search courses..."
            className="input-field"
          />
        </div>
      </div>

      {enrollError && (
        <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-lg">
          {enrollError.message}
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Course Code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Course Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Section
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Semester
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Enrolled Students
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data?.courses?.map((course) => (
              <tr key={course.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  <Link 
                    to={`/courses/${course.id}`}
                    className="text-primary-600 hover:text-primary-900"
                  >
                    {course.courseCode}
                  </Link>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {course.courseName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {course.section}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {course.semester}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {course.enrolledStudents?.length || 0}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-primary-600 hover:text-primary-900"
                    onClick={() => handleEnroll(course.id)}
                    disabled={!user}
                  >
                    {user ? 'Enroll' : 'Login to Enroll'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CourseList; 