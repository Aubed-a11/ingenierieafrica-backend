import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Video = sequelize.define('Video', {
  id:           { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titre:        { type: DataTypes.STRING,  allowNull: false },
  description:  { type: DataTypes.TEXT },
  url:          { type: DataTypes.STRING },
  thumbnailUrl: { type: DataTypes.STRING },
  categorie:    { type: DataTypes.STRING,  defaultValue: 'general' },
  actif:        { type: DataTypes.BOOLEAN, defaultValue: true },
  ordre:        { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'videos', timestamps: true });

export default Video;
