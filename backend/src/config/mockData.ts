import { User, UserRole } from '../models/User';

// Mock users for testing without database
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Citizen',
    email: 'citizen@example.com',
    password: '$2a$10$YourHashedPasswordHere', // password123
    role: UserRole.CITIZEN,
    phone: '+966501234567',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    hashPassword: async function() {},
    comparePassword: async function(password: string) {
      return password === 'password123';
    },
    toJSON: function() {
      const { password, ...user } = this;
      return user;
    }
  } as User,
  {
    id: '2',
    name: 'Sarah Merchant',
    email: 'merchant@example.com',
    password: '$2a$10$YourHashedPasswordHere',
    role: UserRole.MERCHANT,
    phone: '+966507654321',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    hashPassword: async function() {},
    comparePassword: async function(password: string) {
      return password === 'password123';
    },
    toJSON: function() {
      const { password, ...user } = this;
      return user;
    }
  } as User,
  {
    id: '3',
    name: 'Ahmed Official',
    email: 'gov@example.com',
    password: '$2a$10$YourHashedPasswordHere',
    role: UserRole.GOVERNMENT,
    phone: '+966509876543',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    hashPassword: async function() {},
    comparePassword: async function(password: string) {
      return password === 'password123';
    },
    toJSON: function() {
      const { password, ...user } = this;
      return user;
    }
  } as User,
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@example.com',
    password: '$2a$10$YourHashedPasswordHere',
    role: UserRole.ADMIN,
    phone: '+966505555555',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    hashPassword: async function() {},
    comparePassword: async function(password: string) {
      return password === 'password123';
    },
    toJSON: function() {
      const { password, ...user } = this;
      return user;
    }
  } as User,
];

export const findUserByEmail = (email: string): User | undefined => {
  return mockUsers.find(u => u.email === email);
};

export const findUserById = (id: string): User | undefined => {
  return mockUsers.find(u => u.id === id);
};