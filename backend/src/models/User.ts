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
    type: DataType.STRING(255),
    allowNull: false,
  })
  password!: string;

  @Column({
    type: DataType.TEXT,
  })
  address!: string;

  @Default(UserRole.USER)
  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    allowNull: false,
  })
  role!: UserRole;

  @HasMany(() => Store, 'owner_id')
  stores!: Store[];

  @HasMany(() => Rating)
  ratings!: Rating[];
}
