import express from 'express';
import {
  createResearch,
  getResearchHistory,
  getResearchById,
} from '../controllers/researchController.js';

const router = express.Router();

router.route('/').post(createResearch);
router.route('/history').get(getResearchHistory);
router.route('/:id').get(getResearchById);

export default router;
