import express from 'express';
import { get, upsert } from '../controllers/quiSommesNousController.js';

const router = express.Router();

router.get('/',    get);
router.post('/',   upsert);
router.put('/',    upsert);
router.patch('/',  upsert);

export default router;
