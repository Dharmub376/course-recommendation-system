import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  questionnaire: {
    age: Number,
    lastEducation: String,
    subjectStream: String,
    interests: [String],
    learningStyle: String,
    careerGoals: [String],
    preferredCountry: String,
    hobbies: [String],
    favoriteSubjects: [String],
    budgetPreference: Number,
    personalityTraits: [String],
    workEnvironment: String,
    futureAspiration: String
  },
  primary: {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    reason: {
      type: String,
      required: true
    },
    matchPercentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  alternatives: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    reason: {
      type: String,
      required: true
    },
    matchPercentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  }],
  isViewed: {
    type: Boolean,
    default: false
  },
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    isHelpful: Boolean
  }
}, {
  timestamps: true
});

export default mongoose.model('Recommendation', recommendationSchema);