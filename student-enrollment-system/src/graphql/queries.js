import { gql } from '@apollo/client';

export const GET_COURSES = gql`
  query GetCourses {
    courses {
      id
      courseCode
      courseName
      section
      semester
      enrolledStudents {
        id
        firstName
        lastName
      }
    }
  }
`;

export const GET_STUDENT_COURSES = gql`
  query GetStudentCourses($studentId: ID!) {
    studentCourses(studentId: $studentId) {
      id
      courseCode
      courseName
      section
      semester
      enrolledStudents {
        id
        firstName
        lastName
      }
    }
  }
`;

export const GET_COURSE = gql`
  query GetCourse($id: ID!) {
    course(id: $id) {
      id
      courseCode
      courseName
      section
      semester
      enrolledStudents {
        id
        firstName
        lastName
        email
      }
    }
  }
`;