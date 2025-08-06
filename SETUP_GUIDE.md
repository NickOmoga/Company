# Quick Setup Guide

## 🚀 IMPORTANT: MockAPI.io Configuration Required

Before running the application, you MUST configure MockAPI.io:

### Step 1: Create MockAPI.io Account
1. Go to https://mockapi.io/
2. Sign up for a free account
3. Create a new project

### Step 2: Create Employee Resource
1. In your project, create a new resource named "employees"
2. Add these fields:
   - `name` (text)
   - `email` (text)
   - `position` (text)
   - `department` (text)
   - `salary` (number)
   - `phone` (text)
   - `hireDate` (text/date)

### Step 3: Get Your API URL
Copy your project URL (looks like: `https://mockapi.io/projects/YOUR_PROJECT_ID`)

### Step 4: Update Backend Configuration
Edit `backend/.env` and replace:
```env
MOCKAPI_BASE_URL=https://mockapi.io/projects/YOUR_PROJECT_ID
```

## 🏃‍♂️ Quick Start (After MockAPI Setup)

```bash
# Install all dependencies (run once)
npm run install-all

# Start both frontend and backend
npm run dev
```

## 🌐 Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📝 Test the System

1. **Register a new user** (password needs: uppercase, lowercase, number, 6+ chars)
2. **Login** with your credentials
3. **Add sample employees** using the dashboard
4. **Test all CRUD operations** (View, Edit, Delete)

## ❗ Troubleshooting

### If you see "Failed to fetch employees":
- Check your MockAPI.io URL in `backend/.env`
- Ensure your MockAPI project has the "employees" resource
- Verify your MockAPI project is active

### If backend won't start:
- Make sure port 5000 is free
- Check if all dependencies are installed

### If frontend won't connect:
- Verify backend is running on port 5000
- Check `frontend/.env` has correct API URL

## 🎯 What You Need to Provide

To complete the setup, please provide:
1. **Your MockAPI.io project URL**
2. **Any specific employee fields you want** (beyond the standard ones)
3. **Any custom styling preferences**

The system is ready to use once you configure MockAPI.io!