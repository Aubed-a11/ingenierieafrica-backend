import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Domaine from './Domaine.js';

const Formation = sequelize.define('Formation', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title:       { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  date:        { type: DataTypes.DATE },
  imageUrl:    { type: DataTypes.STRING },
  domaineId:   { type: DataTypes.INTEGER, allowNull: true,
                 references: { model: 'domaines', key: 'id' } },
  createdAt:   { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName:  'formations',
  timestamps: false
});

// Association : une formation appartient à un domaine
Formation.belongsTo(Domaine, { foreignKey: 'domaineId', as: 'domaine' });
Domaine.hasMany(Formation,   { foreignKey: 'domaineId', as: 'formations' });

export default Formation;
