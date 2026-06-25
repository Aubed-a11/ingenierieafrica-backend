import express from 'express';
import { getDirecteur, createDirecteur, updateDirecteur, deleteDirecteur, upload } from '../controllers/directeurController.js';

const router = express.Router();

router.get('/',       getDirecteur);
router.get('/:id',    getDirecteur);
router.post('/',      upload.single('photo'), createDirecteur);
router.put('/:id',    upload.single('photo'), updateDirecteur);
router.patch('/:id',  upload.single('photo'), updateDirecteur);
router.delete('/:id', deleteDirecteur);

export default router;
