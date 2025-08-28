import express from 'express';
import Recommendation from '../models/Recommendation.js';
import Course from '../models/Course.js';
import User from '../models/User.js';
import { auth } from '../middleware/auth.js';
import { generateRecommendations } from '../utils/recommendationEngine.js';

const router = express.Router();

// Generate new recommendation
router.post('/generate', auth, async (req, res) => {
  try {
    const { questionnaire } = req.body;

    // Get all courses for recommendation engine
    const courses = await Course.find({ isActive: true });
    
    // Generate recommendations using the engine
    const recommendations = generateRecommendations(questionnaire, courses);

    // Save questionnaire to user
    const user = await User.findById(req.userId);
    user.questionnaires.push({
      responses: questionnaire,
      completedAt: new Date()
    });

    // Create recommendation document
    const recommendation = new Recommendation({
      user: req.userId,
      questionnaire,
      primary: {
        course: recommendations.primary.course._id,
        reason: recommendations.primary.reason,
        matchPercentage: recommendations.primary.matchPercentage
      },
      alternatives: recommendations.alternatives.map(alt => ({
        course: alt.course._id,
        reason: alt.reason,
        matchPercentage: alt.matchPercentage
      }))
    });

    await recommendation.save();

    // Add recommendation to user
    user.recommendations.push(recommendation._id);
    await user.save();

    // Populate course details for response
    await recommendation.populate('primary.course alternatives.course');

    res.status(201).json({
      message: 'Recommendations generated successfully',
      recommendation
    });
  } catch (error) {
    console.error('Recommendation generation error:', error);
    res.status(500).json({ message: 'Error generating recommendations', error: error.message });
  }
});

// Get user's recommendations
router.get('/my-recommendations', auth, async (req, res) => {
  try {
    const recommendations = await Recommendation.find({ user: req.userId })
      .populate('primary.course alternatives.course')
      .sort({ createdAt: -1 });

    res.json({ recommendations });
  } catch (error) {
    console.error('Recommendations fetch error:', error);
    res.status(500).json({ message: 'Error fetching recommendations', error: error.message });
  }
});

// Get specific recommendation
router.get('/:id', auth, async (req, res) => {
  try {
    const recommendation = await Recommendation.findOne({
      _id: req.params.id,
      user: req.userId
    }).populate('primary.course alternatives.course');

    if (!recommendation) {
      return res.status(404).json({ message: 'Recommendation not found' });
    }

    // Mark as viewed
    if (!recommendation.isViewed) {
      recommendation.isViewed = true;
      await recommendation.save();
    }

    res.json({ recommendation });
  } catch (error) {
    console.error('Recommendation fetch error:', error);
    res.status(500).json({ message: 'Error fetching recommendation', error: error.message });
  }
});

// Add feedback to recommendation
router.post('/:id/feedback', auth, async (req, res) => {
  try {
    const { rating, comment, isHelpful } = req.body;

    const recommendation = await Recommendation.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!recommendation) {
      return res.status(404).json({ message: 'Recommendation not found' });
    }

    recommendation.feedback = {
      rating,
      comment,
      isHelpful
    };

    await recommendation.save();

    res.json({ message: 'Feedback added successfully', recommendation });
  } catch (error) {
    console.error('Feedback error:', error);
    res.status(500).json({ message: 'Error adding feedback', error: error.message });
  }
});

export default router;