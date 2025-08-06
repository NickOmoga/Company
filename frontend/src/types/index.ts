export interface User {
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
}