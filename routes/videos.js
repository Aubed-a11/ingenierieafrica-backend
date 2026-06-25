import express from 'express';
import { getAllVideos, addVideo, updateVideo, deleteVideo } from '../controllers/videoController.js';

const router = express.Router();
router.get('/',       getAllVideos);
router.post('/',      addVideo);
router.put('/:id',    updateVideo);
router.patch('/:id',  updateVideo);
router.delete('/:id', deleteVideo);

export default router;
