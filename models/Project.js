import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Project = sequelize.define('Project', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

  title: { type: DataTypes.STRING, allowNull: false },

  description: { type: DataTypes.TEXT, allowNull: false },

  date: { 
    type: DataTypes.DATE, 
    allowNull: false,
    defaultValue: DataTypes.NOW // 🔥 évite bug si pas envoyé
  },

  imageUrl: { 
    type: DataTypes.STRING, 
    allowNull: true // 🔥 IMPORTANT
  },

  createdAt: { 
    type: DataTypes.DATE, 
    defaultValue: DataTypes.NOW 
  }

}, {
  tableName: 'projects',
  timestamps: false
});

export default Project;