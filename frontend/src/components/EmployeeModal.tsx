import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Employee } from '../types';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 15px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
`;

const ModalHeader = styled.div<{ viewOnly?: boolean }>`
  background: ${props => props.viewOnly ? '#f8fafc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: ${props => props.viewOnly ? '#374151' : 'white'};
  padding: 30px 40px;
  border-radius: 15px 15px 0 0;
  position: relative;
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 1.8rem;
  font-weight: 600;
`;

const CloseButton = styled.button<{ viewOnly?: boolean }>`
  position: absolute;
  top: 20px;
  right: 25px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: ${props => props.viewOnly ? '#6b7280' : 'rgba(255, 255, 255, 0.8)'};
  transition: color 0.3s ease;
  
  &:hover {
    color: ${props => props.viewOnly ? '#374151' : 'white'};
  }
`;

const ModalBody = styled.div`
  padding: 40px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.95rem;
`;

const Input = styled.input<{ readOnly?: boolean }>`
  padding: 12px 16px;
  border: 2px solid ${props => props.readOnly ? '#e5e7eb' : '#e1e5e9'};
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  background: ${props => props.readOnly ? '#f9fafb' : 'white'};

  &:focus {
    outline: none;
    border-color: ${props => props.readOnly ? '#e5e7eb' : '#667eea'};
  }

  &:disabled {
    background: #f9fafb;
    color: #6b7280;
  }
`;

const Select = styled.select<{ readOnly?: boolean }>`
  padding: 12px 16px;
  border: 2px solid ${props => props.readOnly ? '#e5e7eb' : '#e1e5e9'};
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  background: ${props => props.readOnly ? '#f9fafb' : 'white'};

  &:focus {
    outline: none;
    border-color: ${props => props.readOnly ? '#e5e7eb' : '#667eea'};
  }

  &:disabled {
    background: #f9fafb;
    color: #6b7280;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background: ${props => props.variant === 'secondary' ? '#6b7280' : '#667eea'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  font-size: 1rem;

  &:hover {
    background: ${props => props.variant === 'secondary' ? '#4b5563' : '#5a67d8'};
    transform: translateY(-1px);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
  }
`;

const ViewOnlyBadge = styled.div`
  background: #e0e7ff;
  color: #3730a3;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  display: inline-block;
  margin-bottom: 20px;
`;

const Avatar = styled.div<{ bgColor?: string }>`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#667eea'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 2rem;
  margin: 0 auto 20px;
`;

interface EmployeeModalProps {
  employee?: Employee | null;
  onSave?: (employee: Omit<Employee, 'id'>) => void;
  onClose: () => void;
  viewOnly?: boolean;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({
  employee,
  onSave,
  onClose,
  viewOnly = false,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    department: '',
    salary: '',
    phone: '',
    hireDate: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        position: employee.position || '',
        department: employee.department || '',
        salary: employee.salary?.toString() || '',
        phone: employee.phone || '',
        hireDate: employee.hireDate ? employee.hireDate.split('T')[0] : '',
      });
    }
  }, [employee]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (viewOnly || !onSave) return;

    setLoading(true);
    
    const employeeData = {
      name: formData.name,
      email: formData.email,
      position: formData.position,
      department: formData.department,
      salary: formData.salary ? parseFloat(formData.salary) : undefined,
      phone: formData.phone,
      hireDate: formData.hireDate,
    };

    await onSave(employeeData);
    setLoading(false);
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      '#667eea', '#f093fb', '#4facfe', '#43e97b',
      '#fa709a', '#ffecd2', '#a8edea', '#d299c2'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const departments = [
    'Engineering',
    'Marketing',
    'Sales',
    'HR',
    'Finance',
    'Operations',
    'Design',
    'Product',
    'Customer Support'
  ];

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader viewOnly={viewOnly}>
          <ModalTitle>
            {viewOnly ? 'Employee Details' : employee ? 'Edit Employee' : 'Add New Employee'}
          </ModalTitle>
          <CloseButton viewOnly={viewOnly} onClick={onClose}>×</CloseButton>
        </ModalHeader>

        <ModalBody>
          {viewOnly && (
            <>
              <ViewOnlyBadge>👁️ View Only Mode</ViewOnlyBadge>
              {formData.name && (
                <Avatar bgColor={getAvatarColor(formData.name)}>
                  {formData.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </Avatar>
              )}
            </>
          )}

          <Form onSubmit={handleSubmit}>
            <FormRow>
              <FormGroup>
                <Label>Full Name *</Label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
              <FormGroup>
                <Label>Email Address *</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Position *</Label>
                <Input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
              <FormGroup>
                <Label>Department *</Label>
                <Select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </Select>
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Phone Number</Label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
              <FormGroup>
                <Label>Salary</Label>
                <Input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  min="0"
                  step="1000"
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
            </FormRow>

            <FormGroup>
              <Label>Hire Date</Label>
              <Input
                type="date"
                name="hireDate"
                value={formData.hireDate}
                onChange={handleInputChange}
                readOnly={viewOnly}
                disabled={viewOnly}
              />
            </FormGroup>

            <ButtonGroup>
              <Button type="button" variant="secondary" onClick={onClose}>
                {viewOnly ? 'Close' : 'Cancel'}
              </Button>
              {!viewOnly && (
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : employee ? 'Update Employee' : 'Add Employee'}
                </Button>
              )}
            </ButtonGroup>
          </Form>
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};

export default EmployeeModal;