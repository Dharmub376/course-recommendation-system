import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionnaireForm from '../components/QuestionnaireForm';
import { QuestionnaireData } from '../types';
import { Brain, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import AuthModal from '../components/AuthModal';

const TakeTestPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleSubmit = async (data: QuestionnaireData) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate recommendations via API
      const response = await apiService.generateRecommendation(data);
      
      // Store in localStorage for immediate access (will also be in database)
      const recommendationData = {
        questionnaire: data,
        recommendations: {
          primary: response.recommendation.primary,
          alternatives: response.recommendation.alternatives
        },
        timestamp: new Date().toISOString(),
        id: response.recommendation._id
      };
      
      localStorage.setItem('currentRecommendation', JSON.stringify(recommendationData));
      
      // Navigate to recommendations page
      navigate('/recommendation');
    } catch (error) {
      console.error('Error generating recommendations:', error);
      // Fallback to local recommendation engine if API fails
      const { recommendationEngine } = await import('../utils/recommendationEngine');
      const recommendations = recommendationEngine.generateRecommendations(data);
      
      const recommendationData = {
        questionnaire: data,
        recommendations,
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem('currentRecommendation', JSON.stringify(recommendationData));
      navigate('/recommendation');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Brain className="h-4 w-4 mr-2" />
            AI-Powered Assessment
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Course <span className="text-primary-500">Recommendation</span> Assessment
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Answer a few questions about yourself, and our AI will analyze your responses to recommend 
            the perfect courses that match your interests, goals, and preferences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-gray-600">
            <div className="flex items-center">
              <Sparkles className="h-5 w-5 text-primary-500 mr-2" />
              <span>5-10 minute assessment</span>
            </div>
            <div className="flex items-center">
              <Brain className="h-5 w-5 text-primary-500 mr-2" />
              <span>AI-powered analysis</span>
            </div>
            <div className="flex items-center">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-2">
                <span className="text-white text-xs">✓</span>
              </div>
              <span>Saved to your profile</span>
            </div>
          </div>

          {!user && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg max-w-2xl mx-auto">
              <p className="text-yellow-800 text-sm">
                <strong>Sign in to save your results!</strong> Create an account to save your recommendations and track your progress.
              </p>
            </div>
          )}
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-md mx-4 text-center">
              <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Your Responses</h3>
              <p className="text-gray-600 text-sm">
                Our AI is processing your answers to find the perfect course matches...
              </p>
            </div>
          </div>
        )}

        {/* Questionnaire Form */}
        <QuestionnaireForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        initialMode="register"
      />
    </div>
  );
};

export default TakeTestPage;