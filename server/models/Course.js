import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Course name is required'],
    trim: true
  },
  level: {
    type: String,
    required: true,
    enum: ['Diploma', 'Bachelor', 'Master', 'Certificate']
  },
  targetGroup: {
    type: String,
    required: true
  },
  eligibility: [String],
  locations: [{
    type: String,
    enum: ['Nepal', 'Abroad']
  }],
  duration: {
    type: String,
    required: true
  },
  jobProspects: [String],
  learningStyle: [{
    type: String,
    enum: ['Theory', 'Practical', 'Project-based']
  }],
  idealFor: [String],
  feeRange: {
    min: {
      type: Number,
      required: true
    },
    max: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'NRs'
    }
  },
  tags: [String],
  description: {
    type: String,
    required: true
  },
  subjects: [String],
  careerPaths: [String],
  universities: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  popularity: {
    type: Number,
    default: 0
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  }
}, {
  timestamps: true
});

// Index for search functionality
courseSchema.index({
  name: 'text',
  description: 'text',
  tags: 'text',
  subjects: 'text',
  jobProspects: 'text'
});

export default mongoose.model('Course', courseSchema);