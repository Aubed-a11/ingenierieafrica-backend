import express from 'express';
import { getAllContacts, sendContact, markAsRead, deleteContact } from '../controllers/contactController.js';

const router = express.Router();

router.get('/',           getAllContacts);
router.post('/',          sendContact);
router.patch('/:id/lu',   markAsRead);
router.delete('/:id',     deleteContact);

export default router;
