import { DataTypes, InferAttributes, InferCreationAttributes, Model, Optional, Sequelize } from 'sequelize';

export interface UserAttributes {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}
export type UserCreationAttributes = Optional<UserAttributes, 'id' | 'phone' | 'createdAt' | 'updatedAt'>;

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> implements UserAttributes {
  declare id: string;
  declare name: string;
  declare email: string;
  declare phone: string | null;
  declare password: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

export function initUserModel(sequelize: Sequelize) {
  User.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: true },
    password: { type: DataTypes.STRING, allowNull: false }
  }, {
    sequelize,
    tableName: 'Users'
  });
}
