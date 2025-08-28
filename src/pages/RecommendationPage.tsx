import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recommendation, QuestionnaireData } from '../types';
import CourseCard from '../components/CourseCard';
import { Trophy, Medal, Award, ArrowRight, RefreshCw, BookOpen, Sparkles } from 'lucide-react';

const RecommendationPage: React.FC = () => {
  const navigate = useNavigate();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireData | null>(null);

  useEffect(() => {
    const storedData = localStorage.getItem('currentRecommendation');
    if (storedData) {
      const data = JSON.parse(storedData);
      setRecommendation(data.recommendations);
      setQuestionnaire(data.questionnaire);
    } else {
      navigate('/take-test');
    }
  }, [navigate]);

  const retakeTest = () => {
    localStorage.removeItem('currentRecommendation');
    navigate('/take-test');
  };

  if (!recommendation || !questionnaire) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4 mr-2" />
            Analysis Complete
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Personalized Course <span className="text-primary-500">Recommendations</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Based on your responses, our AI has analyzed your profile and found the perfect course matches. 
            Here are your personalized recommendations:
          </p>
        </div>

        {/* User Profile Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Profile Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Education:</span>
              <span className="ml-2 text-gray-600">{questionnaire.lastEducation} - {questionnaire.subjectStream}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Interests:</span>
              <span className="ml-2 text-gray-600">{questionnaire.interests.slice(0, 3).join(', ')}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Preferred Location:</span>
              <span className="ml-2 text-gray-600">{questionnaire.preferredCountry}</span>
            </div>
          </div>
        </div>

        {/* Primary Recommendation */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-3 rounded-full mr-4">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                🎯 You Should Pursue:
              </h2>
              <p className="text-lg text-gray-600 mt-1">Our top recommendation for you</p>
            </div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <CourseCard
              course={recommendation.primary.course}
              showMatchPercentage={recommendation.primary.matchPercentage}
              showReason={recommendation.primary.reason}
              variant="recommendation"
            />
          </div>
        </div>

        {/* Alternative Recommendations */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Alternative Options
            </h2>
            <p className="text-lg text-gray-600">
              These courses also match your profile well
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {recommendation.alternatives.map((alt, index) => (
              <div key={index} className="relative">
                <div className="absolute -top-3 -left-3 z-10">
                  <div className={`p-2 rounded-full ${index === 0 ? 'bg-gray-400' : 'bg-orange-400'}`}>
                    {index === 0 ? (
                      <Medal className="h-5 w-5 text-white" />
                    ) : (
                      <Award className="h-5 w-5 text-white" />
                    )}
                  </div>
                </div>
                <CourseCard
                  course={alt.course}
                  showMatchPercentage={alt.matchPercentage}
                  showReason={alt.reason}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            What's Next?
          </h3>
          <p className="text-gray-600 mb-6">
            Explore detailed information about these courses or discover more options in our comprehensive course catalog.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors duration-200 flex items-center justify-center group"
            >
              <BookOpen className="h-5 w-5 mr-2" />
              Browse All Courses
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button
              onClick={retakeTest}
              className="border border-primary-500 text-primary-500 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors duration-200 flex items-center justify-center"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Retake Assessment
            </button>
            
            <Link
              to="/dashboard"
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
            >
              Save to Dashboard
            </Link>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 bg-primary-50 border border-primary-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-primary-900 mb-3">
            💡 Understanding Your Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-primary-800">
            <div>
              <strong>Match Percentage:</strong> Shows how well each course aligns with your interests, background, and goals.
            </div>
            <div>
              <strong>Recommendations:</strong> Based on your academic background, interests, career goals, and personal preferences.
            </div>
            <div>
              <strong>Career Prospects:</strong> Each course includes detailed information about job opportunities and career paths.
            </div>
            <div>
              <strong>Continuous Learning:</strong> You can retake the assessment anytime as your interests and goals evolve.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationPage;