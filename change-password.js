// Script to change admin password
// Run: node change-password.js

const readline = require('readline');
const mongoose = require('mongoose');
require('dotenv').config({ path: './server/.env' });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Admin model (simplified version)
const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const bcrypt = require('bcryptjs');

adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const Admin = mongoose.model('Admin', adminSchema);

console.log('\n🔑 Deller Autos - Change Admin Password\n');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✓ Connected to MongoDB\n');
    
    rl.question('Enter admin email: ', (email) => {
      rl.question('Enter new password: ', async (newPassword) => {
        rl.close();
        
        try {
          const admin = await Admin.findOne({ email: email.trim() });
          
          if (!admin) {
            console.log('\n✗ Admin not found with email:', email);
            console.log('\nAvailable admins:');
            const admins = await Admin.find({}, 'email username');
            admins.forEach(a => console.log('  -', a.email, '(username:', a.username + ')'));
            process.exit(1);
          }
          
          admin.password = newPassword.trim();
          await admin.save();
          
          console.log('\n✓ Password changed successfully!\n');
          console.log('Login credentials:');
          console.log('  Email:', admin.email);
          console.log('  Username:', admin.username);
          console.log('  New Password:', newPassword.trim());
          console.log('\nYou can now login at: http://localhost:3000/admin/login\n');
          
          process.exit(0);
        } catch (error) {
          console.log('\n✗ Error changing password:', error.message);
          process.exit(1);
        }
      });
    });
  })
  .catch(err => {
    console.log('✗ MongoDB connection error:', err.message);
    process.exit(1);
  });
