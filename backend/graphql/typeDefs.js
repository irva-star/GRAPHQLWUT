export default `#graphql
  type Student {
    id: ID!
    studentNumber: String!
    firstName: String!
    lastName: String!
    email: String!
    password: String!
    address: String
    city: String
    phoneNumber: String
    program: String!
    enrolledCourses: [Course!]
    createdAt: String!
  }

  type Course {
    id: ID!
    courseCode: String!
    courseName: String!
    section: String!
    semester: String!
    enrolledStudents: [Student!]
    createdAt: String!
  }

  type AuthPayload {
    token: String!
    student: Student!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
    courses: [Course!]!
    course(id: ID!): Course
    studentCourses(studentId: ID!): [Course!]!
    courseStudents(courseId: ID!): [Student!]!
  }

  type Mutation {
    registerStudent(input: RegisterStudentInput!): AuthPayload!
    loginStudent(email: String!, password: String!): AuthPayload!
    createCourse(input: CreateCourseInput!): Course!
    enrollCourse(studentId: ID!, courseId: ID!): Course!
    dropCourse(studentId: ID!, courseId: ID!): Course!
    changeSection(studentId: ID!, courseId: ID!, newSection: String!): Course!
  }

  input RegisterStudentInput {
    studentNumber: String!
    firstName: String!
    lastName: String!
    email: String!
    password: String!
    address: String
    city: String
    phoneNumber: String
    program: String!
  }

  input CreateCourseInput {
    courseCode: String!
    courseName: String!
    section: String!
    semester: String!
  }
`; 