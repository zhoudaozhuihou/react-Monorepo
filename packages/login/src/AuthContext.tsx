import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { AuthState, AuthContextValue, AuthProviderProps, LoginCredentials, User } from './types';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_ERROR' }
  | { type: 'LOGOUT' };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true };
    case 'LOGIN_SUCCESS':
      return {
        isAuthenticated: true,
        user: action.payload,
        loading: false,
      };
    case 'LOGIN_ERROR':
      return { ...state, loading: false };
    case 'LOGOUT':
      return {
        isAuthenticated: false,
        user: null,
        loading: false,
      };
    default:
      return state;
  }
};

const defaultLogin = async (credentials: LoginCredentials): Promise<User> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (credentials.email === 'admin@example.com' && credentials.password === 'admin123') {
    return {
      id: '1',
      email: credentials.email,
      name: 'Admin User',
      role: 'admin',
    };
  }
  
  if (credentials.email === 'user@example.com' && credentials.password === 'user123') {
    return {
      id: '2',
      email: credentials.email,
      name: 'Regular User',
      role: 'user',
    };
  }
  
  throw new Error('Invalid credentials');
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children, customLogin }) => {
  const [authState, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null,
    loading: false,
  });

  const login = useCallback(async (credentials: LoginCredentials) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      const loginFunction = customLogin || defaultLogin;
      const user = await loginFunction(credentials);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'LOGIN_ERROR' });
      throw error;
    }
  }, [customLogin]);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const value: AuthContextValue = {
    authState,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
