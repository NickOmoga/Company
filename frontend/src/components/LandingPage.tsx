import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

const LandingContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(34, 197, 94, 0.1) 0%, transparent 70%);
    animation: ${float} 6s ease-in-out infinite;
  }
`;

const ContentCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 60px 40px;
  text-align: center;
  box-shadow: 0 25px 50px rgba(34, 197, 94, 0.15);
  max-width: 500px;
  width: 100%;
  animation: ${fadeIn} 0.8s ease-out;
  border: 1px solid rgba(34, 197, 94, 0.1);
  position: relative;
  z-index: 2;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 24px;
    background: linear-gradient(135deg, rgba(34, 197, 94, 0.05) 0%, rgba(255, 255, 255, 0.1) 100%);
    z-index: -1;
  }
`;

const Title = styled.h1`
  color: #166534;
  margin-bottom: 8px;
  font-size: 3.2rem;
  font-weight: 800;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #166534 0%, #22c55e 50%, #16a34a 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${shimmer} 3s ease-in-out infinite;
  text-shadow: 0 4px 8px rgba(34, 197, 94, 0.1);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    border-radius: 2px;
  }
`;

const Subtitle = styled.p`
  color: #374151;
  margin-bottom: 40px;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-top: 20px;
`;

const Button = styled.button`
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.5s;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(34, 197, 94, 0.4);

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(-1px);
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
  max-width: 400px;
  width: 100%;
  position: relative;
  box-shadow: 0 25px 50px rgba(34, 197, 94, 0.2);
  border: 1px solid rgba(34, 197, 94, 0.1);
  animation: ${slideIn} 0.4s ease-out;
  overflow: hidden;
`;

const ModalHeader = styled.div`
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  padding: 30px 40px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    right: 0;
    height: 20px;
    background: linear-gradient(to bottom, rgba(34, 197, 94, 0.1), transparent);
  }
`;

const ModalTitle = styled.h2`
  color: white;
  margin: 0;
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
`;

const Form = styled.form`
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Input = styled.input`
  padding: 16px 20px;
  border: 2px solid #f0fdf4;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #fafafa;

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
  color: #22c55e;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #16a34a;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
  
  &:hover {
    color: white;
    transform: scale(1.1) rotate(90deg);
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
          showNotification('Welcome back to StaffNet! Login successful 🎉', 'success');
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
          showNotification('Welcome to StaffNet! Registration successful! 🚀', 'success');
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
        <Title>StaffNet</Title>
        <Subtitle>
          Streamline your workforce management with our comprehensive employee management solution. 
          Track, manage, and organize your team efficiently with modern tools and beautiful interface.
        </Subtitle>
        <Button onClick={() => setShowModal(true)}>
          Get Started
        </Button>
      </ContentCard>

      {showModal && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>{isLogin ? 'Welcome Back' : 'Join Us Today'}</ModalTitle>
              <CloseButton onClick={closeModal}>×</CloseButton>
            </ModalHeader>
            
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
                  placeholder="Email Address"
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
                {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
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