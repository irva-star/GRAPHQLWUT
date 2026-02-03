import { gql } from '@apollo/client';

export const LOGIN_STUDENT = gql`
  mutation LoginStudent($email: String!, $password: String!) {
    loginStudent(email: $email, password: $password) {
      token
      student {
        id
        studentNumber
        firstName
        lastName
        email
        program
        enrolledCourses {
          id
          courseCode
          courseName
        }
        createdAt
      }
    }
  }
`;

export const REGISTER_STUDENT = gql`
  mutation RegisterStudent($input: RegisterStudentInput!) {
    registerStudent(input: $input) {
      token
      student {
        id
        studentNumber
        firstName
        lastName
        email
        program
        address
        city
        phoneNumber
        createdAt
      }
    }
  }
`;

export const ENROLL_COURSE = gql`
  mutation EnrollCourse($studentId: ID!, $courseId: ID!) {
    enrollCourse(studentId: $studentId, courseId: $courseId) {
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

export const UNENROLL_COURSE = gql`
  mutation DropCourse($studentId: ID!, $courseId: ID!) {
    dropCourse(studentId: $studentId, courseId: $courseId) {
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

export const CHANGE_SECTION = gql`
  mutation ChangeSection($studentId: ID!, $courseId: ID!, $newSection: String!) {
    changeSection(studentId: $studentId, courseId: $courseId, newSection: $newSection) {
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