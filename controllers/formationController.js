import Formation from '../models/Formation.js';
import Domaine from '../models/Domaine.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/formations');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `formation-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

export const getAllFormations = async (req, res) => {
  try {
    const formations = await Formation.findAll({
      include: [{ model: Domaine, as: 'domaine', attributes: ['id', 'name'] }],
      order: [['id', 'DESC']],
    });
    res.json(formations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération formations' });
  }
};

export const addFormation = async (req, res) => {
  try {
    const { title, description, date, domaineId } = req.body;
    if (!title) return res.status(400).json({ error: 'Le titre est requis' });
    const imageUrl = req.file ? `/uploads/formations/${req.file.filename}` : null;
    const formation = await Formation.create({
      title, description, date: date || null,
      imageUrl, domaineId: domaineId || null
    });
    // Retourner avec le domaine inclus
    const result = await Formation.findByPk(formation.id, {
      include: [{ model: Domaine, as: 'domaine', attributes: ['id', 'name'] }]
    });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout formation' });
  }
};

export const updateFormation = async (req, res) => {
  try {
    const formation = await Formation.findByPk(req.params.id);
    if (!formation) return res.status(404).json({ error: 'Formation introuvable' });
    const { title, description, date, domaineId } = req.body;
    const imageUrl = req.file ? `/uploads/formations/${req.file.filename}` : formation.imageUrl;
    await formation.update({
      title:       title       ?? formation.title,
      description: description ?? formation.description,
      date:        date        ?? formation.date,
      imageUrl,
      domaineId:   domaineId !== undefined ? (domaineId || null) : formation.domaineId,
    });
    const result = await Formation.findByPk(formation.id, {
      include: [{ model: Domaine, as: 'domaine', attributes: ['id', 'name'] }]
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification formation' });
  }
};

export const deleteFormation = async (req, res) => {
  try {
    const formation = await Formation.findByPk(req.params.id);
    if (!formation) return res.status(404).json({ error: 'Formation introuvable' });
    if (formation.imageUrl) {
      const filePath = path.join(__dirname, '..', formation.imageUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await formation.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression formation' });
  }
};
