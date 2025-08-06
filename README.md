# Employee Management System

A full-stack employee management system built with React, Node.js, Express, SQLite, and MockAPI.io integration.

## Features

- **User Authentication**: Secure login/register with JWT tokens
- **Employee Management**: Complete CRUD operations for employee records
- **Modern UI**: Beautiful, responsive interface with styled components
- **Real-time Notifications**: Success/error notifications for all operations
- **Search & Filter**: Advanced search functionality across employee data
- **Dashboard Analytics**: Overview statistics and insights
- **MockAPI Integration**: Seamless integration with MockAPI.io for employee data

## Tech Stack

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Styled Components for styling
- Axios for API calls
- Context API for state management

### Backend
- Node.js with Express
- SQLite database for user authentication
- JWT for secure authentication
- Axios for MockAPI.io integration
- Express Validator for input validation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MockAPI.io account and project setup

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd employee-management-system

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. MockAPI.io Configuration

1. Create an account at [MockAPI.io](https://mockapi.io/)
2. Create a new project
3. Create a resource called "employees" with the following schema:

```json
{
  "name": "string",
  "email": "string", 
  "position": "string",
  "department": "string",
  "salary": "number",
  "phone": "string",
  "hireDate": "string"
}
```

4. Note your project URL (e.g., `https://mockapi.io/projects/YOUR_PROJECT_ID`)

### 3. Environment Configuration

#### Backend Configuration (`backend/.env`)
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
DB_PATH=./database/users.db

# MockAPI.io Configuration (REQUIRED - UPDATE THESE VALUES)
MOCKAPI_BASE_URL=https://mockapi.io/projects/YOUR_PROJECT_ID
MOCKAPI_EMPLOYEES_ENDPOINT=/employees
```

#### Frontend Configuration (`frontend/.env`)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Initialize Database

```bash
# From the backend directory
cd backend
npm run init-db
```

### 5. Start the Application

#### Option 1: Start Both Services Simultaneously (Recommended)
```bash
# From the root directory
npm run dev
```

#### Option 2: Start Services Separately

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Employees (Protected Routes)
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Health Check
- `GET /api/health` - API health status

## Usage Guide

### 1. User Registration/Login
1. Visit http://localhost:3000
2. Click "Get Started"
3. Register a new account or login with existing credentials
4. Password requirements: minimum 6 characters with uppercase, lowercase, and number

### 2. Employee Management
Once logged in, you can:
- **View Employees**: Browse all employees in a styled table
- **Search**: Use the search bar to filter employees by name, email, department, or position
- **Add Employee**: Click "Add Employee" to create new records
- **Edit Employee**: Click the edit button on any employee row
- **View Details**: Click "View" to see detailed employee information
- **Delete Employee**: Click delete (with confirmation prompt)

### 3. Dashboard Features
- **Statistics**: View total employees, departments, and positions
- **Search**: Real-time search across all employee fields
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## MockAPI.io Integration Details

The system uses MockAPI.io as the backend for employee data. Your MockAPI should have:

### Employee Schema
```json
{
  "id": "1",
  "name": "John Doe",
  "email": "john.doe@company.com",
  "position": "Software Engineer",
  "department": "Engineering",
  "salary": 75000,
  "phone": "+1-555-0123",
  "hireDate": "2023-01-15"
}
```

### Supported Operations
- GET `/employees` - Fetch all employees
- GET `/employees/:id` - Fetch specific employee
- POST `/employees` - Create new employee
- PUT `/employees/:id` - Update existing employee
- DELETE `/employees/:id` - Remove employee

## Troubleshooting

### Common Issues

1. **Backend won't start**: Check if port 5000 is available
2. **Frontend can't connect**: Verify REACT_APP_API_URL in frontend/.env
3. **MockAPI errors**: Ensure your MockAPI_BASE_URL is correct and includes the full project URL
4. **Database errors**: Run `npm run init-db` from the backend directory
5. **Authentication issues**: Clear browser localStorage and try again

### Database Reset
```bash
cd backend
rm -rf database/
npm run init-db
```

### Port Conflicts
If you need to change ports:
- Backend: Update PORT in `backend/.env`
- Frontend: Update REACT_APP_API_URL in `frontend/.env`

## Development

### Project Structure
```
employee-management-system/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── scripts/
│   └── database/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── services/
│   │   └── types/
│   └── public/
└── README.md
```

### Available Scripts

#### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run install-all` - Install all dependencies

#### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run init-db` - Initialize SQLite database

#### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Security Notes

- Change JWT_SECRET in production
- Use HTTPS in production
- Implement rate limiting for production use
- Consider using a more robust database for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
