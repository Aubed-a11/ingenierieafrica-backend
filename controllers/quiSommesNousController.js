import QuiSommesNous from '../models/QuiSommesNous.js';

export const get = async (req, res) => {
  try {
    const data = await QuiSommesNous.findOne();
    res.json(data || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération' });
  }
};

export const upsert = async (req, res) => {
  try {
    const { texte, videoUrl } = req.body;
    if (!texte) return res.status(400).json({ error: 'Le texte est requis' });
    const existing = await QuiSommesNous.findOne();
    if (existing) {
      await existing.update({ texte, videoUrl: videoUrl || null });
      return res.json(existing);
    }
    const created = await QuiSommesNous.create({ texte, videoUrl: videoUrl || null });
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur enregistrement' });
  }
};
