import mongoose from 'mongoose';
import Course from '../models/Course.js';
import { courses } from '../../src/data/courses.js';

const seedCourses = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/course-recommendation');
    
    // Clear existing courses
    await Course.deleteMany({});
    
    // Insert courses from frontend data
    const courseDocs = courses.map(course => ({
      ...course,
      isActive: true,
      popularity: Math.floor(Math.random() * 100),
      averageRating: (Math.random() * 2 + 3).toFixed(1) // Random rating between 3-5
    }));
    
    await Course.insertMany(courseDocs);
    
    console.log(`✅ Seeded ${courseDocs.length} courses successfully`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding courses:', error);
    process.exit(1);
  }
};

seedCourses();