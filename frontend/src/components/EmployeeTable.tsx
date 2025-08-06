import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Employee } from '../types';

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

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.1);
  overflow: hidden;
  border: 1px solid rgba(34, 197, 94, 0.1);
  animation: ${fadeIn} 0.6s ease-out;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
`;

const HeaderRow = styled.tr``;

const HeaderCell = styled.th`
  padding: 20px 18px;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(255, 255, 255, 0.2);
  }
`;

const TableBody = styled.tbody``;

const BodyRow = styled.tr`
  transition: all 0.3s ease;
  border-bottom: 1px solid #f0fdf4;
  animation: ${slideUp} 0.4s ease-out;
  animation-fill-mode: both;

  &:hover {
    background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(34, 197, 94, 0.1);
  }

  &:last-child {
    border-bottom: none;
  }

  ${Array.from({ length: 20 }, (_, i) => `
    &:nth-child(${i + 1}) {
      animation-delay: ${i * 0.05}s;
    }
  `).join('')}
`;

const BodyCell = styled.td`
  padding: 18px;
  color: #374151;
  font-size: 0.95rem;
  vertical-align: middle;
`;

const Avatar = styled.div<{ bgColor?: string }>`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#22c55e'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.1rem;
  margin-right: 14px;
  box-shadow: 0 4px 8px rgba(34, 197, 94, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 12px rgba(34, 197, 94, 0.3);
  }
`;

const EmployeeInfo = styled.div`
  display: flex;
  align-items: center;
`;

const EmployeeDetails = styled.div``;

const EmployeeName = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
  font-size: 1rem;
`;

const EmployeeTitle = styled.div`
  color: #22c55e;
  font-size: 0.85rem;
  font-weight: 500;
`;

const Badge = styled.span`
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
  border: 1px solid rgba(34, 197, 94, 0.2);
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, #bbf7d0 0%, #a7f3d0 100%);
    transform: translateY(-1px);
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button<{ variant?: 'view' | 'edit' | 'delete' }>`
  background: ${props => 
    props.variant === 'delete' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' :
    props.variant === 'edit' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' :
    'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
  };
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`;

const EmptyState = styled.div`
  padding: 80px 20px;
  text-align: center;
  color: #6b7280;
  animation: ${fadeIn} 0.6s ease-out;
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 20px;
  animation: ${fadeIn} 0.8s ease-out 0.2s both;
`;

const EmptyTitle = styled.h3`
  margin: 0 0 12px 0;
  color: #374151;
  font-size: 1.3rem;
  font-weight: 600;
  animation: ${fadeIn} 0.8s ease-out 0.4s both;
`;

const EmptyText = styled.p`
  margin: 0;
  font-size: 1rem;
  animation: ${fadeIn} 0.8s ease-out 0.6s both;
`;

const DateCell = styled(BodyCell)`
  font-weight: 500;
  color: #059669;
`;

interface EmployeeTableProps {
  employees: Employee[];
  onView: (id: string) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  onView,
  onEdit,
  onDelete,
}) => {
  const getAvatarColor = (firstname: string, lastname: string) => {
    const colors = [
      '#22c55e', '#10b981', '#059669', '#16a34a',
      '#15803d', '#166534', '#14532d', '#065f46'
    ];
    const name = `${firstname}${lastname}`;
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Invalid date';
    }
  };

  const calculateAge = (dob: string) => {
    if (!dob) return 'N/A';
    try {
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      
      return `${age} years`;
    } catch {
      return 'N/A';
    }
  };

  if (employees.length === 0) {
    return (
      <TableContainer>
        <EmptyState>
          <EmptyIcon>👥</EmptyIcon>
          <EmptyTitle>No employees found</EmptyTitle>
          <EmptyText>Get started by adding your first employee to the system.</EmptyText>
        </EmptyState>
      </TableContainer>
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <HeaderRow>
            <HeaderCell>Employee</HeaderCell>
            <HeaderCell>Title</HeaderCell>
            <HeaderCell>Date of Birth</HeaderCell>
            <HeaderCell>Age</HeaderCell>
            <HeaderCell>Actions</HeaderCell>
          </HeaderRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee, index) => (
            <BodyRow key={employee.id}>
              <BodyCell>
                <EmployeeInfo>
                  <Avatar bgColor={getAvatarColor(employee.firstname, employee.lastname)}>
                    {`${employee.firstname[0]}${employee.lastname[0]}`.toUpperCase()}
                  </Avatar>
                  <EmployeeDetails>
                    <EmployeeName>
                      {employee.firstname} {employee.lastname}
                    </EmployeeName>
                    <EmployeeTitle>Employee ID: {employee.id}</EmployeeTitle>
                  </EmployeeDetails>
                </EmployeeInfo>
              </BodyCell>
              <BodyCell>
                <Badge>
                  {employee.title}
                </Badge>
              </BodyCell>
              <DateCell>{formatDate(employee.dob)}</DateCell>
              <BodyCell>{calculateAge(employee.dob)}</BodyCell>
              <BodyCell>
                <ActionButtons>
                  <ActionButton variant="view" onClick={() => onView(employee.id)}>
                    👁️ View
                  </ActionButton>
                  <ActionButton variant="edit" onClick={() => onEdit(employee)}>
                    ✏️ Edit
                  </ActionButton>
                  <ActionButton variant="delete" onClick={() => onDelete(employee.id)}>
                    🗑️ Delete
                  </ActionButton>
                </ActionButtons>
              </BodyCell>
            </BodyRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default EmployeeTable;