import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserRole = 'employee' | 'manager';

type AuthErrorCode =
  | 'EMAIL_REQUIRED'
  | 'PASSWORD_REQUIRED'
  | 'INVALID_CREDENTIALS'
  | 'UNAUTHORIZED'
  | 'ONLY_REGISTERED_EMPLOYEES';

class AuthError extends Error {
  code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super(code);
    this.code = code;
  }
}

type InternalRole = UserRole;

interface AppUser {
  name: string;
  email: string;
  password: string;
  role: InternalRole;
  isAdmin: boolean;
}

const ADMIN_EMAIL = 'ashutosh@inceptiveconsulting.com';
const ADMIN_PASSWORD = 'admin@123';

const EMPLOYEE_EMAIL = 'Rahul@inceptiveconsulting.com';
const EMPLOYEE_PASSWORD = 'Rahul@123';

const EMPLOYEE_NAMES: string[] = [
  'Kshitija',
  'Sujit Kadam',
  'Ashutosh Wakchaure',
  'Bhushan Gandhale',
  'Umar',
  'Lalit Wagh',
  'Aniket',
  'Prajyot',
  'Rahul Patil',
  'Ishan',
  'Arti',
  'Shubham',
  'Pankaj B.',
  'Afan',
  'Gayatri Patil',
];

const ADMIN_USER: AppUser = {
  name: 'Ashutosh Wakchaure',
  email: ADMIN_EMAIL,
  password: ADMIN_PASSWORD,
  role: 'manager', // treated as Admin in the UI/navigation
  isAdmin: true,
};

const EMPLOYEE_USERS: AppUser[] = EMPLOYEE_NAMES.map((name) => ({
  name,
  email: EMPLOYEE_EMAIL,
  password: EMPLOYEE_PASSWORD,
  role: 'employee',
  isAdmin: false,
}));

const ALL_USERS: AppUser[] = [ADMIN_USER, ...EMPLOYEE_USERS];

const AUTH_STORAGE_KEY = '@inceptive_auth_state';

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const authenticateUser = (email: string, password: string): AppUser => {
  const normalizedEmail = normalizeEmail(email);
  const trimmedPassword = password.trim();

  if (!normalizedEmail) {
    throw new AuthError('EMAIL_REQUIRED');
  }

  if (!trimmedPassword) {
    throw new AuthError('PASSWORD_REQUIRED');
  }

  const isAdminEmail = normalizedEmail === normalizeEmail(ADMIN_EMAIL);
  const isEmployeeEmail = normalizedEmail === normalizeEmail(EMPLOYEE_EMAIL);

  // Only registered employees/admin can log in
  if (!isAdminEmail && !isEmployeeEmail) {
    throw new AuthError('ONLY_REGISTERED_EMPLOYEES');
  }

  if (isAdminEmail) {
    if (trimmedPassword !== ADMIN_PASSWORD) {
      throw new AuthError('INVALID_CREDENTIALS');
    }
    return ADMIN_USER;
  }

  // Employee default credentials
  if (isEmployeeEmail) {
    if (trimmedPassword !== EMPLOYEE_PASSWORD) {
      throw new AuthError('INVALID_CREDENTIALS');
    }

    // Deterministically assign the first registered employee to this session
    const firstEmployee = EMPLOYEE_USERS[0];
    if (!firstEmployee) {
      throw new AuthError('UNAUTHORIZED');
    }
    return firstEmployee;
  }

  // Fallback (should not be reached)
  throw new AuthError('UNAUTHORIZED');
};

interface AuthContextType {
  isAuthenticated: boolean;
  userRole: UserRole;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUserRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('employee');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAuthState();
  }, []);

  const loadAuthState = async () => {
    try {
      const storedState = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (storedState) {
        const { isAuthenticated: storedAuth, userRole: storedRole } = JSON.parse(storedState);
        setIsAuthenticated(storedAuth);
        setUserRole(storedRole);
      }
    } catch (error) {
      console.error('Failed to load auth state', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const user = authenticateUser(email, password);
      setIsAuthenticated(true);
      setUserRole(user.role);
      await AsyncStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ isAuthenticated: true, userRole: user.role }),
      );
    } catch (error) {
      setIsAuthenticated(false);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsAuthenticated(false);
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userRole,
        isLoading,
        login,
        logout,
        setUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
