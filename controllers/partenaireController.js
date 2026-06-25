import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import Partenaire from '../models/Partenaire.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/partenaires');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `partenaire-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

export const getAllPartenaires = async (req, res) => {
  try {
    const partenaires = await Partenaire.findAll({ order: [['id', 'DESC']] });
    res.json(partenaires);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération partenaires' });
  }
};

export const createPartenaire = async (req, res) => {
  try {
    const { nom, siteWeb, description } = req.body;
    if (!nom) return res.status(400).json({ error: 'Le nom est requis' });
    const logoUrl = req.file ? `/uploads/partenaires/${req.file.filename}` : null;
    const partenaire = await Partenaire.create({ nom, logoUrl, siteWeb: siteWeb||null, description });
    res.status(201).json(partenaire);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout partenaire' });
  }
};

export const updatePartenaire = async (req, res) => {
  try {
    const partenaire = await Partenaire.findByPk(req.params.id);
    if (!partenaire) return res.status(404).json({ error: 'Partenaire introuvable' });
    const { nom, siteWeb, description } = req.body;
    const logoUrl = req.file ? `/uploads/partenaires/${req.file.filename}` : partenaire.logoUrl;
    if (req.file && partenaire.logoUrl) {
      const old = path.join(__dirname, '..', partenaire.logoUrl);
      if (fs.existsSync(old)) fs.unlinkSync(old);
    }
    await partenaire.update({
      nom:         nom         ?? partenaire.nom,
      siteWeb:     siteWeb     ?? partenaire.siteWeb,
      description: description ?? partenaire.description,
      logoUrl,
    });
    res.json(partenaire);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification partenaire' });
  }
};

export const deletePartenaire = async (req, res) => {
  try {
    const partenaire = await Partenaire.findByPk(req.params.id);
    if (!partenaire) return res.status(404).json({ error: 'Partenaire introuvable' });
    if (partenaire.logoUrl) {
      const filePath = path.join(__dirname, '..', partenaire.logoUrl);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await partenaire.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression partenaire' });
  }
};
