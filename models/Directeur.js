import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Directeur = sequelize.define('Directeur', {
  id:           { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom:          { type: DataTypes.STRING,  allowNull: false },
  titre:        { type: DataTypes.STRING },
  presentation: { type: DataTypes.TEXT },
  imageUrl:     { type: DataTypes.STRING },
}, {
  tableName:  'directeur',
  timestamps: false,
});

export default Directeur;
