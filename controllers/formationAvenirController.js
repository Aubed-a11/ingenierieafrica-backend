import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import FormationAvenir from '../models/FormationAvenir.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/formations-avenir');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `formation-avenir-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

export const getAllFormationsAvenir = async (req, res) => {
  try {
    const { statut } = req.query;
    const where = statut ? { statut } : {};
    const formations = await FormationAvenir.findAll({ where, order: [['id', 'DESC']] });
    res.json(formations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération formations à venir' });
  }
};

export const createFormationAvenir = async (req, res) => {
  try {
    const { titre, texte, videoUrl, statut, date } = req.body;
    if (!titre) return res.status(400).json({ error: 'Le titre est requis' });
    const imageUrl = req.file ? `/uploads/formations-avenir/${req.file.filename}` : null;
    const formation = await FormationAvenir.create({
      titre, texte, videoUrl: videoUrl || null,
      imageUrl, statut: statut || 'actif', date: date || null,
    });
    res.status(201).json(formation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout formation à venir' });
  }
};

export const updateFormationAvenir = async (req, res) => {
  try {
    const formation = await FormationAvenir.findByPk(req.params.id);
    if (!formation) return res.status(404).json({ error: 'Formation introuvable' });
    const { titre, texte, videoUrl, statut, date } = req.body;
    const imageUrl = req.file ? `/uploads/formations-avenir/${req.file.filename}` : formation.imageUrl;
    if (req.file && formation.imageUrl) {
      const old = path.join(__dirname, '..', formation.imageUrl);
      if (fs.existsSync(old)) fs.unlinkSync(old);
    }
    await formation.update({
      titre:    titre    ?? formation.titre,
      texte:    texte    ?? formation.texte,
      videoUrl: videoUrl ?? formation.videoUrl,
      statut:   statut   ?? formation.statut,
      date:     date     ?? formation.date,
      imageUrl,
    });
    res.json(formation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification formation à venir' });
  }
};

export const deleteFormationAvenir = async (req, res) => {
  try {
    const formation = await FormationAvenir.findByPk(req.params.id);
    if (!formation) return res.status(404).json({ error: 'Formation introuvable' });
    if (formation.imageUrl) {
      const filePath = path.join(__dirname, '..', formation.imageUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await formation.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression formation à venir' });
  }
};
