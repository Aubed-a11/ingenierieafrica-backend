import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import EtudeCas from '../models/EtudeCas.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/etudes');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext    = path.extname(file.originalname);
    const prefix = file.fieldname === 'photoBefore' ? 'avant' : 'apres';
    cb(null, `etude-${prefix}-${Date.now()}${ext}`);
  },
});
export const upload = multer({ storage });

const removeFile = (imageUrl) => {
  if (!imageUrl) return;
  const filePath = path.join(__dirname, '..', imageUrl);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

export const getAllEtudes = async (req, res) => {
  try {
    const etudes = await EtudeCas.findAll({ order: [['id', 'DESC']] });
    res.json(etudes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération études de cas' });
  }
};

export const getEtudeById = async (req, res) => {
  try {
    const etude = await EtudeCas.findByPk(req.params.id);
    if (!etude) return res.status(404).json({ error: 'Étude introuvable' });
    res.json(etude);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération étude' });
  }
};

export const createEtude = async (req, res) => {
  try {
    const { titre, description, client, categorie, date } = req.body;
    if (!titre) return res.status(400).json({ error: 'Le champ titre est requis' });
    let imageAvant = req.body.imageAvant || null;
    let imageApres = req.body.imageApres || null;
    if (req.files?.photoBefore?.[0]) imageAvant = `/uploads/etudes/${req.files.photoBefore[0].filename}`;
    if (req.files?.photoAfter?.[0])  imageApres = `/uploads/etudes/${req.files.photoAfter[0].filename}`;
    const etude = await EtudeCas.create({ titre, description, client, categorie, date: date || null, imageAvant, imageApres });
    res.status(201).json(etude);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur création étude de cas' });
  }
};

export const updateEtude = async (req, res) => {
  try {
    const { id } = req.params;
    const etude = await EtudeCas.findByPk(id);
    if (!etude) return res.status(404).json({ error: 'Étude introuvable' });
    const { titre, description, client, categorie, date } = req.body;
    let imageAvant = req.body.imageAvant || etude.imageAvant;
    let imageApres = req.body.imageApres || etude.imageApres;
    if (req.files?.photoBefore?.[0]) { removeFile(etude.imageAvant); imageAvant = `/uploads/etudes/${req.files.photoBefore[0].filename}`; }
    if (req.files?.photoAfter?.[0])  { removeFile(etude.imageApres); imageApres = `/uploads/etudes/${req.files.photoAfter[0].filename}`; }
    await etude.update({ titre: titre ?? etude.titre, description: description ?? etude.description, client: client ?? etude.client, categorie: categorie ?? etude.categorie, date: date ?? etude.date, imageAvant, imageApres });
    res.json(etude);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification étude de cas' });
  }
};

export const deleteEtude = async (req, res) => {
  try {
    const { id } = req.params;
    const etude = await EtudeCas.findByPk(id);
    if (!etude) return res.status(404).json({ error: 'Étude introuvable' });
    removeFile(etude.imageAvant);
    removeFile(etude.imageApres);
    await etude.destroy();
    res.json({ success: true, id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression étude de cas' });
  }
};
