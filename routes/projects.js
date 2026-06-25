import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  addProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  updateProject
} from '../controllers/projectController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

// ROUTES
router.post('/', upload.single('image'), addProject);
router.get('/', getAllProjects);

// 🔥 AJOUT IMPORTANT
router.get('/:id', getProjectById);
router.delete('/:id', deleteProject);
router.put('/:id', upload.single('image'), updateProject);

export default router;