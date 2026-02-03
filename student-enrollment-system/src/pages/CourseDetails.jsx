import { useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { useAuth } from '../hooks/useAuth';
import { GET_COURSE } from '../graphql/queries';
import { UNENROLL_COURSE, CHANGE_SECTION } from '../graphql/mutations';
import { useNavigate } from 'react-router-dom';

function CourseDetails() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const { loading, error, data, refetch } = useQuery(GET_COURSE, {
    variables: { id: courseId }
  });

  const [dropCourse, { error: dropError }] = useMutation(UNENROLL_COURSE, {
    onCompleted: () => refetch()
  });

  const [changeSection, { error: changeSectionError }] = useMutation(CHANGE_SECTION, {
    onCompleted: () => refetch()
  });

  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const course = data?.course;
  const isEnrolled = course?.enrolledStudents?.some(student => student.id === user?.id);

  const handleUnenroll = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      await dropCourse({
        variables: {
          studentId: user.id,
          courseId: course.id
        }
      });
      navigate('/courses');
    } catch (err) {
      console.error('Unenroll error:', err);
      if (err.message.includes('Not authenticated')) {
        navigate('/login');
      }
    }
  };

  const handleSectionChange = async (newSection) => {
    if (newSection === course.section) return;
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      await changeSection({
        variables: {
          studentId: user.id,
          courseId: course.id,
          newSection
        }
      });
    } catch (err) {
      console.error('Section change error:', err);
      if (err.message.includes('Not authenticated')) {
        navigate('/login');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {course.courseCode}: {course.courseName}
          </h1>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Section</p>
              <p className="text-lg font-medium">{course.section}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Semester</p>
              <p className="text-lg font-medium">{course.semester}</p>
            </div>
          </div>

          {dropError && (
            <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-lg">
              {dropError.message}
            </div>
          )}

          {changeSectionError && (
            <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-lg">
              {changeSectionError.message}
            </div>
          )}

          {user && isEnrolled && (
            <div className="mb-6 flex items-center gap-4">
              <button
                onClick={handleUnenroll}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Unenroll from Course
              </button>
              
              <div className="flex items-center gap-2">
                <label htmlFor="section-select" className="text-sm font-medium text-gray-700">
                  Change Section:
                </label>
                <select
                  id="section-select"
                  onChange={(e) => handleSectionChange(e.target.value)}
                  className="border rounded p-2"
                  value={course.section}
                >
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">
              Enrolled Students ({course.enrolledStudents.length})
            </h2>
            {user ? (
              <div className="divide-y divide-gray-200">
                {course.enrolledStudents.map((student, index) => (
                  <div key={`${student.id}-${index}`} className="py-4">
                    <p className="font-medium">{student.firstName} {student.lastName}</p>
                    <p className="text-sm text-gray-600">{student.email}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">Please login to view enrolled students</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails; 