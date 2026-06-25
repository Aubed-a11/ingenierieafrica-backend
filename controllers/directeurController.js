import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import Directeur from '../models/Directeur.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/directeur');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `directeur-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

export const getDirecteur = async (req, res) => {
  try {
    const directeur = await Directeur.findOne();
    if (!directeur) return res.json(null);
    res.json(directeur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération directeur' });
  }
};

export const createDirecteur = async (req, res) => {
  try {
    const existing = await Directeur.findOne();
    if (existing) return res.status(409).json({ error: 'Un directeur existe déjà. Utilisez PUT pour modifier.' });
    const { nom, titre, presentation } = req.body;
    if (!nom) return res.status(400).json({ error: 'Le champ nom est requis' });
    let imageUrl = req.body.imageUrl || null;
    if (req.file) imageUrl = `/uploads/directeur/${req.file.filename}`;
    const directeur = await Directeur.create({ nom, titre, presentation, imageUrl });
    res.status(201).json(directeur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur création directeur' });
  }
};

export const updateDirecteur = async (req, res) => {
  try {
    const { id } = req.params;
    const directeur = await Directeur.findByPk(id);
    if (!directeur) return res.status(404).json({ error: 'Directeur introuvable' });
    const { nom, titre, presentation } = req.body;
    let imageUrl = req.body.imageUrl || directeur.imageUrl;
    if (req.file) {
      if (directeur.imageUrl) {
        const oldPath = path.join(__dirname, '..', directeur.imageUrl);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      imageUrl = `/uploads/directeur/${req.file.filename}`;
    }
    await directeur.update({
      nom:          nom          ?? directeur.nom,
      titre:        titre        ?? directeur.titre,
      presentation: presentation ?? directeur.presentation,
      imageUrl,
    });
    res.json(directeur);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification directeur' });
  }
};

export const deleteDirecteur = async (req, res) => {
  try {
    const { id } = req.params;
    const directeur = await Directeur.findByPk(id);
    if (!directeur) return res.status(404).json({ error: 'Directeur introuvable' });
    if (directeur.imageUrl) {
      const filePath = path.join(__dirname, '..', directeur.imageUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await directeur.destroy();
    res.json({ success: true, id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression directeur' });
  }
};
