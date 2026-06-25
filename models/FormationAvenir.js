import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const FormationAvenir = sequelize.define('FormationAvenir', {
  id:       { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titre:    { type: DataTypes.STRING,  allowNull: false },
  texte:    { type: DataTypes.TEXT },
  videoUrl: { type: DataTypes.STRING },
  imageUrl: { type: DataTypes.STRING },
  statut:   { type: DataTypes.ENUM('actif','inactif'), defaultValue: 'actif' },
  date:     { type: DataTypes.DATEONLY },
}, {
  tableName:  'formations_avenir',
  timestamps: false,
});

export default FormationAvenir;
