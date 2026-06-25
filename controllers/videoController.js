import Video from '../models/Video.js';

export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.findAll({ order: [['ordre','ASC'],['createdAt','DESC']] });
    res.json(videos);
  } catch(e) { res.status(500).json({ error: e.message }); }
};

export const addVideo = async (req, res) => {
  try {
    const v = await Video.create(req.body);
    res.status(201).json(v);
  } catch(e) { res.status(400).json({ error: e.message }); }
};

export const updateVideo = async (req, res) => {
  try {
    const v = await Video.findByPk(req.params.id);
    if (!v) return res.status(404).json({ error: 'Not found' });
    await v.update(req.body);
    res.json(v);
  } catch(e) { res.status(400).json({ error: e.message }); }
};

export const deleteVideo = async (req, res) => {
  try {
    const v = await Video.findByPk(req.params.id);
    if (!v) return res.status(404).json({ error: 'Not found' });
    await v.destroy();
    res.json({ ok: true });
  } catch(e) { res.status(500).json({ error: e.message }); }
};
