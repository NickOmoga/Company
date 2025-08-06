import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const LandingContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ContentCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 60px 40px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 16px;
  font-size: 2.5rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  color: #666;
  margin-bottom: 40px;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const Button = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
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
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 15px;
  padding: 40px;
  max-width: 400px;
  width: 100%;
  position: relative;
`;

const ModalTitle = styled.h2`
  color: #333;
  margin-bottom: 30px;
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Input = styled.input`
  padding: 15px;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  margin-top: 10px;
`;

const SwitchText = styled.p`
  text-align: center;
  margin-top: 20px;
  color: #666;
`;

const SwitchLink = styled.button`
  background: none;
  border: none;
  color: #667eea;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 600;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  
  &:hover {
    color: #333;
  }
`;

const LandingPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const { showNotification } = useNotification();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let success = false;
      
      if (isLogin) {
        success = await login(formData.username, formData.password);
        if (success) {
          showNotification('Login successful!', 'success');
          setShowModal(false);
        } else {
          showNotification('Invalid credentials. Please try again.', 'error');
        }
      } else {
        if (!formData.email) {
          showNotification('Email is required for registration.', 'error');
          setLoading(false);
          return;
        }
        success = await register(formData.username, formData.email, formData.password);
        if (success) {
          showNotification('Registration successful! Welcome!', 'success');
          setShowModal(false);
        } else {
          showNotification('Registration failed. Please try again.', 'error');
        }
      }
    } catch (error) {
      showNotification('An error occurred. Please try again.', 'error');
    }
    
    setLoading(false);
  };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
    });
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  return (
    <LandingContainer>
      <ContentCard>
        <Title>Employee Management System</Title>
        <Subtitle>
          Streamline your workforce management with our comprehensive employee management solution. 
          Track, manage, and organize your team efficiently.
        </Subtitle>
        <Button onClick={() => setShowModal(true)}>
          Get Started
        </Button>
      </ContentCard>

      {showModal && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={closeModal}>×</CloseButton>
            <ModalTitle>{isLogin ? 'Welcome Back' : 'Create Account'}</ModalTitle>
            
            <Form onSubmit={handleSubmit}>
              <Input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleInputChange}
                required
              />
              
              {!isLogin && (
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              )}
              
              <Input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              
              <SubmitButton type="submit" disabled={loading}>
                {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Sign Up')}
              </SubmitButton>
            </Form>

            <SwitchText>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <SwitchLink onClick={switchMode}>
                {isLogin ? 'Sign Up' : 'Sign In'}
              </SwitchLink>
            </SwitchText>
          </ModalContent>
        </ModalOverlay>
      )}
    </LandingContainer>
  );
};

export default LandingPage;