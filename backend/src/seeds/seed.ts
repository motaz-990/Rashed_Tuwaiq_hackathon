import 'reflect-metadata';
import { AppDataSource } from '../config/database';
import { User, UserRole } from '../models/User';
import dotenv from 'dotenv';

dotenv.config();

const seedUsers = async () => {
  try {
    await AppDataSource.initialize();
    console.log('Database connected for seeding');

    const userRepository = AppDataSource.getRepository(User);

    // Clear existing users (optional - comment out in production)
    await userRepository.clear();
    console.log('Cleared existing users');

    // Create seed users
    const users = [
      {
        name: 'John Citizen',
        email: 'citizen@example.com',
        password: 'password123',
        role: UserRole.CITIZEN,
        phone: '+966501234567',
      },
      {
        name: 'Sarah Merchant',
        email: 'merchant@example.com',
        password: 'password123',
        role: UserRole.MERCHANT,
        phone: '+966507654321',
      },
      {
        name: 'Ahmed Official',
        email: 'gov@example.com',
        password: 'password123',
        role: UserRole.GOVERNMENT,
        phone: '+966509876543',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: UserRole.ADMIN,
        phone: '+966505555555',
      },
    ];

    for (const userData of users) {
      const user = userRepository.create(userData);
      await userRepository.save(user);
      console.log(`✅ Created user: ${user.email} (${user.role})`);
    }

    console.log('\n🎉 Seeding completed successfully!');
    console.log('\nTest credentials:');
    console.log('Citizen: citizen@example.com / password123');
    console.log('Merchant: merchant@example.com / password123');
    console.log('Government: gov@example.com / password123');
    console.log('Admin: admin@example.com / password123');

    await AppDataSource.destroy();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedUsers();