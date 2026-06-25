import express from 'express';
import { getAllDomaines, addDomaine, updateDomaine, deleteDomaine, upload } from '../controllers/domaineController.js';

const router = express.Router();

router.get('/',       getAllDomaines);
router.post('/',      upload.single('image'), addDomaine);
router.put('/:id',    upload.single('image'), updateDomaine);
router.patch('/:id',  upload.single('image'), updateDomaine);
router.delete('/:id', deleteDomaine);

export default router;
