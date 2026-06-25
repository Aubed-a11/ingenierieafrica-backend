import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const EtudeCas = sequelize.define('EtudeCas', {
  id:          { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titre:       { type: DataTypes.STRING,  allowNull: false },
  description: { type: DataTypes.TEXT },
  client:      { type: DataTypes.STRING },
  categorie:   { type: DataTypes.STRING },
  date:        { type: DataTypes.DATEONLY },
  imageAvant:  { type: DataTypes.STRING },
  imageApres:  { type: DataTypes.STRING },
}, {
  tableName:  'etudes',
  timestamps: false,
});

export default EtudeCas;
