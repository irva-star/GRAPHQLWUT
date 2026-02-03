import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentNumber: {
    type: String,
    required: [true, 'Student number is required'],
    unique: true
  },
  firstName: {
    type: String,
    required: [true, 'First name is required']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required']
  },
  program: {
    type: String,
    required: [true, 'Program is required']
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  city: {
    type: String,
    required: [true, 'City is required']
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required']
  },
  enrolledCourses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
}, {
  timestamps: true
});

// Add pre-save middleware for any additional processing
studentSchema.pre('save', function(next) {
  console.log('Pre-save middleware running for student:', this);
  next();
});

const Student = mongoose.model('Student', studentSchema);

export default Student; 