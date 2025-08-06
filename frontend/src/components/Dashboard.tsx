import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { Employee } from '../types';
import { employeeAPI } from '../services/api';
import EmployeeTable from './EmployeeTable';
import EmployeeModal from './EmployeeModal';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
    pointer-events: none;
  }
`;

const Header = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px 40px;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(34, 197, 94, 0.1);
  position: relative;
  z-index: 10;
  animation: ${slideIn} 0.6s ease-out;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Logo = styled.h1`
  color: #166534;
  font-size: 2.2rem;
  font-weight: 800;
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #166534 0%, #22c55e 50%, #16a34a 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${shimmer} 3s ease-in-out infinite;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    border-radius: 1px;
    opacity: 0.7;
  }
`;

const LogoBadge = styled.div`
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  box-shadow: 0 2px 4px rgba(34, 197, 94, 0.2);
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const UserName = styled.span`
  color: #374151;
  font-weight: 600;
  font-size: 1rem;
`;

const LogoutButton = styled.button`
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(239, 68, 68, 0.3);
  }
`;

const MainContent = styled.div`
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 20px;
  animation: ${fadeIn} 0.8s ease-out 0.2s both;
`;

const Title = styled.h2`
  color: #166534;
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
  background: ${props => props.variant === 'secondary' ? 
    'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)' : 
    'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(34, 197, 94, 0.3);
  }
`;

const SearchContainer = styled.div`
  position: relative;
  margin-bottom: 30px;
  animation: ${fadeIn} 0.8s ease-out 0.4s both;
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 16px 20px 16px 50px;
  border: 2px solid rgba(34, 197, 94, 0.1);
  border-radius: 15px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: #22c55e;
    background: white;
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
    transform: translateY(-1px);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: #22c55e;
  font-size: 1.2rem;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
  animation: ${fadeIn} 0.8s ease-out 0.6s both;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.1);
  text-align: center;
  border: 1px solid rgba(34, 197, 94, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(34, 197, 94, 0.15);
  }
`;

const StatNumber = styled.div`
  font-size: 2.8rem;
  font-weight: 700;
  color: #22c55e;
  margin-bottom: 8px;
  animation: ${pulse} 2s ease-in-out infinite;
`;

const StatLabel = styled.div`
  color: #374151;
  font-weight: 600;
  font-size: 1rem;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 300px;
  color: #374151;
  font-size: 1.1rem;
  animation: ${fadeIn} 0.6s ease-out;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #dcfce7;
  border-top: 4px solid #22c55e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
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
        emp.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase())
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
        showNotification(`Successfully loaded ${response.data.length} employees! 📊`, 'success');
      } else {
        showNotification('Failed to fetch employees', 'error');
      }
    } catch (error) {
      showNotification('Error fetching employees. Please check your connection.', 'error');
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
    const employee = employees.find(emp => emp.id === id);
    const employeeName = employee ? `${employee.firstname} ${employee.lastname}` : 'this employee';
    
    if (window.confirm(`Are you sure you want to delete ${employeeName}? This action cannot be undone.`)) {
      try {
        const response = await employeeAPI.delete(id);
        if (response.success) {
          showNotification(`${employeeName} has been deleted successfully! 🗑️`, 'success');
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
      const employeeName = `${employeeData.firstname} ${employeeData.lastname}`;
      
      if (editingEmployee) {
        response = await employeeAPI.update(editingEmployee.id, employeeData);
        if (response.success) {
          showNotification(`${employeeName} has been updated successfully! ✏️`, 'success');
        }
      } else {
        response = await employeeAPI.create(employeeData);
        if (response.success) {
          showNotification(`Welcome ${employeeName} to the team! 🎉`, 'success');
        }
      }
      
      if (response.success) {
        setShowModal(false);
        fetchEmployees();
      } else {
        showNotification('Operation failed. Please try again.', 'error');
      }
    } catch (error) {
      showNotification('Error saving employee. Please check your connection.', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    showNotification('See you later! Logged out successfully 👋', 'info');
  };

  const getUniqueJobTitles = () => {
    return new Set(employees.map(emp => emp.title).filter(title => title));
  };

  if (loading) {
    return (
      <DashboardContainer>
        <Header>
          <LogoContainer>
            <Logo>StaffNet</Logo>
            <LogoBadge>Pro</LogoBadge>
          </LogoContainer>
          <UserInfo>
            <UserName>Welcome, {user?.username}</UserName>
            <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
          </UserInfo>
        </Header>
        <MainContent>
          <LoadingContainer>
            <LoadingSpinner />
            Loading employees...
          </LoadingContainer>
        </MainContent>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <Header>
        <LogoContainer>
          <Logo>StaffNet</Logo>
          <LogoBadge>Pro</LogoBadge>
        </LogoContainer>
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
            <StatNumber>{getUniqueJobTitles().size}</StatNumber>
            <StatLabel>Job Titles</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>{filteredEmployees.length}</StatNumber>
            <StatLabel>Search Results</StatLabel>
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
            placeholder="Search employees by name, job title, or ID..."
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