import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { User, UserRole } from '../models/User';
import { Store } from '../models/Store';
import { Rating } from '../models/Rating';

export const getDashboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({
      success: true,
      message: 'Dashboard stats fetched successfully',
      data: { totalUsers, totalStores, totalRatings }
    });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, address, role } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name, email, password: hashedPassword, address, role
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, address, role, sortBy, order, page, limit } = req.query;

    const whereClause: any = {};
    if (name) whereClause.name = { [Op.iLike]: `%${name}%` };
    if (email) whereClause.email = { [Op.iLike]: `%${email}%` };
    if (address) whereClause.address = { [Op.iLike]: `%${address}%` };
    if (role) whereClause.role = role;

    const limitNum = parseInt(limit as string) || 10;
    const pageNum = parseInt(page as string) || 1;
    const offset = (pageNum - 1) * limitNum;

    const validSortBy = ['name', 'email', 'address', 'role'];
    const sortCol = validSortBy.includes(sortBy as string) ? (sortBy as string) : 'created_at';
    const sortDir = (order as string)?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    // Literal for average rating across all stores owned by this user
    const avgRatingLiteral = Sequelize.literal(`(
      SELECT ROUND(AVG(r.rating), 1)
      FROM stores s
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE s.owner_id = "User".id
    )`);

    const { rows, count } = await User.findAndCountAll({
      where: whereClause,
      attributes: {
        include: [[avgRatingLiteral, 'averageStoreRating']]
      },
      order: [[sortCol, sortDir]],
      limit: limitNum,
      offset: offset
    });

    res.json({
      success: true,
      message: 'Users fetched successfully',
      data: {
        users: rows.map(u => {
          const userData = u.toJSON() as any;
          return {
            id: userData.id,
            name: userData.name,
            email: userData.email,
            address: userData.address,
            role: userData.role,
            ...(userData.role === UserRole.STORE_OWNER ? { averageStoreRating: parseFloat(userData.averageStoreRating) || 0 } : {})
          };
        }),
        total: count,
        page: pageNum,
        limit: limitNum
      }
    });

  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const avgRatingLiteral = Sequelize.literal(`(
      SELECT ROUND(AVG(r.rating), 1)
      FROM stores s
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE s.owner_id = "User".id
    )`);

    const user = await User.findByPk(req.params.id as string, {
      attributes: {
        include: [[avgRatingLiteral, 'averageStoreRating']]
      }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const userData = user.toJSON() as any;
    delete userData.password;

    if (userData.role !== UserRole.STORE_OWNER) {
      delete userData.averageStoreRating;
    } else {
      userData.averageStoreRating = parseFloat(userData.averageStoreRating) || 0;
    }

    res.json({
      success: true,
      message: 'User details fetched',
      data: userData
    });
  } catch (error) {
    next(error);
  }
};

export const createStore = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, address, owner_id } = req.body;

    if (owner_id) {
      const owner = await User.findByPk(owner_id);
      if (!owner) {
        return res.status(404).json({ success: false, message: 'Owner user not found' });
      }
      if (owner.role !== UserRole.STORE_OWNER) {
        return res.status(400).json({ success: false, message: 'owner_id must belong to a user with role store_owner' });
      }
    }

    const existingStore = await Store.findOne({ where: { email } });
    if (existingStore) {
      return res.status(409).json({ success: false, message: 'Store email already exists' });
    }

    const store = await Store.create({ name, email, address, owner_id });

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      data: store
    });
  } catch (error) {
    next(error);
  }
};

export const getStores = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, address, sortBy, order, page, limit } = req.query;

    const whereClause: any = {};
    if (name) whereClause.name = { [Op.iLike]: `%${name}%` };
    if (email) whereClause.email = { [Op.iLike]: `%${email}%` };
    if (address) whereClause.address = { [Op.iLike]: `%${address}%` };

    const limitNum = parseInt(limit as string) || 10;
    const pageNum = parseInt(page as string) || 1;
    const offset = (pageNum - 1) * limitNum;

    const sortDir = (order as string)?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    
    let orderClause: any = [];
    if (sortBy === 'rating') {
      orderClause = [[Sequelize.literal('"averageRating"'), sortDir]];
    } else {
      const validSortBy = ['name', 'email', 'address'];
      const sortCol = validSortBy.includes(sortBy as string) ? (sortBy as string) : 'created_at';
      orderClause = [[sortCol, sortDir]];
    }

    const avgRatingLiteral = Sequelize.literal(`(
      SELECT ROUND(AVG(rating), 1)
      FROM ratings
      WHERE ratings.store_id = "Store".id
    )`);

    const { rows, count } = await Store.findAndCountAll({
      where: whereClause,
      attributes: {
        include: [[avgRatingLiteral, 'averageRating']]
      },
      order: orderClause,
      limit: limitNum,
      offset: offset
    });

    res.json({
      success: true,
      message: 'Stores fetched successfully',
      data: {
        stores: rows.map(s => {
          const storeData = s.toJSON() as any;
          return {
            id: storeData.id,
            name: storeData.name,
            email: storeData.email,
            address: storeData.address,
            averageRating: parseFloat(storeData.averageRating) || 0
          };
        }),
        total: count,
        page: pageNum,
        limit: limitNum
      }
    });

  } catch (error) {
    next(error);
  }
};
