const resolvers = {
  Mutation: {
    registerStudent: async (_, { input }) => {
      try {
        console.log('Registration input:', input);
        
        // Check if student exists
        const existingStudent = await Student.findOne({ email: input.email });
        console.log('Existing student check:', existingStudent);
        
        if (existingStudent) {
          console.log('Student already exists with email:', input.email);
          throw new Error('Student already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(input.password, 10);
        
        // Create new student
        const student = new Student({
          ...input,
          password: hashedPassword
        });
        
        console.log('Attempting to save student:', student);
        
        // Save student
        const savedStudent = await student.save();
        console.log('Student saved successfully:', savedStudent);

        // Generate token
        const token = jwt.sign(
          { id: savedStudent._id },
          process.env.JWT_SECRET,
          { expiresIn: '1d' }
        );

        return {
          token,
          student: savedStudent
        };
      } catch (error) {
        console.error('Registration error:', error);
        throw error;
      }
    },
    // ... other resolvers ...
  }
};

export default resolvers; 