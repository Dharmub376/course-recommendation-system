import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  DollarSign, 
  GraduationCap, 
  Users, 
  BookOpen, 
  TrendingUp, 
  CheckCircle,
  Building,
  Target,
  Lightbulb
} from 'lucide-react';

const CourseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = id ? getCourseById(id) : null;

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
          <Link
            to="/courses"
            className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Browse All Courses
          </Link>
        </div>
      </div>
    );
  }

  const formatFee = (min: number, max: number) => {
    if (min === max) {
      return `NRs. ${(min / 100000).toFixed(1)}L`;
    }
    return `NRs. ${(min / 100000).toFixed(1)}L - ${(max / 100000).toFixed(1)}L`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/courses"
          className="inline-flex items-center text-primary-500 hover:text-primary-600 mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to All Courses
        </Link>

        {/* Course Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                {course.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {course.name}
              </h1>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                {course.description}
              </p>
              
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                <div className="flex items-start">
                  <Target className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-primary-900 mb-1">Target Group</h3>
                    <p className="text-primary-800 text-sm">{course.targetGroup}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Info Card */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <GraduationCap className="h-5 w-5 text-primary-500 mr-3" />
                  <div>
                    <span className="text-sm text-gray-600">Level</span>
                    <p className="font-medium text-gray-900">{course.level}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-primary-500 mr-3" />
                  <div>
                    <span className="text-sm text-gray-600">Duration</span>
                    <p className="font-medium text-gray-900">{course.duration}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-primary-500 mr-3" />
                  <div>
                    <span className="text-sm text-gray-600">Available In</span>
                    <p className="font-medium text-gray-900">{course.locations.join(', ')}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-primary-500 mr-3" />
                  <div>
                    <span className="text-sm text-gray-600">Fee Range</span>
                    <p className="font-medium text-gray-900">
                      {formatFee(course.feeRange.min, course.feeRange.max)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility Requirements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                Eligibility Requirements
              </h2>
              <ul className="space-y-2">
                {course.eligibility.map((req, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subjects Covered */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <BookOpen className="h-5 w-5 text-primary-500 mr-2" />
                Subjects Covered
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.subjects.map((subject, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span className="text-gray-700 font-medium">{subject}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Style */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
                Learning Approach
              </h2>
              <div className="flex flex-wrap gap-3">
                {course.learningStyle.map((style, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-medium"
                  >
                    {style}
                  </span>
                ))}
              </div>
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">Ideal For Students Who:</h4>
                <div className="flex flex-wrap gap-2">
                  {course.idealFor.map((ideal, index) => (
                    <span key={index} className="text-sm text-yellow-800">
                      • {ideal}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Universities */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Building className="h-5 w-5 text-blue-500 mr-2" />
                Available Universities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.universities.map((university, index) => (
                  <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <Building className="h-4 w-4 text-blue-500 mr-3" />
                    <span className="text-blue-900 font-medium">{university}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Career Information */}
          <div className="space-y-8">
            {/* Career Prospects */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                Career Prospects
              </h2>
              <div className="space-y-3">
                {course.jobProspects.map((job, index) => (
                  <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-green-900 font-medium">{job}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Paths */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Users className="h-5 w-5 text-purple-500 mr-2" />
                Career Paths
              </h2>
              <div className="space-y-3">
                {course.careerPaths.map((path, index) => (
                  <div key={index} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <span className="text-purple-900 font-medium">{path}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-2">Interested in this course?</h3>
              <p className="text-primary-100 text-sm mb-4">
                Take our AI assessment to see how well this course matches your profile and discover other recommendations.
              </p>
              <Link
                to="/take-test"
                className="block w-full bg-white text-primary-600 text-center py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Take Assessment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;