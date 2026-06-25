import express from 'express';
import { getAllAvis, createAvis, updateAvis, deleteAvis } from '../controllers/avisController.js';

const router = express.Router();

router.get('/',       getAllAvis);
router.post('/',      createAvis);
router.put('/:id',    updateAvis);
router.patch('/:id',  updateAvis);
router.delete('/:id', deleteAvis);

export default router;
