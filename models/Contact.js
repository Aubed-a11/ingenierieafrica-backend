import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Contact = sequelize.define('Contact', {
  id:        { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom:       { type: DataTypes.STRING,  allowNull: false },
  email:     { type: DataTypes.STRING,  allowNull: false },
  sujet:     { type: DataTypes.STRING },
  message:   { type: DataTypes.TEXT,    allowNull: false },
  lu:        { type: DataTypes.BOOLEAN, defaultValue: false },
  createdAt: { type: DataTypes.DATE,    defaultValue: DataTypes.NOW },
}, {
  tableName:  'contacts',
  timestamps: false,
});

export default Contact;
