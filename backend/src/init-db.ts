import { sequelize } from './config/database';
import { User, UserRole } from './models/User';
import bcrypt from 'bcryptjs';

const initDB = async () => {
  try {
    // Authenticate connection
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    // Sync models with the database (create tables if they don't exist, alter if they changed)
    await sequelize.sync({ alter: true });
    console.log('All models were synchronized successfully.');

    try {
      await sequelize.query('ALTER TABLE ratings ADD CONSTRAINT rating_check CHECK (rating >= 1 AND rating <= 5);');
      console.log('Added native CHECK constraint to ratings table.');
    } catch (error: any) {
      // Ignore if constraint already exists
    }

    // Check if the default admin user exists
    const adminEmail = 'admin@store.com';
    const existingAdmin = await User.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
      // Create the default admin user
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      await User.create({
        name: 'System Administrator User',
        email: adminEmail,
        password: hashedPassword,
        role: UserRole.ADMIN,
      });
      console.log('Default admin user created successfully.');
    } else {
      console.log('Default admin user already exists. Skipping creation.');
    }

    process.exit(0);
  } catch (error) {
    console.error('Unable to initialize the database:', error);
    process.exit(1);
  }
};

initDB();
