import React from 'react';
import { Link } from 'react-router-dom';
import { Target, BookOpen, TrendingUp, Users, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: <Target className="h-8 w-8 text-primary-500" />,
      title: 'AI-Powered Recommendations',
      description: 'Our intelligent system analyzes your responses to suggest the perfect course matches with detailed explanations.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary-500" />,
      title: '100+ Course Options',
      description: 'Comprehensive database of courses from Nepal and abroad, covering all major fields and specializations.'
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary-500" />,
      title: 'Career-Focused Guidance',
      description: 'Every recommendation includes detailed career prospects, job opportunities, and salary expectations.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-500" />,
      title: 'Personalized Experience',
      description: 'Detailed questionnaire captures your interests, learning style, and goals for accurate matching.'
    }
  ];

  const benefits = [
    'Save time researching countless course options',
    'Get expert-level guidance without expensive counseling fees',
    'Discover courses you might never have considered',
    'Make informed decisions with comprehensive course data',
    'Access both Nepal and international study options',
    'Understand career prospects before committing'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4 mr-2" />
            AI-Powered Course Recommendations
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find Your Perfect
            <span className="text-primary-500 block">Academic Path</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Get personalized course recommendations powered by AI. Whether you're looking to study in Nepal or abroad, 
            we'll help you discover the perfect program that matches your interests, goals, and aspirations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/take-test"
              className="bg-primary-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-600 transition-all duration-200 flex items-center group shadow-lg hover:shadow-xl"
            >
              Start Your Assessment
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/courses"
              className="border border-primary-500 text-primary-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-all duration-200 flex items-center"
            >
              Browse All Courses
              <BookOpen className="h-5 w-5 ml-2" />
            </Link>
          </div>
          
          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span>No Registration Required</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span>Instant Results</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get personalized course recommendations in just 3 simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Take Assessment',
                description: 'Answer detailed questions about your interests, academic background, and career goals.',
                icon: <Target className="h-12 w-12 text-primary-500" />
              },
              {
                step: '02',
                title: 'AI Analysis',
                description: 'Our intelligent system analyzes your responses and matches them with our course database.',
                icon: <Sparkles className="h-12 w-12 text-primary-500" />
              },
              {
                step: '03',
                title: 'Get Recommendations',
                description: 'Receive personalized course suggestions with detailed explanations and career prospects.',
                icon: <TrendingUp className="h-12 w-12 text-primary-500" />
              }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="bg-primary-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto group-hover:bg-primary-100 transition-colors">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 bg-primary-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CourseAI Nepal?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology meets comprehensive course data to provide unmatched guidance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Make Smarter Educational Decisions
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Stop feeling overwhelmed by countless course options. Get clear, personalized guidance that saves you time and helps you make confident decisions about your future.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Link
                to="/take-test"
                className="inline-flex items-center bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors duration-200 mt-8 group"
              >
                Get Started Now
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Perfect Match Found!</h4>
                      <p className="text-sm text-gray-600">95% compatibility</p>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">BSc Computer Science</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Recommended because your interests in technology and problem-solving align perfectly...
                  </p>
                  <div className="flex space-x-2">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">Technology</span>
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">Programming</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Find Your Perfect Course?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of students who have found their ideal academic path with our AI-powered recommendations.
          </p>
          
          <Link
            to="/take-test"
            className="inline-flex items-center bg-white text-primary-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl group"
          >
            Start Your Journey Today
            <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <p className="text-primary-200 text-sm mt-4">
            Takes only 5-10 minutes • Get instant results • Completely free
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;