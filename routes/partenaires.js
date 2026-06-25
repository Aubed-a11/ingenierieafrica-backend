import express from 'express';
import { getAllPartenaires, createPartenaire, updatePartenaire, deletePartenaire, upload } from '../controllers/partenaireController.js';

const router = express.Router();

router.get('/',       getAllPartenaires);
router.post('/',      upload.single('logo'), createPartenaire);
router.put('/:id',    upload.single('logo'), updatePartenaire);
router.patch('/:id',  upload.single('logo'), updatePartenaire);
router.delete('/:id', deletePartenaire);

export default router;
