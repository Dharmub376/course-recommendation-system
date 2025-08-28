import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import validator from 'validator';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  profile: {
    age: {
      type: Number,
      min: [15, 'Age must be at least 15'],
      max: [100, 'Age cannot exceed 100']
    },
    phone: {
      type: String,
      validate: {
        validator: function(v) {
          return !v || /^[0-9]{10}$/.test(v);
        },
        message: 'Phone number must be 10 digits'
      }
    },
    location: {
      type: String,
      trim: true
    },
    education: {
      lastCompleted: String,
      institution: String,
      year: Number
    },
    preferences: {
      studyLocation: {
        type: String,
        enum: ['nepal', 'abroad', 'both'],
        default: 'both'
      },
      budgetRange: {
        min: { type: Number, default: 0 },
        max: { type: Number, default: 5000000 }
      },
      interests: [String],
      careerGoals: [String]
    }
  },
  questionnaires: [{
    responses: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    },
    completedAt: {
      type: Date,
      default: Date.now
    }
  }],
  recommendations: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recommendation'
  }],
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

export default mongoose.model('User', userSchema);