require('dotenv').config();
const User = require('../models/user');
const bcrypt = require('bcrypt');

const createAdmin = async () => {
  try {
    const saltRounds = 10;
    const name = 'Admin User';
    const email = 'admin@example.com';
    const password = 'Admin123!';
    
    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('Admin user already exists!');
      console.log('Email:', email);
      console.log('Password:', password);
      return;
    }
    
    // Hash password
    const hashPassword = await bcrypt.hash(password, saltRounds);
    
    // Create admin user
    const admin = await User.create({
      name,
      email,
      password: hashPassword,
      role: 'admin'
    });
    
    console.log('✅ Admin user created successfully!');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Role: admin');
    console.log('\nYou can now login with these credentials to create products.');
  } catch (error) {
    console.error('Error creating admin:', error);
  }
};

// Run the script
createAdmin().then(() => {
  process.exit(0);
}).catch(error => {
  console.error(error);
  process.exit(1);
});

