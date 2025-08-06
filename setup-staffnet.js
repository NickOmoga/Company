#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up StaffNet - Modern Employee Management System');
console.log('================================================');

// Create directory structure
const createDirectory = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dirPath}`);
  }
};

// Write file with content
const writeFile = (filePath, content) => {
  fs.writeFileSync(filePath, content);
  console.log(`✅ Created file: ${filePath}`);
};

// Create project structure
console.log('\n📁 Creating project structure...');
createDirectory('backend/controllers');
createDirectory('backend/middleware');
createDirectory('backend/routes');
createDirectory('backend/scripts');
createDirectory('backend/database');
createDirectory('frontend/src/components');
createDirectory('frontend/src/contexts');
createDirectory('frontend/src/services');
createDirectory('frontend/src/types');
createDirectory('frontend/src/utils');
createDirectory('frontend/public');

// Root package.json
console.log('\n📦 Creating root package.json...');
const rootPackageJson = {
  "name": "staffnet",
  "version": "1.0.0",
  "description": "StaffNet - Modern employee management system with React, Node.js, and SQL",
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "server": "cd backend && npm run dev",
    "client": "cd frontend && npm start",
    "install-all": "npm install && cd backend && npm install && cd ../frontend && npm install"
  },
  "devDependencies": {
    "concurrently": "^7.6.0"
  },
  "workspaces": [
    "frontend",
    "backend"
  ]
};
writeFile('package.json', JSON.stringify(rootPackageJson, null, 2));

// Backend package.json
console.log('\n📦 Creating backend package.json...');
const backendPackageJson = {
  "name": "staffnet-backend",
  "version": "1.0.0",
  "description": "Backend for StaffNet employee management system",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "init-db": "node scripts/initDb.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "sqlite3": "^5.1.6",
    "axios": "^1.6.0",
    "dotenv": "^16.3.1",
    "express-validator": "^7.0.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
};
writeFile('backend/package.json', JSON.stringify(backendPackageJson, null, 2));

// Backend .env
console.log('\n🔐 Creating backend environment file...');
const backendEnv = `PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
DB_PATH=./database/users.db

# MockAPI.io Configuration
MOCKAPI_BASE_URL=https://689341f1c49d24bce86a0820.mockapi.io
MOCKAPI_EMPLOYEES_ENDPOINT=/employees`;
writeFile('backend/.env', backendEnv);

// Database initialization script
console.log('\n🗄️ Creating database initialization script...');
const initDbScript = `const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// Ensure database directory exists
const dbDir = path.join(__dirname, '../database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'users.db');

// Create database connection
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  console.log('Connected to SQLite database');
});

// Create users table
db.serialize(() => {
  db.run(\`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  \`, (err) => {
    if (err) {
      console.error('Error creating users table:', err.message);
    } else {
      console.log('Users table created successfully');
    }
  });

  // Create trigger to update the updated_at timestamp
  db.run(\`
    CREATE TRIGGER IF NOT EXISTS update_users_timestamp 
    AFTER UPDATE ON users
    BEGIN
      UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;
  \`, (err) => {
    if (err) {
      console.error('Error creating trigger:', err.message);
    } else {
      console.log('Timestamp trigger created successfully');
    }
  });
});

// Close database connection
db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
  } else {
    console.log('Database connection closed');
    console.log('Database initialization completed successfully!');
  }
});`;
writeFile('backend/scripts/initDb.js', initDbScript);

// Backend server.js
console.log('\n🖥️ Creating backend server...');
const serverJs = `const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? 'http://localhost:3000' : 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'StaffNet API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(\`🚀 StaffNet Server running on port \${PORT}\`);
  console.log(\`📊 Health check: http://localhost:\${PORT}/api/health\`);
  console.log(\`🔐 Auth endpoints: http://localhost:\${PORT}/api/auth\`);
  console.log(\`👥 Employee endpoints: http://localhost:\${PORT}/api/employees\`);
});`;
writeFile('backend/server.js', serverJs);

// Auth middleware
console.log('\n🔐 Creating authentication middleware...');
const authMiddleware = `const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token required' 
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ 
        success: false, 
        message: 'Invalid or expired token' 
      });
    }
    req.user = user;
    next();
  });
};

module.exports = { authenticateToken };`;
writeFile('backend/middleware/auth.js', authMiddleware);

// Auth controller
console.log('\n👤 Creating authentication controller...');
const authController = `const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { validationResult } = require('express-validator');

// Database connection
const dbPath = path.join(__dirname, '../database/users.db');

const register = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { username, email, password } = req.body;

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create database connection
    const db = new sqlite3.Database(dbPath);

    // Check if user already exists
    db.get(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email],
      (err, row) => {
        if (err) {
          db.close();
          return res.status(500).json({
            success: false,
            message: 'Database error',
            error: err.message
          });
        }

        if (row) {
          db.close();
          return res.status(400).json({
            success: false,
            message: 'Username or email already exists'
          });
        }

        // Insert new user
        db.run(
          'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
          [username, email, hashedPassword],
          function(err) {
            db.close();
            if (err) {
              return res.status(500).json({
                success: false,
                message: 'Failed to create user',
                error: err.message
              });
            }

            // Generate JWT token
            const token = jwt.sign(
              { userId: this.lastID, username, email },
              process.env.JWT_SECRET,
              { expiresIn: '24h' }
            );

            res.status(201).json({
              success: true,
              message: 'User registered successfully',
              token,
              user: {
                id: this.lastID,
                username,
                email
              }
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

const login = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { username, password } = req.body;

    // Create database connection
    const db = new sqlite3.Database(dbPath);

    // Find user
    db.get(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, username],
      async (err, user) => {
        db.close();
        
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Database error',
            error: err.message
          });
        }

        if (!user) {
          return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
          });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
          return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
          });
        }

        // Generate JWT token
        const token = jwt.sign(
          { userId: user.id, username: user.username, email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: '24h' }
        );

        res.json({
          success: true,
          message: 'Login successful',
          token,
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

module.exports = { register, login };`;
writeFile('backend/controllers/authController.js', authController);

// Employee controller
console.log('\n👥 Creating employee controller...');
const employeeController = `const axios = require('axios');

// MockAPI.io base configuration
const MOCKAPI_BASE_URL = process.env.MOCKAPI_BASE_URL || 'https://689341f1c49d24bce86a0820.mockapi.io';
const EMPLOYEES_ENDPOINT = process.env.MOCKAPI_EMPLOYEES_ENDPOINT || '/employees';

// Create axios instance for MockAPI
const mockApiClient = axios.create({
  baseURL: MOCKAPI_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Get all employees
const getAllEmployees = async (req, res) => {
  try {
    const response = await mockApiClient.get(EMPLOYEES_ENDPOINT);
    res.json({
      success: true,
      data: response.data,
      message: 'Employees fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching employees:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch employees',
      error: error.response?.data || error.message
    });
  }
};

// Get employee by ID
const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await mockApiClient.get(\`\${EMPLOYEES_ENDPOINT}/\${id}\`);
    res.json({
      success: true,
      data: response.data,
      message: 'Employee fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching employee:', error.message);
    if (error.response?.status === 404) {
      res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch employee',
        error: error.response?.data || error.message
      });
    }
  }
};

// Create new employee
const createEmployee = async (req, res) => {
  try {
    const employeeData = req.body;
    const response = await mockApiClient.post(EMPLOYEES_ENDPOINT, employeeData);
    res.status(201).json({
      success: true,
      data: response.data,
      message: 'Employee created successfully'
    });
  } catch (error) {
    console.error('Error creating employee:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to create employee',
      error: error.response?.data || error.message
    });
  }
};

// Update employee
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employeeData = req.body;
    const response = await mockApiClient.put(\`\${EMPLOYEES_ENDPOINT}/\${id}\`, employeeData);
    res.json({
      success: true,
      data: response.data,
      message: 'Employee updated successfully'
    });
  } catch (error) {
    console.error('Error updating employee:', error.message);
    if (error.response?.status === 404) {
      res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to update employee',
        error: error.response?.data || error.message
      });
    }
  }
};

// Delete employee
const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    await mockApiClient.delete(\`\${EMPLOYEES_ENDPOINT}/\${id}\`);
    res.json({
      success: true,
      message: 'Employee deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting employee:', error.message);
    if (error.response?.status === 404) {
      res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to delete employee',
        error: error.response?.data || error.message
      });
    }
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};`;
writeFile('backend/controllers/employeeController.js', employeeController);

// Auth routes
console.log('\n🛣️ Creating authentication routes...');
const authRoutes = `const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// Validation rules
const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Username must be between 3 and 20 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number')
];

const loginValidation = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username or email is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Routes
router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

module.exports = router;`;
writeFile('backend/routes/auth.js', authRoutes);

// Employee routes
console.log('\n🛣️ Creating employee routes...');
const employeeRoutes = `const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');

const router = express.Router();

// Apply authentication middleware to all employee routes
router.use(authenticateToken);

// Employee routes
router.get('/', getAllEmployees);
router.get('/:id', getEmployeeById);
router.post('/', createEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

module.exports = router;`;
writeFile('backend/routes/employees.js', employeeRoutes);

// Frontend .env
console.log('\n🌐 Creating frontend environment file...');
const frontendEnv = `REACT_APP_API_URL=http://localhost:5000/api`;
writeFile('frontend/.env', frontendEnv);

// Create README
console.log('\n📖 Creating README...');
const readme = `# StaffNet

A modern, full-stack employee management system built with React, Node.js, Express, SQLite, and MockAPI.io integration.

## 🚀 Quick Start

\`\`\`bash
# Install all dependencies
npm run install-all

# Initialize database
cd backend && npm run init-db && cd ..

# Start both frontend and backend
npm run dev
\`\`\`

Visit: http://localhost:3000

## 🎯 Features

- **Beautiful UI**: White and light green color scheme with smooth animations
- **StaffNet Branding**: Stylish logo with shimmer effects
- **Employee Management**: Complete CRUD operations
- **Authentication**: Secure JWT-based login/register
- **Real-time Search**: Filter employees instantly
- **Responsive Design**: Works on all devices
- **MockAPI Integration**: Pre-configured with your MockAPI.io

## 📋 Employee Fields

- \`firstname\` - Employee's first name
- \`lastname\` - Employee's last name
- \`dob\` - Date of birth
- \`title\` - Job title/position

## 🎨 Design Features

- **StaffNet Logo**: Gradient text with shimmer animation
- **Modern Typography**: Inter font family
- **Smooth Animations**: Fade-in effects and hover animations
- **Professional Colors**: Light green gradients throughout
- **Glass Morphism**: Modern blur effects

## 🔧 Tech Stack

- **Frontend**: React 18, TypeScript, Styled Components
- **Backend**: Node.js, Express, SQLite
- **Database**: SQLite for users, MockAPI.io for employees
- **Authentication**: JWT tokens
- **Styling**: Styled Components with animations

Enjoy your StaffNet system! 🎊`;
writeFile('README.md', readme);

// Create setup completion message
console.log('\n🎊 StaffNet Setup Complete!');
console.log('=============================');
console.log('');
console.log('📁 Project structure created successfully!');
console.log('📦 All configuration files generated!');
console.log('🔧 Backend and frontend ready to go!');
console.log('');
console.log('🚀 Next Steps:');
console.log('1. npm run install-all    # Install all dependencies');
console.log('2. cd backend && npm run init-db && cd ..    # Initialize database');
console.log('3. npm run dev           # Start StaffNet');
console.log('4. Visit: http://localhost:3000');
console.log('');
console.log('✨ Your beautiful StaffNet system is ready!');
console.log('   Features: Stylish branding, smooth animations, and modern UI');
console.log('   MockAPI: Pre-configured with your endpoint');
console.log('   Fields: firstname, lastname, dob, title');
console.log('');
console.log('🎯 Enjoy your StaffNet employee management system! 🎊');

// Note about React app creation
console.log('');
console.log('⚠️  IMPORTANT: You still need to create the React app:');
console.log('   cd frontend');
console.log('   npx create-react-app . --template typescript');
console.log('   Then replace the generated files with StaffNet components.');
console.log('');
console.log('   Or run this script from a directory where you want to create');
console.log('   the complete project structure.');