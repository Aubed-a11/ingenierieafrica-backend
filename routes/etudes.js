import express from 'express';
import { getAllEtudes, getEtudeById, createEtude, updateEtude, deleteEtude, upload } from '../controllers/etudeController.js';

const router = express.Router();

const uploadFields = upload.fields([
  { name: 'photoBefore', maxCount: 1 },
  { name: 'photoAfter',  maxCount: 1 },
]);

router.get('/',       getAllEtudes);
router.get('/:id',    getEtudeById);
router.post('/',      uploadFields, createEtude);
router.put('/:id',    uploadFields, updateEtude);
router.patch('/:id',  uploadFields, updateEtude);
router.delete('/:id', deleteEtude);

export default router;
