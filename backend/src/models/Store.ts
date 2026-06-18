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
  id!: string;

  @Column({
    type: DataType.STRING(60),
    allowNull: false,
  })
  name!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    unique: true,
  })
  email!: string;

  @Column({
    type: DataType.TEXT,
  })
  address!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  owner_id!: string;

  @BelongsTo(() => User, 'owner_id')
  owner!: User;

  @HasMany(() => Rating)
  ratings!: Rating[];
}
