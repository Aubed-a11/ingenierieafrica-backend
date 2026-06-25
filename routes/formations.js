import express from 'express';
import { getAllFormations, addFormation, updateFormation, deleteFormation, upload } from '../controllers/formationController.js';

const router = express.Router();

router.get('/',      getAllFormations);
router.post('/',     upload.single('image'), addFormation);
router.put('/:id',   upload.single('image'), updateFormation);
router.patch('/:id', upload.single('image'), updateFormation);
router.delete('/:id', deleteFormation);

export default router;
