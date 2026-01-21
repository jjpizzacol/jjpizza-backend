import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing admins (optional - comment out if you want to keep existing admins)
    await Admin.deleteMany({});
    console.log('🗑️  Cleared existing admins');

    // Create default admin
    const admin = new Admin({
      username: 'admin',
      email: 'admin@jjpizza.com',
      password: 'admin123', // Will be hashed automatically
      role: 'superadmin'
    });

    await admin.save();
    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('📋 Login Credentials:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('');
    console.log('⚠️  IMPORTANT: Change this password in production!');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
