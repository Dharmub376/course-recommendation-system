import express from 'express';
import Course from '../models/Course.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Get all courses with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      search, 
      tags, 
      level, 
      location, 
      maxFee, 
      page = 1, 
      limit = 20 
    } = req.query;

    let query = { isActive: true };

    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by tags
    if (tags) {
      const tagArray = Array.isArray(tags) ? tags : [tags];
      query.tags = { $in: tagArray };
    }

    // Filter by level
    if (level) {
      query.level = level;
    }

    // Filter by location
    if (location) {
      query.locations = location;
    }

    // Filter by fee range
    if (maxFee) {
      query['feeRange.min'] = { $lte: parseInt(maxFee) };
    }

    const courses = await Course.find(query)
      .sort({ popularity: -1, averageRating: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Course.countDocuments(query);

    res.json({
      courses,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Courses fetch error:', error);
    res.status(500).json({ message: 'Error fetching courses', error: error.message });
  }
});

// Get course by ID
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findOne({ 
      $or: [
        { _id: req.params.id },
        { id: req.params.id }
      ],
      isActive: true 
    });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Increment popularity
    course.popularity += 1;
    await course.save();

    res.json({ course });
  } catch (error) {
    console.error('Course fetch error:', error);
    res.status(500).json({ message: 'Error fetching course', error: error.message });
  }
});

// Get course tags for filtering
router.get('/meta/tags', async (req, res) => {
  try {
    const tags = await Course.distinct('tags', { isActive: true });
    res.json({ tags: tags.sort() });
  } catch (error) {
    console.error('Tags fetch error:', error);
    res.status(500).json({ message: 'Error fetching tags', error: error.message });
  }
});

// Add course (admin only - for now, anyone can add)
router.post('/', auth, async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    console.error('Course creation error:', error);
    res.status(500).json({ message: 'Error creating course', error: error.message });
  }
});

export default router;