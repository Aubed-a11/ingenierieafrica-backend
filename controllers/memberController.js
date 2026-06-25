import Member from '../models/Member.js';

export const getAllMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: 'Erreur récupération membres' });
  }
};

export const addMember = async (req, res) => {
  try {
    const { name, role, department, email, phone, bio } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const member = await Member.create({ name, role, department, email, phone, bio, imageUrl });
    res.json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur ajout membre' });
  }
};

export const updateMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ error: 'Membre introuvable' });
    const { name, role, department, email, phone, bio } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : member.imageUrl;
    await member.update({ name, role, department, email, phone, bio, imageUrl });
    res.json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur modification membre' });
  }
};

export const deleteMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ error: 'Membre introuvable' });
    await member.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression membre' });
  }
};
