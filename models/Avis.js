import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Avis = sequelize.define('Avis', {
  id:        { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom:       { type: DataTypes.STRING,  allowNull: false },
  email:     { type: DataTypes.STRING },
  message:   { type: DataTypes.TEXT,    allowNull: false },
  note:      { type: DataTypes.INTEGER, defaultValue: 5 },
  statut:    { type: DataTypes.ENUM('publie','cache'), defaultValue: 'cache' },
  createdAt: { type: DataTypes.DATE,    defaultValue: DataTypes.NOW },
}, {
  tableName:  'avis',
  timestamps: false,
});

export default Avis;
