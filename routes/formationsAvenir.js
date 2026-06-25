import express from 'express';
import { getAllFormationsAvenir, createFormationAvenir, updateFormationAvenir, deleteFormationAvenir, upload } from '../controllers/formationAvenirController.js';

const router = express.Router();

router.get('/',       getAllFormationsAvenir);
router.post('/',      upload.single('image'), createFormationAvenir);
router.put('/:id',    upload.single('image'), updateFormationAvenir);
router.patch('/:id',  upload.single('image'), updateFormationAvenir);
router.delete('/:id', deleteFormationAvenir);

export default router;
