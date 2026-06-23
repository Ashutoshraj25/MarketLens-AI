import { runResearchWorkflow } from '../services/orchestrationService.js';
import Research from '../models/Research.js';

// @desc    Run new research on a company
// @route   POST /api/research
// @access  Public
export const createResearch = async (req, res) => {
  const { companyName } = req.body;

  if (!companyName) {
    return res.status(400).json({ success: false, message: 'Company name is required' });
  }

  try {
    const researchResult = await runResearchWorkflow(companyName);
    res.status(200).json({ success: true, data: researchResult });
  } catch (error) {
    console.error('[Research Controller Error]:', error);
    res.status(500).json({ success: false, message: error.message || 'Server Error during AI analysis' });
  }
};

// @desc    Get all past research history
// @route   GET /api/research/history
// @access  Public
export const getResearchHistory = async (req, res) => {
  try {
    const history = await Research.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: history });
  } catch (error) {
    console.error('[Research Controller Error]:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve research history' });
  }
};

// @desc    Get specific research by ID
// @route   GET /api/research/:id
// @access  Public
export const getResearchById = async (req, res) => {
  try {
    const research = await Research.findById(req.params.id);

    if (research) {
      res.status(200).json({ success: true, data: research });
    } else {
      res.status(404).json({ success: false, message: 'Research not found' });
    }
  } catch (error) {
    console.error('[Research Controller Error]:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve specific research' });
  }
};
