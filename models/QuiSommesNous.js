import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const QuiSommesNous = sequelize.define('QuiSommesNous', {
  id:       { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  texte:    { type: DataTypes.TEXT,    allowNull: false },
  videoUrl: { type: DataTypes.STRING },
}, {
  tableName:  'qui_sommes_nous',
  timestamps: false,
});

export default QuiSommesNous;
