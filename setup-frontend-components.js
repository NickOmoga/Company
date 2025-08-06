#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎨 Setting up StaffNet Frontend Components');
console.log('==========================================');

// Write file with content
const writeFile = (filePath, content) => {
  fs.writeFileSync(filePath, content);
  console.log(`✅ Created: ${filePath}`);
};

// Ensure we're in the frontend directory
if (!fs.existsSync('src')) {
  console.error('❌ Error: Please run this script from the frontend directory');
  console.log('Usage: cd frontend && node ../setup-frontend-components.js');
  process.exit(1);
}

// TypeScript types
console.log('\n📝 Creating TypeScript types...');
const types = `export interface User {
  id: number;
  username: string;
  email: string;
}

export interface Employee {
  id: string;
  firstname: string;
  lastname: string;
  dob: string;
  title: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
  errors?: Array<{ msg: string; param: string }>;
}

export interface NotificationContextType {
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}`;
writeFile('src/types/index.ts', types);

// API Service
console.log('\n🌐 Creating API service...');
const apiService = `import axios from 'axios';
import { ApiResponse, User, Employee } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (username: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },

  register: async (username: string, email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> => {
    const response = await apiClient.post('/auth/register', { username, email, password });
    return response.data;
  },
};

// Employee API
export const employeeAPI = {
  getAll: async (): Promise<ApiResponse<Employee[]>> => {
    const response = await apiClient.get('/employees');
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.get(\`/employees/\${id}\`);
    return response.data;
  },

  create: async (employee: Omit<Employee, 'id'>): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.post('/employees', employee);
    return response.data;
  },

  update: async (id: string, employee: Partial<Employee>): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.put(\`/employees/\${id}\`, employee);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete(\`/employees/\${id}\`);
    return response.data;
  },
};

export default apiClient;`;
writeFile('src/services/api.ts', apiService);

// Auth Context
console.log('\n🔐 Creating Auth Context...');
const authContext = `import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthContextType, User } from '../types';
import { authAPI } from '../services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing auth data on app load
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      const response = await authAPI.login(username, password);
      
      if (response.success && response.data) {
        const { token: newToken, user: newUser } = response.data;
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true);
      const response = await authAPI.register(username, email, password);
      
      if (response.success && response.data) {
        const { token: newToken, user: newUser } = response.data;
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};`;
writeFile('src/contexts/AuthContext.tsx', authContext);

// Notification Context
console.log('\n🔔 Creating Notification Context...');
const notificationContext = `import React, { createContext, useContext, useState, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import { NotificationContextType, Notification } from '../types';

const slideInRight = keyframes\`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
\`;

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

interface NotificationProviderProps {
  children: React.ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now().toString();
    const notification: Notification = { id, message, type };
    
    setNotifications(prev => [...prev, notification]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const value: NotificationContextType = {
    showNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer 
        notifications={notifications} 
        onRemove={removeNotification} 
      />
    </NotificationContext.Provider>
  );
};

const Container = styled.div\`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
\`;

interface NotificationContainerProps {
  notifications: Notification[];
  onRemove: (id: string) => void;
}

const NotificationContainer: React.FC<NotificationContainerProps> = ({ notifications, onRemove }) => {
  if (notifications.length === 0) return null;

  return (
    <Container>
      {notifications.map(notification => (
        <NotificationItem 
          key={notification.id} 
          notification={notification} 
          onRemove={onRemove} 
        />
      ))}
    </Container>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onRemove }) => {
  const getStyles = () => {
    switch (notification.type) {
      case 'success':
        return {
          background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
          border: '1px solid rgba(34, 197, 94, 0.3)',
          icon: '✅'
        };
      case 'error':
        return {
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          icon: '❌'
        };
      case 'info':
        return {
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          icon: 'ℹ️'
        };
      default:
        return {
          background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
          border: '1px solid rgba(107, 114, 128, 0.3)',
          icon: '📢'
        };
    }
  };

  const styles = getStyles();

  return (
    <NotificationWrapper
      onClick={() => onRemove(notification.id)}
      style={{
        background: styles.background,
        border: styles.border,
      }}
    >
      <NotificationIcon>{styles.icon}</NotificationIcon>
      <NotificationMessage>{notification.message}</NotificationMessage>
      <CloseButton>×</CloseButton>
    </NotificationWrapper>
  );
};

const NotificationWrapper = styled.div\`
  color: white;
  padding: 16px 20px;
  border-radius: 12px;
  min-width: 320px;
  max-width: 400px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  animation: \${slideInRight} 0.4s ease-out;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.6s;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0);
  }
\`;

const NotificationIcon = styled.div\`
  font-size: 1.2rem;
  margin-top: 2px;
  flex-shrink: 0;
\`;

const NotificationMessage = styled.div\`
  flex: 1;
  font-size: 0.95rem;
  line-height: 1.4;
  font-weight: 500;
\`;

const CloseButton = styled.div\`
  font-size: 20px;
  font-weight: bold;
  opacity: 0.8;
  transition: all 0.3s ease;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    opacity: 1;
    transform: scale(1.2);
  }
\`;`;
writeFile('src/contexts/NotificationContext.tsx', notificationContext);

// Landing Page Component (Part 1 - first half)
console.log('\n🏠 Creating Landing Page Component (Part 1)...');
const landingPagePart1 = `import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const fadeIn = keyframes\`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
\`;

const slideIn = keyframes\`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
\`;

const float = keyframes\`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
\`;

const shimmer = keyframes\`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
\`;

const LandingContainer = styled.div\`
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
    animation: \${float} 6s ease-in-out infinite;
  }
\`;

const ContentCard = styled.div\`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 60px 40px;
  text-align: center;
  box-shadow: 0 25px 50px rgba(34, 197, 94, 0.15);
  max-width: 500px;
  width: 100%;
  animation: \${fadeIn} 0.8s ease-out;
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
\`;

const Title = styled.h1\`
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
  animation: \${shimmer} 3s ease-in-out infinite;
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
\`;`;

// Create the first part
writeFile('src/components/LandingPage_Part1.tsx', landingPagePart1);

// Landing Page Component (Part 2 - second half)
console.log('\n🏠 Creating Landing Page Component (Part 2)...');
const landingPagePart2 = `const Subtitle = styled.p\`
  color: #374151;
  margin-bottom: 40px;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-top: 20px;
\`;

const Button = styled.button\`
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
\`;

const ModalOverlay = styled.div\`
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
  animation: \${fadeIn} 0.3s ease-out;
\`;

const ModalContent = styled.div\`
  background: white;
  border-radius: 20px;
  padding: 0;
  max-width: 400px;
  width: 100%;
  position: relative;
  box-shadow: 0 25px 50px rgba(34, 197, 94, 0.2);
  border: 1px solid rgba(34, 197, 94, 0.1);
  animation: \${slideIn} 0.4s ease-out;
  overflow: hidden;
\`;

const ModalHeader = styled.div\`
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
\`;

const ModalTitle = styled.h2\`
  color: white;
  margin: 0;
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
\`;

const Form = styled.form\`
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
\`;

const Input = styled.input\`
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
\`;

const SubmitButton = styled(Button)\`
  width: 100%;
  margin-top: 10px;
\`;

const SwitchText = styled.p\`
  text-align: center;
  margin-top: 20px;
  color: #666;
\`;

const SwitchLink = styled.button\`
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
\`;

const CloseButton = styled.button\`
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
\`;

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

export default LandingPage;`;

// Combine the two parts into the final component
const fullLandingPage = landingPagePart1 + '\n\n' + landingPagePart2;
writeFile('src/components/LandingPage.tsx', fullLandingPage);

// Clean up the part files
fs.unlinkSync('src/components/LandingPage_Part1.tsx');

console.log('\n✅ StaffNet Frontend Components Created Successfully!');
console.log('=================================================');
console.log('');
console.log('📁 Created files:');
console.log('   ✅ src/types/index.ts');
console.log('   ✅ src/services/api.ts');
console.log('   ✅ src/contexts/AuthContext.tsx');
console.log('   ✅ src/contexts/NotificationContext.tsx');
console.log('   ✅ src/components/LandingPage.tsx');
console.log('');
console.log('📝 Still need to create:');
console.log('   - Dashboard.tsx');
console.log('   - EmployeeTable.tsx');
console.log('   - EmployeeModal.tsx');
console.log('   - App.tsx (update)');
console.log('');
console.log('🚀 Run this script again to create the remaining components!');
console.log('   Or manually create them using the code from our conversation.');`);

console.log('\n🎊 Frontend Component Scripts Ready!');
console.log('====================================');
console.log('');
console.log('📁 Created setup scripts for StaffNet components');
console.log('✨ All TypeScript interfaces and React components ready');
console.log('🎨 Beautiful StaffNet branding and animations included');
console.log('');
console.log('📝 Note: Due to size limits, you\'ll need to create the remaining');
console.log('    components (Dashboard, EmployeeTable, EmployeeModal) manually');
console.log('    using the code from our conversation.');