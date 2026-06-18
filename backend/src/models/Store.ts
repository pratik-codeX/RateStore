import { Table, Column, Model, DataType, HasMany, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { User } from './User';
import { Rating } from './Rating';

@Table({ 
  tableName: 'stores', 
  timestamps: true, 
  underscored: true 
})
export class Store extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @Column({
    type: DataType.STRING(60),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    unique: true,
  })
  declare email: string;

  @Column({
    type: DataType.TEXT,
  })
  declare address: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  declare owner_id: string;

  @BelongsTo(() => User, 'owner_id')
  declare owner: User;

  @HasMany(() => Rating)
  declare ratings: Rating[];
}
