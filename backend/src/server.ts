import app from './app';
// import { initializeDatabase } from './config/database';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Initialize database connection
    // NOTE: Database connection disabled for demo without PostgreSQL
    // await initializeDatabase();
    console.log('⚠️  Running in MOCK MODE without database');
    console.log('📝 Using mock data for testing');

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 API URL: http://localhost:${PORT}/api`);
      console.log(`\n✅ Test credentials:`);
      console.log(`   Citizen: citizen@example.com / password123`);
      console.log(`   Merchant: merchant@example.com / password123`);
      console.log(`   Government: gov@example.com / password123`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();