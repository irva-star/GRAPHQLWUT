import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from './Course.js';  // Add .js extension

dotenv.config({ path: '../.env' });  // Load environment variables

const courses = [
  
  {
    courseCode: "CS101",
    courseName: "Introduction to Computer Science",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "CS101",
    courseName: "Introduction to Computer Science",
    section: "B",
    semester: "Fall 2025"
  },
  {
    courseCode: "CS101",
    courseName: "Introduction to Computer Science",
    section: "A",
    semester: "Spring 2026"
  },
  {
    courseCode: "CS201",
    courseName: "Data Structures and Algorithms",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "CS205",
    courseName: "Database Systems",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "MATH101",
    courseName: "College Algebra",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "MATH101",
    courseName: "College Algebra",
    section: "B",
    semester: "Fall 2025"
  },
  {
    courseCode: "MATH201",
    courseName: "Calculus I",
    section: "A",
    semester: "Spring 2026"
  },
  {
    courseCode: "ENG101",
    courseName: "Composition I",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "ENG102",
    courseName: "Composition II",
    section: "A",
    semester: "Spring 2026"
  },
  {
    courseCode: "PHYS101",
    courseName: "Introduction to Physics",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "CHEM101",
    courseName: "General Chemistry",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "BIO101",
    courseName: "Introduction to Biology",
    section: "A",
    semester: "Spring 2026"
  },
  {
    courseCode: "HIST101",
    courseName: "World History",
    section: "A",
    semester: "Fall 2025"
  },
  {
    courseCode: "PSYCH101",
    courseName: "Introduction to Psychology",
    section: "A",
    semester: "Spring 2026"
  }
] 
;

async function importCourses() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/student_enrollment');
    console.log('Connected to MongoDB');

    // Drop the collection to remove old indexes
    await mongoose.connection.collection('courses').drop().catch(() => console.log('Collection does not exist yet'));
    
    // Insert new courses
    const result = await Course.insertMany(courses, { ordered: false });
    console.log(`${result.length} courses imported successfully`);

  } catch (err) {
    console.error('Error importing courses:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the import
importCourses();