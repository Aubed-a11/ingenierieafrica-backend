import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sequelize from './config/db.js';
import { authMiddleware } from './middleware/auth.js';
import authRoutes from './routes/auth.js';
import domaineRoutes from './routes/domaines.js';
import formationRoutes from './routes/formations.js';
import memberRoutes from './routes/members.js';
import projectRoutes from './routes/projects.js';
import directeurRoutes from './routes/directeur.js';
import etudeRoutes from './routes/etudes.js';
import quiSommesNousRoutes from './routes/quiSommesNous.js';
import avisRoutes from './routes/avis.js';
import formationsAvenirRoutes from './routes/formationsAvenir.js';
import contactRoutes from './routes/contact.js';
import partenaireRoutes from './routes/partenaires.js';
import videoRoutes      from './routes/videos.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,x-api-key');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/auth', authRoutes);
app.use(authMiddleware);
app.use('/projects',          projectRoutes);
app.use('/members',           memberRoutes);
app.use('/formations',        formationRoutes);
app.use('/domaines',          domaineRoutes);
app.use('/directeur',         directeurRoutes);
app.use('/etudes',            etudeRoutes);
app.use('/qui-sommes-nous',   quiSommesNousRoutes);
app.use('/avis',              avisRoutes);
app.use('/formations-avenir', formationsAvenirRoutes);
app.use('/contact',           contactRoutes);
app.use('/partenaires',       partenaireRoutes);
app.use('/videos',          videoRoutes);

sequelize.authenticate()
  .then(() => { console.log('MySQL connecté'); return sequelize.sync({ alter: true }); })
  .then(() => { console.log('Tables sync'); })
  .catch(err => console.error('MySQL erreur', err));

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Port ${PORT}`));
