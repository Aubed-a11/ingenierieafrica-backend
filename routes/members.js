import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllMembers, addMember, updateMember, deleteMember } from '../controllers/memberController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/',     getAllMembers);
router.post('/',    upload.single('photo'), addMember);
router.put('/:id',  upload.single('photo'), updateMember);
router.patch('/:id',upload.single('photo'), updateMember);
router.delete('/:id', deleteMember);

export default router;
