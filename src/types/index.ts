export interface Course {
  id: string;
  name: string;
  level: 'Diploma' | 'Bachelor' | 'Master' | 'Certificate';
  targetGroup: string;
  eligibility: string[];
  locations: ('Nepal' | 'Abroad')[];
  duration: string;
  jobProspects: string[];
  learningStyle: ('Theory' | 'Practical' | 'Project-based')[];
  idealFor: string[];
  feeRange: {
    min: number;
    max: number;
    currency: 'NRs';
  };
  tags: string[];
  description: string;
  subjects: string[];
  careerPaths: string[];
  universities: string[];
}

export interface QuestionnaireData {
  age: number;
  lastEducation: string;
  subjectStream: string;
  interests: string[];
  learningStyle: string;
  careerGoals: string[];
  preferredCountry: string;
  hobbies: string[];
  favoriteSubjects: string[];
  budgetPreference: number;
  personalityTraits: string[];
  workEnvironment: string;
  futureAspiration: string;
}

export interface Recommendation {
  primary: {
    course: Course;
    reason: string;
    matchPercentage: number;
  };
  alternatives: {
    course: Course;
    reason: string;
    matchPercentage: number;
  }[];
  userId?: string;
  timestamp: Date;
}

export interface User {
  id: string;
  name?: string;
  email?: string;
  questionnaire: QuestionnaireData;
  recommendations: Recommendation[];
  createdAt: Date;
  updatedAt: Date;
}