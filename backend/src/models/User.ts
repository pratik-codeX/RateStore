import { Table, Column, Model, DataType, HasMany, Default } from 'sequelize-typescript';
import { Store } from './Store';
import { Rating } from './Rating';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  STORE_OWNER = 'store_owner',
}

@Table({ 
  tableName: 'users', 
  timestamps: true, 
  underscored: true 
})
export class User extends Model {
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
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare password: string;

  @Column({
    type: DataType.TEXT,
  })
  declare address: string;

  @Default(UserRole.USER)
  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    allowNull: false,
  })
  declare role: UserRole;

  @HasMany(() => Store, 'owner_id')
  declare stores: Store[];

  @HasMany(() => Rating)
  declare ratings: Rating[];
}
