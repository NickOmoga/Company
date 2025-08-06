const axios = require('axios');

// MockAPI.io base configuration
const MOCKAPI_BASE_URL = process.env.MOCKAPI_BASE_URL || 'https://mockapi.io/projects/YOUR_PROJECT_ID';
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
    const response = await mockApiClient.get(`${EMPLOYEES_ENDPOINT}/${id}`);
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
    const response = await mockApiClient.put(`${EMPLOYEES_ENDPOINT}/${id}`, employeeData);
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
    await mockApiClient.delete(`${EMPLOYEES_ENDPOINT}/${id}`);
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
};