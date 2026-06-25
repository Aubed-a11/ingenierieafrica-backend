import Contact from '../models/Contact.js';

export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll({ order: [['createdAt', 'DESC']] });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur récupération contacts' });
  }
};

export const sendContact = async (req, res) => {
  try {
    const { nom, email, sujet, message } = req.body;
    if (!nom || !email || !message) return res.status(400).json({ error: 'Nom, email et message requis' });
    const contact = await Contact.create({ nom, email, sujet, message });
    res.status(201).json({ success: true, id: contact.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur enregistrement : ' + err.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Message introuvable' });
    await contact.update({ lu: true });
    res.json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur mise à jour' });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Message introuvable' });
    await contact.destroy();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur suppression' });
  }
};
