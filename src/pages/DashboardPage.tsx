import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Target, BookOpen, TrendingUp, Calendar, Award, ArrowRight, RefreshCw } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';

interface DashboardData {
  questionnaire: any;
  recommendations: any;
  timestamp: string;
  id?: string;
}

interface UserStats {
  assessmentsTaken: number;
  recommendationsReceived: number;
  coursesExplored: number;
  memberSince: string;
  lastActivity: string;
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [stats, setStats] = useState<UserStats>({
    assessmentsTaken: 0,
    recommendationsReceived: 0,
    coursesExplored: 0,
    memberSince: '',
    lastActivity: ''
  });
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    loadDashboardData();
  }, [user, navigate]);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Load current recommendation from localStorage
      const storedData = localStorage.getItem('currentRecommendation');
      if (storedData) {
        setDashboardData(JSON.parse(storedData));
      }

      // Load user stats from API
      const statsResponse = await apiService.getUserStats();
      setStats(statsResponse.stats);

      // Load all recommendations from API
      const recommendationsResponse = await apiService.getMyRecommendations();
      setRecommendations(recommendationsResponse.recommendations);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, <span className="text-primary-500">{user.name}</span>
          </h1>
          <p className="text-xl text-gray-600">
            Track your course exploration journey and manage your recommendations
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <Target className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.assessmentsTaken}</h3>
                <p className="text-gray-600">Assessments Taken</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.recommendationsReceived}</h3>
                <p className="text-gray-600">Recommendations Received</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.coursesExplored}</h3>
                <p className="text-gray-600">Courses Explored</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Latest Recommendations */}
            {recommendations.length > 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <TrendingUp className="h-5 w-5 text-primary-500 mr-2" />
                    Your Recommendations
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {recommendations.slice(0, 3).map((rec, index) => (
                    <div key={rec._id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {rec.primary.course.name}
                        </h3>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(rec.createdAt)}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="bg-primary-500 text-white px-2 py-1 rounded text-sm font-medium">
                          {rec.primary.matchPercentage}% Match
                        </span>
                        <Link
                          to={`/course/${rec.primary.course.id}`}
                          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                        >
                          View Details →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
                
                {recommendations.length > 3 && (
                  <div className="mt-4 text-center">
                    <p className="text-gray-600 text-sm">
                      And {recommendations.length - 3} more recommendations...
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <Target className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Recommendations Yet</h3>
                <p className="text-gray-600 mb-6">
                  Take our AI-powered assessment to get personalized course recommendations tailored to your interests and goals.
                </p>
                <Link
                  to="/take-test"
                  className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors inline-flex items-center"
                >
                  Take Assessment Now
                  <Target className="h-4 w-4 ml-2" />
                </Link>
              </div>
            )}

            {/* Profile Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <User className="h-5 w-5 text-primary-500 mr-2" />
                Your Profile
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Email</h4>
                  <p className="text-gray-600 text-sm">{user.email}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Member Since</h4>
                  <p className="text-gray-600 text-sm">
                    {stats.memberSince ? formatDate(stats.memberSince) : 'Recently joined'}
                  </p>
                </div>
                {user.profile?.education?.lastCompleted && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Education</h4>
                    <p className="text-gray-600 text-sm">{user.profile.education.lastCompleted}</p>
                  </div>
                )}
                {user.profile?.location && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Location</h4>
                    <p className="text-gray-600 text-sm">{user.profile.location}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/take-test"
                  className="flex items-center w-full p-3 text-left bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors group"
                >
                  <Target className="h-5 w-5 text-primary-600 mr-3" />
                  <div>
                    <p className="font-medium text-primary-900">Take New Assessment</p>
                    <p className="text-xs text-primary-700">Get fresh recommendations</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-primary-600 ml-auto group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  to="/courses"
                  className="flex items-center w-full p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                >
                  <BookOpen className="h-5 w-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Browse All Courses</p>
                    <p className="text-xs text-gray-600">Explore 100+ options</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-600 ml-auto group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Pro Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Retake assessments as your interests evolve</li>
                <li>• Explore course details to understand requirements</li>
                <li>• Consider both Nepal and international options</li>
                <li>• Research university rankings and facilities</li>
              </ul>
            </div>

            {/* Support */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Have questions about your recommendations or need guidance choosing a course?
              </p>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;