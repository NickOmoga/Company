import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { Employee } from '../types';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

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
  animation: ${fadeIn} 0.3s ease-out;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 20px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 25px 50px rgba(34, 197, 94, 0.2);
  border: 1px solid rgba(34, 197, 94, 0.1);
  animation: ${slideDown} 0.4s ease-out;
`;

const ModalHeader = styled.div<{ viewOnly?: boolean }>`
  background: ${props => props.viewOnly ? 
    'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)' : 
    'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'};
  color: ${props => props.viewOnly ? '#166534' : 'white'};
  padding: 30px 40px;
  border-radius: 20px 20px 0 0;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    right: 0;
    height: 20px;
    background: ${props => props.viewOnly ? 
      'linear-gradient(to bottom, rgba(34, 197, 94, 0.05), transparent)' :
      'linear-gradient(to bottom, rgba(34, 197, 94, 0.1), transparent)'};
  }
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
  font-size: 28px;
  cursor: pointer;
  color: ${props => props.viewOnly ? '#6b7280' : 'rgba(255, 255, 255, 0.8)'};
  transition: all 0.3s ease;
  
  &:hover {
    color: ${props => props.viewOnly ? '#374151' : 'white'};
    transform: scale(1.1) rotate(90deg);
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
  padding: 14px 18px;
  border: 2px solid ${props => props.readOnly ? '#f0fdf4' : '#f0fdf4'};
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: ${props => props.readOnly ? '#f9fafb' : 'white'};

  &:focus {
    outline: none;
    border-color: #22c55e;
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
    transform: translateY(-1px);
  }

  &:disabled {
    background: #f9fafb;
    color: #6b7280;
    border-color: #e5e7eb;
  }
`;

const Select = styled.select<{ readOnly?: boolean }>`
  padding: 14px 18px;
  border: 2px solid ${props => props.readOnly ? '#f0fdf4' : '#f0fdf4'};
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: ${props => props.readOnly ? '#f9fafb' : 'white'};

  &:focus {
    outline: none;
    border-color: #22c55e;
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
    transform: translateY(-1px);
  }

  &:disabled {
    background: #f9fafb;
    color: #6b7280;
    border-color: #e5e7eb;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0fdf4;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background: ${props => props.variant === 'secondary' ? 
    'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)' : 
    'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'};
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(34, 197, 94, 0.3);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  &:active {
    transform: translateY(0);
  }
`;

const ViewOnlyBadge = styled.div`
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  color: #166534;
  padding: 10px 18px;
  border-radius: 25px;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 20px;
  border: 1px solid rgba(34, 197, 94, 0.2);
  animation: ${fadeIn} 0.6s ease-out;
`;

const Avatar = styled.div<{ bgColor?: string }>`
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#22c55e'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 2.2rem;
  margin: 0 auto 20px;
  box-shadow: 0 8px 16px rgba(34, 197, 94, 0.2);
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.8s ease-out 0.2s both;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 12px 24px rgba(34, 197, 94, 0.3);
  }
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
    firstname: '',
    lastname: '',
    dob: '',
    title: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setFormData({
        firstname: employee.firstname || '',
        lastname: employee.lastname || '',
        dob: employee.dob ? employee.dob.split('T')[0] : '',
        title: employee.title || '',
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
      firstname: formData.firstname,
      lastname: formData.lastname,
      dob: formData.dob,
      title: formData.title,
    };

    await onSave(employeeData);
    setLoading(false);
  };

  const getAvatarColor = (firstname: string, lastname: string) => {
    const colors = [
      '#22c55e', '#10b981', '#059669', '#16a34a',
      '#15803d', '#166534', '#14532d', '#065f46'
    ];
    const name = `${firstname}${lastname}`;
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const jobTitles = [
    'Software Engineer',
    'Senior Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Product Manager',
    'Project Manager',
    'UI/UX Designer',
    'Marketing Manager',
    'Sales Representative',
    'HR Specialist',
    'Financial Analyst',
    'Customer Support',
    'Quality Assurance',
    'Business Analyst',
    'System Administrator'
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
              {formData.firstname && formData.lastname && (
                <Avatar bgColor={getAvatarColor(formData.firstname, formData.lastname)}>
                  {`${formData.firstname[0]}${formData.lastname[0]}`.toUpperCase()}
                </Avatar>
              )}
            </>
          )}

          <Form onSubmit={handleSubmit}>
            <FormRow>
              <FormGroup>
                <Label>First Name *</Label>
                <Input
                  type="text"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                  placeholder="Enter first name"
                />
              </FormGroup>
              <FormGroup>
                <Label>Last Name *</Label>
                <Input
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                  placeholder="Enter last name"
                />
              </FormGroup>
            </FormRow>

            <FormRow>
              <FormGroup>
                <Label>Date of Birth *</Label>
                <Input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                />
              </FormGroup>
              <FormGroup>
                <Label>Job Title *</Label>
                <Select
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  readOnly={viewOnly}
                  disabled={viewOnly}
                >
                  <option value="">Select Job Title</option>
                  {jobTitles.map(title => (
                    <option key={title} value={title}>{title}</option>
                  ))}
                </Select>
              </FormGroup>
            </FormRow>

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