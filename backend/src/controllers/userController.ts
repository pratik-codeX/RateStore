import { Request, Response, NextFunction } from 'express';
import { Op, Sequelize } from 'sequelize';
import { Store } from '../models/Store';
import { Rating } from '../models/Rating';

export const getStores = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, address, sortBy, order, page, limit } = req.query;

    const whereClause: any = {};
    if (name) whereClause.name = { [Op.iLike]: `%${name}%` };
    if (address) whereClause.address = { [Op.iLike]: `%${address}%` };

    const limitNum = parseInt(limit as string) || 10;
    const pageNum = parseInt(page as string) || 1;
    const offset = (pageNum - 1) * limitNum;

    const sortDir = (order as string)?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    
    let orderClause: any = [];
    if (sortBy === 'rating') {
      orderClause = [[Sequelize.literal('"averageRating"'), sortDir]];
    } else {
      const validSortBy = ['name', 'address'];
      const sortCol = validSortBy.includes(sortBy as string) ? (sortBy as string) : 'created_at';
      orderClause = [[sortCol, sortDir]];
    }

    const avgRatingLiteral = Sequelize.literal(`(
      SELECT ROUND(AVG(rating), 1)
      FROM ratings
      WHERE ratings.store_id = "Store".id
    )`);

    const includes: any[] = [];
    if (req.user?.id) {
      includes.push({
        model: Rating,
        required: false,
        where: { user_id: req.user.id },
        attributes: ['rating']
      });
    }

    const { rows, count } = await Store.findAndCountAll({
      where: whereClause,
      attributes: {
        include: [[avgRatingLiteral, 'averageRating']]
      },
      include: includes,
      order: orderClause,
      limit: limitNum,
      offset: offset,
      distinct: true // Required when using include to prevent inaccurate count matching JOIN rows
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
            address: storeData.address,
            averageRating: parseFloat(storeData.averageRating) || 0,
            userRating: storeData.ratings && storeData.ratings.length > 0 ? storeData.ratings[0].rating : null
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

export const createRating = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user!.id;

    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ success: false, message: 'Store not found' });
    }

    const existing = await Rating.findOne({ where: { store_id: storeId, user_id: userId } });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Already rated. Use PUT to update.' });
    }

    const newRating = await Rating.create({
      store_id: storeId,
      user_id: userId,
      rating
    });

    res.status(201).json({ success: true, message: 'Rating created successfully', data: newRating });
  } catch (error) {
    next(error);
  }
};

export const updateRating = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const storeId = req.params.storeId;
    const { rating } = req.body;
    const userId = req.user!.id;

    const existing = await Rating.findOne({ where: { store_id: storeId, user_id: userId } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Rating not found' });
    }

    existing.rating = rating;
    await existing.save();

    res.status(200).json({ success: true, message: 'Rating updated successfully', data: existing });
  } catch (error) {
    next(error);
  }
};
