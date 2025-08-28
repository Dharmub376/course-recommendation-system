import React, { useState, useMemo } from 'react';
import { courses, filterCourses } from '../data/courses';
import CourseCard from '../components/CourseCard';
import { Search, Filter, BookOpen, MapPin, GraduationCap, DollarSign, X } from 'lucide-react';

const CoursesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    tags: [] as string[],
    level: '',
    location: '',
    maxFee: 0
  });
  const [showFilters, setShowFilters] = useState(false);

  // Extract unique values for filter options
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    courses.forEach(course => {
      course.tags.forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, []);

  const levels = ['Diploma', 'Bachelor', 'Master', 'Certificate'];
  const locations = ['Nepal', 'Abroad'];

  // Filter and search courses
  const filteredCourses = useMemo(() => {
    let result = filterCourses(filters);
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(course =>
        course.name.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.tags.some(tag => tag.toLowerCase().includes(term)) ||
        course.subjects.some(subject => subject.toLowerCase().includes(term)) ||
        course.jobProspects.some(job => job.toLowerCase().includes(term))
      );
    }
    
    return result;
  }, [searchTerm, filters]);

  const handleTagToggle = (tag: string) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const clearFilters = () => {
    setFilters({
      tags: [],
      level: '',
      location: '',
      maxFee: 0
    });
    setSearchTerm('');
  };

  const hasActiveFilters = filters.tags.length > 0 || filters.level || filters.location || filters.maxFee > 0 || searchTerm;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore All <span className="text-primary-500">Courses</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our comprehensive catalog of 100+ courses from Nepal and abroad. 
            Use filters to find courses that match your specific interests and requirements.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses by name, description, or career prospects..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
                  Active
                </span>
              )}
            </button>
            
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-primary-500 hover:text-primary-600 text-sm font-medium flex items-center"
              >
                <X className="h-4 w-4 mr-1" />
                Clear All
              </button>
            )}
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-6 space-y-6">
              {/* Course Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <GraduationCap className="h-4 w-4 inline mr-2" />
                  Course Level
                </label>
                <div className="flex flex-wrap gap-2">
                  {levels.map(level => (
                    <button
                      key={level}
                      onClick={() => setFilters(prev => ({
                        ...prev,
                        level: prev.level === level ? '' : level
                      }))}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        filters.level === level
                          ? 'bg-primary-500 text-white border-primary-500'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <MapPin className="h-4 w-4 inline mr-2" />
                  Study Location
                </label>
                <div className="flex flex-wrap gap-2">
                  {locations.map(location => (
                    <button
                      key={location}
                      onClick={() => setFilters(prev => ({
                        ...prev,
                        location: prev.location === location ? '' : location
                      }))}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        filters.location === location
                          ? 'bg-primary-500 text-white border-primary-500'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <DollarSign className="h-4 w-4 inline mr-2" />
                  Maximum Budget
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="5000000"
                    step="100000"
                    value={filters.maxFee}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      maxFee: parseInt(e.target.value)
                    }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>No limit</span>
                    <span className="font-medium">
                      {filters.maxFee === 0 
                        ? 'No limit' 
                        : `NRs. ${(filters.maxFee / 100000).toFixed(1)}L`}
                    </span>
                    <span>50L+</span>
                  </div>
                </div>
              </div>

              {/* Interest Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <BookOpen className="h-4 w-4 inline mr-2" />
                  Fields of Interest
                </label>
                <div className="flex flex-wrap gap-2">
                  {allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        filters.tags.includes(tag)
                          ? 'bg-primary-500 text-white border-primary-500'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredCourses.length}</span> of{' '}
            <span className="font-semibold text-gray-900">{courses.length}</span> courses
          </div>
          
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                  Search: "{searchTerm}"
                  <button
                    onClick={() => setSearchTerm('')}
                    className="ml-2 hover:text-primary-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.level && (
                <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                  Level: {filters.level}
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, level: '' }))}
                    className="ml-2 hover:text-primary-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.location && (
                <span className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                  Location: {filters.location}
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, location: '' }))}
                    className="ml-2 hover:text-primary-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.tags.map(tag => (
                <span key={tag} className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                  {tag}
                  <button
                    onClick={() => handleTagToggle(tag)}
                    className="ml-2 hover:text-primary-900"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find more courses.
            </p>
            <button
              onClick={clearFilters}
              className="bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;