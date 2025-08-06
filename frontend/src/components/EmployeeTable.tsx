import React from 'react';
import styled from 'styled-components';
import { Employee } from '../types';

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`;

const HeaderRow = styled.tr``;

const HeaderCell = styled.th`
  padding: 18px 16px;
  text-align: left;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const TableBody = styled.tbody``;

const BodyRow = styled.tr`
  transition: background-color 0.2s ease;
  border-bottom: 1px solid #f1f5f9;

  &:hover {
    background-color: #f8fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const BodyCell = styled.td`
  padding: 16px;
  color: #374151;
  font-size: 0.95rem;
  vertical-align: middle;
`;

const Avatar = styled.div<{ bgColor?: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#667eea'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.1rem;
  margin-right: 12px;
`;

const EmployeeInfo = styled.div`
  display: flex;
  align-items: center;
`;

const EmployeeDetails = styled.div``;

const EmployeeName = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 2px;
`;

const EmployeeEmail = styled.div`
  color: #6b7280;
  font-size: 0.85rem;
`;

const Badge = styled.span<{ color?: string }>`
  background: ${props => props.color || '#e5e7eb'};
  color: ${props => props.color === '#fef3c7' ? '#92400e' : props.color === '#dcfce7' ? '#166534' : props.color === '#dbeafe' ? '#1e40af' : '#374151'};
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: capitalize;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ActionButton = styled.button<{ variant?: 'view' | 'edit' | 'delete' }>`
  background: ${props => 
    props.variant === 'delete' ? '#ef4444' :
    props.variant === 'edit' ? '#f59e0b' :
    '#3b82f6'
  };
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    background: ${props => 
      props.variant === 'delete' ? '#dc2626' :
      props.variant === 'edit' ? '#d97706' :
      '#2563eb'
    };
    transform: translateY(-1px);
  }
`;

const EmptyState = styled.div`
  padding: 60px 20px;
  text-align: center;
  color: #6b7280;
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 16px;
`;

const EmptyTitle = styled.h3`
  margin: 0 0 8px 0;
  color: #374151;
  font-size: 1.2rem;
  font-weight: 600;
`;

const EmptyText = styled.p`
  margin: 0;
  font-size: 0.95rem;
`;

const SalaryCell = styled(BodyCell)`
  font-weight: 600;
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
  const getAvatarColor = (name: string) => {
    const colors = [
      '#667eea', '#f093fb', '#4facfe', '#43e97b',
      '#fa709a', '#ffecd2', '#a8edea', '#d299c2'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getBadgeColor = (department: string) => {
    const colorMap: { [key: string]: string } = {
      'engineering': '#dcfce7',
      'marketing': '#fef3c7',
      'sales': '#dbeafe',
      'hr': '#f3e8ff',
      'finance': '#fecaca',
      'operations': '#d1fae5',
    };
    return colorMap[department.toLowerCase()] || '#e5e7eb';
  };

  const formatSalary = (salary?: number) => {
    if (!salary) return 'Not specified';
    return `$${salary.toLocaleString()}`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString();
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
            <HeaderCell>Position</HeaderCell>
            <HeaderCell>Department</HeaderCell>
            <HeaderCell>Phone</HeaderCell>
            <HeaderCell>Salary</HeaderCell>
            <HeaderCell>Hire Date</HeaderCell>
            <HeaderCell>Actions</HeaderCell>
          </HeaderRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee) => (
            <BodyRow key={employee.id}>
              <BodyCell>
                <EmployeeInfo>
                  <Avatar bgColor={getAvatarColor(employee.name)}>
                    {employee.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </Avatar>
                  <EmployeeDetails>
                    <EmployeeName>{employee.name}</EmployeeName>
                    <EmployeeEmail>{employee.email}</EmployeeEmail>
                  </EmployeeDetails>
                </EmployeeInfo>
              </BodyCell>
              <BodyCell>{employee.position}</BodyCell>
              <BodyCell>
                <Badge color={getBadgeColor(employee.department)}>
                  {employee.department}
                </Badge>
              </BodyCell>
              <BodyCell>{employee.phone || 'Not provided'}</BodyCell>
              <SalaryCell>{formatSalary(employee.salary)}</SalaryCell>
              <BodyCell>{formatDate(employee.hireDate)}</BodyCell>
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