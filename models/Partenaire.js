import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Partenaire = sequelize.define('Partenaire', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom:         { type: DataTypes.STRING,  allowNull: false },
  logoUrl:     { type: DataTypes.STRING },
  siteWeb:     { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
}, {
  tableName:  'partenaires',
  timestamps: false,
});

export default Partenaire;
