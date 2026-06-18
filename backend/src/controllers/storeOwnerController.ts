import { Request, Response, NextFunction } from 'express';
import { Sequelize } from 'sequelize';
import { Store } from '../models/Store';
import { Rating } from '../models/Rating';
import { User } from '../models/User';

export const getDashboard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ownerId = req.user!.id;
    const { sortBy, order } = req.query;

    const store = await Store.findOne({ where: { owner_id: ownerId } });
    if (!store) {
      return res.status(404).json({ success: false, message: 'No store linked to your account' });
    }

    const avgRatingRes = await Rating.findOne({
      attributes: [[Sequelize.fn('AVG', Sequelize.col('rating')), 'average']],
      where: { store_id: store.id }
    });
    const avgRatingVal = avgRatingRes?.get('average');
    const averageRating = avgRatingVal ? parseFloat(Number(avgRatingVal).toFixed(1)) : 0;

    const totalRatings = await Rating.count({ where: { store_id: store.id } });

    const breakdownRes = await Rating.findAll({
      attributes: ['rating', [Sequelize.fn('COUNT', Sequelize.col('rating')), 'count']],
      where: { store_id: store.id },
      group: ['rating']
    });

    const ratingBreakdown = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    breakdownRes.forEach(row => {
      const rating = row.rating.toString() as keyof typeof ratingBreakdown;
      ratingBreakdown[rating] = parseInt(row.get('count') as string, 10);
    });

    const sortDir = (order as string)?.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    
    let orderClause: any = [];
    if (sortBy === 'rating') {
      orderClause = [['rating', sortDir]];
    } else if (sortBy === 'name') {
      orderClause = [[User, 'name', sortDir]];
    } else if (sortBy === 'email') {
      orderClause = [[User, 'email', sortDir]];
    } else {
      orderClause = [['createdAt', 'DESC']];
    }

    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        }
      ],
      order: orderClause
    });

    const usersWhoRated = ratings.map(r => ({
      userId: r.user.id,
      userName: r.user.name,
      userEmail: r.user.email,
      rating: r.rating,
      ratedAt: r.createdAt
    }));

    res.json({
      success: true,
      message: 'Store dashboard fetched successfully',
      data: {
        store: {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address
        },
        averageRating,
        totalRatings,
        ratingBreakdown,
        usersWhoRated
      }
    });

  } catch (error) {
    next(error);
  }
};
