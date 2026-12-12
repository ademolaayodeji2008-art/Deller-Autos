// Simple Node.js script to create admin account
// Works on Windows, Mac, and Linux
// Run: node create-admin.js

const readline = require('readline');
const http = require('http');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🚗 Deller Autos - Create Admin Account\n');
console.log('Make sure the server is running on port 5000 first!\n');

// Ask for username
rl.question('Username (default: admin): ', (username) => {
  username = username.trim() || 'admin';
  
  // Ask for email
  rl.question('Email (default: admin@dellerautos.com): ', (email) => {
    email = email.trim() || 'admin@dellerautos.com';
    
    // Ask for password
    rl.question('Password (default: admin123): ', (password) => {
      password = password.trim() || 'admin123';
      
      rl.close();
      
      // Create admin
      const data = JSON.stringify({
        username,
        email,
        password
      });
      
      const options = {
        hostname: 'localhost',
        port: 5000,
        path: '/api/auth/register',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': data.length
        }
      };
      
      console.log('\nCreating admin account...\n');
      
      const req = http.request(options, (res) => {
        let responseData = '';
        
        res.on('data', (chunk) => {
          responseData += chunk;
        });
        
        res.on('end', () => {
          if (res.statusCode === 201 || res.statusCode === 200) {
            console.log('✓ Admin account created successfully!\n');
            console.log('Login credentials:');
            console.log('  Username:', username);
            console.log('  Password:', password);
            console.log('  Email:', email);
            console.log('\nYou can now login at: http://localhost:3000/admin/login\n');
          } else {
            console.log('✗ Failed to create admin account\n');
            try {
              const error = JSON.parse(responseData);
              console.log('Error:', error.message || responseData);
            } catch (e) {
              console.log('Error:', responseData);
            }
            console.log('\nCommon issues:');
            console.log('  - Admin already exists (use different username/email)');
            console.log('  - Server not running on port 5000');
            console.log('  - MongoDB not connected\n');
          }
        });
      });
      
      req.on('error', (error) => {
        console.log('✗ Connection failed!\n');
        console.log('Error:', error.message);
        console.log('\nMake sure the server is running:');
        console.log('  npm run server\n');
      });
      
      req.write(data);
      req.end();
    });
  });
});
