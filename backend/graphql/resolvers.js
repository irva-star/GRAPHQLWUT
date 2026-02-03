import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Student from '../models/Student.js';
import Course from '../models/Course.js';

const generateToken = (student) => {
  return jwt.sign(
    { 
      id: student._id.toString(),
      email: student.email,
      studentNumber: student.studentNumber,
      firstName: student.firstName,
      lastName: student.lastName
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

export default {
  Query: {
    // Student queries
    students: async (_, __, { user }) => {
      if (!user) throw new Error('Not authenticated');
      return await Student.find().populate('enrolledCourses');
    },
    student: async (_, { id }) => {
      return await Student.findById(id).populate('enrolledCourses');
    },
    
    // Course queries
    courses: async () => {
      return await Course.find().populate('enrolledStudents');
    },
    course: async (_, { id }) => {
      return await Course.findById(id).populate('enrolledStudents');
    },
    
    studentCourses: async (_, { studentId }) => {
      const student = await Student.findById(studentId).populate('enrolledCourses');
      return student.enrolledCourses;
    },
    courseStudents: async (_, { courseId }) => {
      const course = await Course.findById(courseId).populate('enrolledStudents');
      return course.enrolledStudents;
    }
  },

  Mutation: {
    // Auth mutations
    registerStudent: async (_, { input }) => {
      try {
        const { email, password, studentNumber } = input;

        // Check if student already exists
        const existingStudent = await Student.findOne({ 
          $or: [{ email }, { studentNumber }] 
        });
        if (existingStudent) {
          throw new Error('Student already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new student
        const student = new Student({
          ...input,
          password: hashedPassword,
          enrolledCourses: [] // Initialize empty array
        });

        const savedStudent = await student.save();
        console.log('Saved student:', savedStudent); // Add this for debugging

        const token = generateToken(savedStudent);

        return {
          token,
          student: savedStudent
        };
      } catch (error) {
        console.error('Registration error:', error); // Add this for debugging
        throw error;
      }
    },

    loginStudent: async (_, { email, password }) => {
      try {
        // Find student and populate enrolledCourses
        const student = await Student.findOne({ email }).populate('enrolledCourses');
        if (!student) {
          throw new Error('Student not found');
        }

        const isValid = await bcrypt.compare(password, student.password);
        if (!isValid) {
          throw new Error('Invalid password');
        }

        const token = generateToken(student);

        
        const studentObj = {
          id: student._id.toString(), // Explicitly convert _id to id
          studentNumber: student.studentNumber,
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          program: student.program,
          enrolledCourses: student.enrolledCourses.map(course => ({
            id: course._id.toString(),
            courseCode: course.courseCode,
            courseName: course.courseName,
            section: course.section,
            semester: course.semester
          })),
          createdAt: student.createdAt
        };

        console.log('Login response:', { token, student: studentObj }); // Debug log

        return {
          token,
          student: studentObj
        };
      } catch (error) {
        console.error('Login error in resolver:', error); // Debug log
        throw new Error(error.message);
      }
    },

    // Course mutations
    createCourse: async (_, { input }, { user }) => {
      if (!user) throw new Error('Not authenticated');

      const course = new Course(input);
      return await course.save();
    },

    enrollCourse: async (_, { studentId, courseId }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      
      try {
        // Find both documents
        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if (!student || !course) {
          throw new Error('Student or course not found');
        }

        // Check if student is already enrolled
        if (student.enrolledCourses.includes(courseId)) {
          throw new Error('Already enrolled in this course');
        }

        // Add references to each other
        student.enrolledCourses.push(courseId);
        course.enrolledStudents.push(studentId);

        // Save both documents
        await student.save();
        await course.save();

        // Return populated course
        return await Course.findById(courseId).populate('enrolledStudents');
      } catch (error) {
        throw new Error(error.message);
      }
    },

    dropCourse: async (_, { studentId, courseId }, { user }) => {
      if (!user) throw new Error('Not authenticated');

      const course = await Course.findById(courseId);
      const student = await Student.findById(studentId);

      if (!course || !student) {
        throw new Error('Course or student not found');
      }

      // Remove student from course
      course.enrolledStudents = course.enrolledStudents.filter(
        id => id.toString() !== studentId
      );
      await course.save();

      // Remove course from student
      student.enrolledCourses = student.enrolledCourses.filter(
        id => id.toString() !== courseId
      );
      await student.save();

      return course;
    },

    changeSection: async (_, { studentId, courseId, newSection }, { user }) => {
      if (!user) throw new Error('Not authenticated');

      try {
        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if (!student || !course) {
          throw new Error('Student or course not found');
        }

        // Check if student is enrolled in the course
        const isEnrolled = student.enrolledCourses.some(
          courseId => courseId.toString() === course._id.toString()
        );
        
        if (!isEnrolled) {
          throw new Error('Student is not enrolled in this course');
        }

        // Update the section
        course.section = newSection;
        await course.save();

        return await Course.findById(courseId).populate('enrolledStudents');
      } catch (error) {
        throw new Error(error.message);
      }
    }
  }
}; 