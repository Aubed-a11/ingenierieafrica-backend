import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import Domaine from '../models/Domaine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/domaines');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `domaine-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

export const getAllDomaines = async (req, res) => {
  try {
    const domaines = await Domaine.findAll({ order: [['id', 'DESC']] });
    res.json(domaines);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération domaines' });
  }
};

export const addDomaine = async (req, res) => {
  try {
    const { name, description, videoUrl, actif, sousDescriptions } = req.body;
    if (!name) return res.status(400).json({ error: 'Le nom est requis' });
    const imageUrl = req.file ? `/uploads/domaines/${req.file.filename}` : req.body.imageUrl || null;
    const domaine = await Domaine.create({
      name, description, imageUrl,
      videoUrl:         videoUrl         || null,
      actif:            actif !== undefined ? actif : true,
      sousDescriptions: sousDescriptions  || null,
    });
    res.status(201).json(domaine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout domaine' });
  }
};

export const updateDomaine = async (req, res) => {
  try {
    const { id } = req.params;
    const domaine = await Domaine.findByPk(id);
    if (!domaine) return res.status(404).json({ error: 'Domaine introuvable' });
    const { name, description, videoUrl, actif, sousDescriptions } = req.body;
    const imageUrl = req.file ? `/uploads/domaines/${req.file.filename}` : req.body.imageUrl || domaine.imageUrl;
    await domaine.update({
      name:             name             ?? domaine.name,
      description:      description      ?? domaine.description,
      imageUrl,
      videoUrl:         videoUrl         ?? domaine.videoUrl,
      actif:            actif            !== undefined ? actif : domaine.actif,
      sousDescriptions: sousDescriptions ?? domaine.sousDescriptions,
    });
    res.json(domaine);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification domaine' });
  }
};

export const deleteDomaine = async (req, res) => {
  try {
    const { id } = req.params;
    const domaine = await Domaine.findByPk(id);
    if (!domaine) return res.status(404).json({ error: 'Domaine introuvable' });
    if (domaine.imageUrl) {
      const filePath = path.join(__dirname, '..', domaine.imageUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await domaine.destroy();
    res.json({ success: true, id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression domaine' });
  }
};
