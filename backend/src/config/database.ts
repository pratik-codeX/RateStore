import { Sequelize } from 'sequelize-typescript';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { Store } from '../models/Store';
import { Rating } from '../models/Rating';

dotenv.config();

export const sequelize = new Sequelize({
  database: process.env.DB_NAME || 'store_rating_db',
  dialect: 'postgres',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'password',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  models: [User, Store, Rating],
  logging: false, // Set to console.log to see SQL queries
});
