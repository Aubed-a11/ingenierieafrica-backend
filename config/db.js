import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('africa_admin', 'adminuser', 'motdepasse123', {
  host: '127.0.0.1',
  dialect: 'mysql',
  logging: false,
  port: 3306,
});

export default sequelize;
