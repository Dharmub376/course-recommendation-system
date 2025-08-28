import React from 'react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import { MapPin, Clock, DollarSign, GraduationCap, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  showMatchPercentage?: number;
  showReason?: string;
  variant?: 'default' | 'recommendation';
}

const CourseCard: React.FC<CourseCardProps> = ({ 
  course, 
  showMatchPercentage, 
  showReason,
  variant = 'default' 
}) => {
  const formatFee = (min: number, max: number) => {
    if (min === max) {
      return `NRs. ${(min / 100000).toFixed(1)}L`;
    }
    return `NRs. ${(min / 100000).toFixed(1)}L - ${(max / 100000).toFixed(1)}L`;
  };

  const getVariantStyles = () => {
    if (variant === 'recommendation') {
      return 'border-2 border-primary-200 bg-gradient-to-br from-primary-50 to-white shadow-lg';
    }
    return 'border border-gray-200 bg-white hover:shadow-md';
  };

  return (
    <div className={`rounded-xl p-6 transition-all duration-300 hover:scale-105 ${getVariantStyles()}`}>
      {/* Match Percentage Badge */}
      {showMatchPercentage && (
        <div className="flex justify-between items-start mb-4">
          <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {showMatchPercentage}% Match
          </div>
          <div className="bg-gray-100 px-2 py-1 rounded text-xs font-medium text-gray-600">
            {course.level}
          </div>
        </div>
      )}

      {/* Course Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {course.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {course.description}
        </p>
        
        {showReason && (
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-3 mb-3">
            <p className="text-sm text-primary-800">
              <strong>Why this matches you:</strong> {showReason}
            </p>
          </div>
        )}
      </div>

      {/* Course Details */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-primary-500" />
          <span>{course.locations.join(', ')}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="h-4 w-4 mr-2 text-primary-500" />
          <span>{course.duration}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="h-4 w-4 mr-2 text-primary-500" />
          <span>{formatFee(course.feeRange.min, course.feeRange.max)}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <GraduationCap className="h-4 w-4 mr-2 text-primary-500" />
          <span>{course.targetGroup}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {course.tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
        {course.tags.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
            +{course.tags.length - 3} more
          </span>
        )}
      </div>

      {/* Job Prospects Preview */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Career Opportunities:</h4>
        <div className="flex flex-wrap gap-1">
          {course.jobProspects.slice(0, 3).map((job, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded"
            >
              {job}
            </span>
          ))}
          {course.jobProspects.length > 3 && (
            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">
              +{course.jobProspects.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Learn More Button */}
      <Link
        to={`/course/${course.id}`}
        className="flex items-center justify-center w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 group"
      >
        <span>Learn More</span>
        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default CourseCard;