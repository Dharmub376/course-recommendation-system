import React, { useState } from 'react';
import { QuestionnaireData } from '../types';
import { ChevronRight, ChevronLeft, Target } from 'lucide-react';

interface QuestionnaireFormProps {
  onSubmit: (data: QuestionnaireData) => void;
  isLoading?: boolean;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({ onSubmit, isLoading = false }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState<QuestionnaireData>({
    age: 18,
    lastEducation: '',
    subjectStream: '',
    interests: [],
    learningStyle: '',
    careerGoals: [],
    preferredCountry: '',
    hobbies: [],
    favoriteSubjects: [],
    budgetPreference: 0,
    personalityTraits: [],
    workEnvironment: '',
    futureAspiration: ''
  });

  const sections = [
    {
      title: 'Basic Information',
      icon: '👤',
      fields: ['age', 'lastEducation', 'subjectStream']
    },
    {
      title: 'Interests & Preferences',
      icon: '🎯',
      fields: ['interests', 'favoriteSubjects', 'hobbies']
    },
    {
      title: 'Learning & Career Goals',
      icon: '🎓',
      fields: ['learningStyle', 'careerGoals', 'workEnvironment']
    },
    {
      title: 'Preferences & Budget',
      icon: '💰',
      fields: ['preferredCountry', 'budgetPreference', 'futureAspiration']
    },
    {
      title: 'Personality & Traits',
      icon: '✨',
      fields: ['personalityTraits']
    }
  ];

  const handleInputChange = (field: keyof QuestionnaireData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field: keyof QuestionnaireData, value: string) => {
    const currentArray = formData[field] as string[];
    if (currentArray.includes(value)) {
      handleInputChange(field, currentArray.filter(item => item !== value));
    } else {
      handleInputChange(field, [...currentArray, value]);
    }
  };

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isCurrentSectionValid = () => {
    const currentFields = sections[currentSection].fields;
    return currentFields.every(field => {
      const value = formData[field as keyof QuestionnaireData];
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value !== '' && value !== 0;
    });
  };

  const renderSection = () => {
    switch (currentSection) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your age?
              </label>
              <input
                type="number"
                min="15"
                max="50"
                value={formData.age}
                onChange={(e) => handleInputChange('age', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your last completed education level?
              </label>
              <select
                value={formData.lastEducation}
                onChange={(e) => handleInputChange('lastEducation', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select your education level</option>
                <option value="SEE">SEE (Grade 10)</option>
                <option value="+2 Science">+2 Science</option>
                <option value="+2 Management">+2 Management</option>
                <option value="+2 Humanities">+2 Humanities</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What subject stream did you study?
              </label>
              <select
                value={formData.subjectStream}
                onChange={(e) => handleInputChange('subjectStream', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select your stream</option>
                <option value="Science">Science</option>
                <option value="Management">Management</option>
                <option value="Humanities">Humanities</option>
                <option value="Arts">Arts</option>
                <option value="Commerce">Commerce</option>
                <option value="Technical/Vocational">Technical/Vocational</option>
              </select>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What are your main interests? (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Technology', 'Business', 'Healthcare', 'Arts & Design', 'Engineering', 'Education', 'Agriculture', 'Law', 'Media', 'Sports', 'Environment', 'Social Work'].map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleArrayToggle('interests', interest)}
                    className={`p-3 text-sm rounded-lg border transition-all ${
                      formData.interests.includes(interest)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What are your favorite subjects? (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'Economics', 'Accounting', 'History', 'Geography', 'Art', 'Music'].map(subject => (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => handleArrayToggle('favoriteSubjects', subject)}
                    className={`p-3 text-sm rounded-lg border transition-all ${
                      formData.favoriteSubjects.includes(subject)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What are your hobbies? (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Reading', 'Coding', 'Drawing', 'Music', 'Sports', 'Gaming', 'Photography', 'Writing', 'Cooking', 'Gardening', 'Travel', 'Volunteering'].map(hobby => (
                  <button
                    key={hobby}
                    type="button"
                    onClick={() => handleArrayToggle('hobbies', hobby)}
                    className={`p-3 text-sm rounded-lg border transition-all ${
                      formData.hobbies.includes(hobby)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {hobby}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your preferred learning style?
              </label>
              <div className="space-y-3">
                {[
                  { value: 'theoretical', label: 'Theoretical - I prefer learning concepts and theories' },
                  { value: 'practical', label: 'Practical - I learn best by doing hands-on activities' },
                  { value: 'project-based', label: 'Project-based - I like working on real projects' },
                  { value: 'mixed', label: 'Mixed - I enjoy a combination of all approaches' }
                ].map(option => (
                  <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="learningStyle"
                      value={option.value}
                      checked={formData.learningStyle === option.value}
                      onChange={(e) => handleInputChange('learningStyle', e.target.value)}
                      className="mt-1 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What are your career goals? (Select multiple)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {['High salary', 'Job security', 'Creative work', 'Helping others', 'Entrepreneurship', 'Research & innovation', 'Leadership roles', 'Work-life balance', 'International opportunities', 'Social impact'].map(goal => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => handleArrayToggle('careerGoals', goal)}
                    className={`p-3 text-sm rounded-lg border transition-all text-left ${
                      formData.careerGoals.includes(goal)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What kind of work environment do you prefer?
              </label>
              <select
                value={formData.workEnvironment}
                onChange={(e) => handleInputChange('workEnvironment', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select work environment</option>
                <option value="office">Office-based work</option>
                <option value="field">Field work & outdoor activities</option>
                <option value="creative">Creative studios & workshops</option>
                <option value="laboratory">Laboratories & research facilities</option>
                <option value="remote">Remote/flexible work</option>
                <option value="mixed">Mixed environments</option>
              </select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Where would you prefer to study?
              </label>
              <div className="space-y-3">
                {[
                  { value: 'nepal', label: 'Nepal - I want to study in Nepal' },
                  { value: 'abroad', label: 'Abroad - I want to study internationally' },
                  { value: 'both', label: 'Both - I\'m open to both options' }
                ].map(option => (
                  <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="preferredCountry"
                      value={option.value}
                      checked={formData.preferredCountry === option.value}
                      onChange={(e) => handleInputChange('preferredCountry', e.target.value)}
                      className="mt-1 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your budget preference for the entire course? (in NRs.)
              </label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="5000000"
                  step="100000"
                  value={formData.budgetPreference}
                  onChange={(e) => handleInputChange('budgetPreference', parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>No preference</span>
                  <span className="font-medium">
                    {formData.budgetPreference === 0 
                      ? 'No limit' 
                      : `NRs. ${(formData.budgetPreference / 100000).toFixed(1)}L`}
                  </span>
                  <span>50L+</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your future aspiration?
              </label>
              <textarea
                value={formData.futureAspiration}
                onChange={(e) => handleInputChange('futureAspiration', e.target.value)}
                placeholder="Describe your long-term career goals and what you want to achieve..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Which personality traits describe you best? (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Analytical', 'Creative', 'Leader', 'Team player', 'Independent', 'Detail-oriented', 'Big picture thinker', 'Problem solver', 'Communicator', 'Patient', 'Ambitious', 'Caring'].map(trait => (
                  <button
                    key={trait}
                    type="button"
                    onClick={() => handleArrayToggle('personalityTraits', trait)}
                    className={`p-3 text-sm rounded-lg border transition-all ${
                      formData.personalityTraits.includes(trait)
                        ? 'bg-primary-500 text-white border-primary-500'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {trait}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <Target className="h-5 w-5 text-primary-600 mr-2" />
                <h3 className="text-lg font-semibold text-primary-900">Ready for Your Recommendations!</h3>
              </div>
              <p className="text-sm text-primary-800">
                Great! You've completed all sections. Our AI will now analyze your responses to provide personalized course recommendations that match your interests, goals, and preferences.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`flex items-center ${index < sections.length - 1 ? 'flex-1' : ''}`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold ${
                index <= currentSection
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                <span className="text-lg">{section.icon}</span>
              </div>
              {index < sections.length - 1 && (
                <div className={`h-1 flex-1 mx-2 rounded ${
                  index < currentSection ? 'bg-primary-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {sections[currentSection].title}
          </h2>
          <p className="text-sm text-gray-600">
            Step {currentSection + 1} of {sections.length}
          </p>
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        {renderSection()}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={prevSection}
            disabled={currentSection === 0}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
              currentSection === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </button>

          {currentSection < sections.length - 1 ? (
            <button
              type="button"
              onClick={nextSection}
              disabled={!isCurrentSectionValid()}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
                isCurrentSectionValid()
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!isCurrentSectionValid() || isLoading}
              className={`flex items-center px-8 py-3 rounded-lg font-medium transition-all ${
                isCurrentSectionValid() && !isLoading
                  ? 'bg-primary-500 text-white hover:bg-primary-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Analyzing...' : 'Get My Recommendations'}
              <Target className="h-4 w-4 ml-2" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default QuestionnaireForm;