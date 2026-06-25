import Avis from '../models/Avis.js';

export const getAllAvis = async (req, res) => {
  try {
    const { note, statut } = req.query;
    const where = {};
    if (note)   where.note   = note;
    if (statut) where.statut = statut;
    const avis = await Avis.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json(avis);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération avis' });
  }
};

export const createAvis = async (req, res) => {
  try {
    const { nom, email, message, note, statut } = req.body;
    if (!nom || !message) return res.status(400).json({ error: 'Nom et message requis' });
    const avis = await Avis.create({
      nom, email, message,
      note:   note   || 5,
      statut: statut || 'cache',
    });
    res.status(201).json(avis);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout avis' });
  }
};

export const updateAvis = async (req, res) => {
  try {
    const avis = await Avis.findByPk(req.params.id);
    if (!avis) return res.status(404).json({ error: 'Avis introuvable' });
    const { nom, email, message, note, statut } = req.body;
    await avis.update({
      nom:     nom     ?? avis.nom,
      email:   email   ?? avis.email,
      message: message ?? avis.message,
      note:    note    ?? avis.note,
      statut:  statut  ?? avis.statut,
    });
    res.json(avis);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification avis' });
  }
};

export const deleteAvis = async (req, res) => {
  try {
    const avis = await Avis.findByPk(req.params.id);
    if (!avis) return res.status(404).json({ error: 'Avis introuvable' });
    await avis.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression avis' });
  }
};
