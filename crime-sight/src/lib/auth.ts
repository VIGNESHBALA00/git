export type UserRole = 'admin' | 'police';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  badgeNumber?: string;
  department?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Mock authentication for demo purposes
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Chief Anderson',
    email: 'chief@police.gov',
    role: 'admin',
    department: 'Central Command'
  },
  {
    id: '2',
    name: 'Officer Martinez',
    email: 'martinez@police.gov',
    role: 'police',
    badgeNumber: '2847',
    department: 'Patrol Division'
  }
];

export const authenticateUser = (email: string, password: string): User | null => {
  // Mock authentication - in real app, this would be JWT-based
  const user = mockUsers.find(u => u.email === email);
  return password === 'demo123' ? user || null : null;
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem('crimeapp_user');
  return userData ? JSON.parse(userData) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem('crimeapp_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('crimeapp_user');
  }
};