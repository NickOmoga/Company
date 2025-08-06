import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { Employee } from '../types';
import { employeeAPI } from '../services/api';
import EmployeeTable from './EmployeeTable';
import EmployeeModal from './EmployeeModal';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: #f8fafc;
`;

const Header = styled.div`
  background: white;
  padding: 20px 40px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  color: #333;
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const UserName = styled.span`
  color: #666;
  font-weight: 500;
`;

const LogoutButton = styled.button`
  background: #ef4444;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s ease;

  &:hover {
    background: #dc2626;
  }
`;

const MainContent = styled.div`
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
`;

const Title = styled.h2`
  color: #333;
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
`;

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background: ${props => props.variant === 'secondary' ? '#6b7280' : '#667eea'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: ${props => props.variant === 'secondary' ? '#4b5563' : '#5a67d8'};
    transform: translateY(-2px);
  }
`;

const SearchContainer = styled.div`
  position: relative;
  margin-bottom: 20px;
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 400px;
  padding: 12px 16px 12px 45px;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 8px;
`;

const StatLabel = styled.div`
  color: #666;
  font-weight: 500;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #666;
  font-size: 1.1rem;
`;

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { showNotification } = useNotification();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    // Filter employees based on search term
    if (searchTerm) {
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEmployees(filtered);
    } else {
      setFilteredEmployees(employees);
    }
  }, [searchTerm, employees]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getAll();
      if (response.success && response.data) {
        setEmployees(response.data);
        setFilteredEmployees(response.data);
      } else {
        showNotification('Failed to fetch employees', 'error');
      }
    } catch (error) {
      showNotification('Error fetching employees', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const handleDeleteEmployee = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await employeeAPI.delete(id);
        if (response.success) {
          showNotification('Employee deleted successfully', 'success');
          fetchEmployees();
        } else {
          showNotification('Failed to delete employee', 'error');
        }
      } catch (error) {
        showNotification('Error deleting employee', 'error');
      }
    }
  };

  const handleViewEmployee = async (id: string) => {
    try {
      const response = await employeeAPI.getById(id);
      if (response.success && response.data) {
        setSelectedEmployee(response.data);
      } else {
        showNotification('Failed to fetch employee details', 'error');
      }
    } catch (error) {
      showNotification('Error fetching employee details', 'error');
    }
  };

  const handleSaveEmployee = async (employeeData: Omit<Employee, 'id'>) => {
    try {
      let response;
      if (editingEmployee) {
        response = await employeeAPI.update(editingEmployee.id, employeeData);
        if (response.success) {
          showNotification('Employee updated successfully', 'success');
        }
      } else {
        response = await employeeAPI.create(employeeData);
        if (response.success) {
          showNotification('Employee created successfully', 'success');
        }
      }
      
      if (response.success) {
        setShowModal(false);
        fetchEmployees();
      } else {
        showNotification('Operation failed', 'error');
      }
    } catch (error) {
      showNotification('Error saving employee', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    showNotification('Logged out successfully', 'info');
  };

  if (loading) {
    return (
      <DashboardContainer>
        <Header>
          <Logo>Employee Management</Logo>
          <UserInfo>
            <UserName>Welcome, {user?.username}</UserName>
            <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
          </UserInfo>
        </Header>
        <LoadingContainer>Loading employees...</LoadingContainer>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <Header>
        <Logo>Employee Management</Logo>
        <UserInfo>
          <UserName>Welcome, {user?.username}</UserName>
          <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
        </UserInfo>
      </Header>

      <MainContent>
        <StatsContainer>
          <StatCard>
            <StatNumber>{employees.length}</StatNumber>
            <StatLabel>Total Employees</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{new Set(employees.map(e => e.department)).size}</StatNumber>
            <StatLabel>Departments</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{new Set(employees.map(e => e.position)).size}</StatNumber>
            <StatLabel>Positions</StatLabel>
          </StatCard>
        </StatsContainer>

        <ActionBar>
          <Title>Employee Directory</Title>
          <ActionButtons>
            <ActionButton onClick={handleAddEmployee}>
              ➕ Add Employee
            </ActionButton>
            <ActionButton variant="secondary" onClick={fetchEmployees}>
              🔄 Refresh
            </ActionButton>
          </ActionButtons>
        </ActionBar>

        <SearchContainer>
          <SearchIcon>🔍</SearchIcon>
          <SearchInput
            type="text"
            placeholder="Search employees by name, email, department, or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchContainer>

        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
          onView={handleViewEmployee}
        />

        {showModal && (
          <EmployeeModal
            employee={editingEmployee}
            onSave={handleSaveEmployee}
            onClose={() => setShowModal(false)}
          />
        )}

        {selectedEmployee && (
          <EmployeeModal
            employee={selectedEmployee}
            onClose={() => setSelectedEmployee(null)}
            viewOnly={true}
          />
        )}
      </MainContent>
    </DashboardContainer>
  );
};

export default Dashboard;