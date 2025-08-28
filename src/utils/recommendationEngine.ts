import { QuestionnaireData, Course, Recommendation } from '../types';
import { courses } from '../data/courses';

interface MatchCriteria {
  educationMatch: number;
  streamMatch: number;
  interestMatch: number;
  learningStyleMatch: number;
  locationMatch: number;
  budgetMatch: number;
  careerMatch: number;
  personalityMatch: number;
}

export class RecommendationEngine {
  private calculateEducationMatch(questionnaire: QuestionnaireData, course: Course): number {
    const { lastEducation, subjectStream } = questionnaire;
    
    // Check eligibility requirements
    let match = 0;
    
    if (course.eligibility.length === 0) {
      match = 50; // Default match if no specific requirements
    } else {
      for (const requirement of course.eligibility) {
        const reqLower = requirement.toLowerCase();
        const educationLower = lastEducation.toLowerCase();
        const streamLower = subjectStream.toLowerCase();
        
        // Direct stream match
        if (reqLower.includes(streamLower) || reqLower.includes(educationLower)) {
          match += 30;
        }
        
        // Science stream matching
        if (streamLower.includes('science') && reqLower.includes('science')) {
          match += 40;
        }
        
        // Management stream matching
        if (streamLower.includes('management') && reqLower.includes('management')) {
          match += 40;
        }
        
        // Any stream eligibility
        if (reqLower.includes('any stream')) {
          match += 25;
        }
        
        // Special cases for high-demand courses
        if (reqLower.includes('entrance exam') && lastEducation.includes('+2')) {
          match += 20;
        }
      }
    }
    
    return Math.min(match, 100);
  }

  private calculateInterestMatch(questionnaire: QuestionnaireData, course: Course): number {
    const { interests, favoriteSubjects, hobbies } = questionnaire;
    let match = 0;
    const totalItems = interests.length + favoriteSubjects.length + hobbies.length;
    
    if (totalItems === 0) return 50; // Default if no interests specified
    
    // Check interests against course tags
    for (const interest of interests) {
      for (const tag of course.tags) {
        if (tag.toLowerCase().includes(interest.toLowerCase()) || 
            interest.toLowerCase().includes(tag.toLowerCase())) {
          match += 15;
        }
      }
      
      // Check against ideal for criteria
      for (const ideal of course.idealFor) {
        if (ideal.toLowerCase().includes(interest.toLowerCase())) {
          match += 10;
        }
      }
    }
    
    // Check favorite subjects
    for (const subject of favoriteSubjects) {
      for (const courseSubject of course.subjects) {
        if (courseSubject.toLowerCase().includes(subject.toLowerCase()) ||
            subject.toLowerCase().includes(courseSubject.toLowerCase())) {
          match += 12;
        }
      }
    }
    
    // Check hobbies
    for (const hobby of hobbies) {
      for (const ideal of course.idealFor) {
        if (ideal.toLowerCase().includes(hobby.toLowerCase())) {
          match += 8;
        }
      }
    }
    
    return Math.min(match, 100);
  }

  private calculateLearningStyleMatch(questionnaire: QuestionnaireData, course: Course): number {
    const userStyle = questionnaire.learningStyle.toLowerCase();
    
    for (const courseStyle of course.learningStyle) {
      if (courseStyle.toLowerCase() === userStyle) {
        return 100;
      }
    }
    
    // Partial matches
    if (userStyle.includes('practical') && course.learningStyle.includes('Practical')) {
      return 80;
    }
    if (userStyle.includes('theory') && course.learningStyle.includes('Theory')) {
      return 80;
    }
    if (userStyle.includes('project') && course.learningStyle.includes('Project-based')) {
      return 90;
    }
    
    return 50; // Default match
  }

  private calculateLocationMatch(questionnaire: QuestionnaireData, course: Course): number {
    const preferredCountry = questionnaire.preferredCountry.toLowerCase();
    
    if (preferredCountry.includes('nepal') && course.locations.includes('Nepal')) {
      return 100;
    }
    
    if (preferredCountry.includes('abroad') && course.locations.includes('Abroad')) {
      return 100;
    }
    
    if (preferredCountry.includes('australia') && course.locations.includes('Abroad') && 
        course.universities.some(uni => uni.toLowerCase().includes('australia'))) {
      return 100;
    }
    
    if (preferredCountry.includes('canada') && course.locations.includes('Abroad') && 
        course.universities.some(uni => uni.toLowerCase().includes('canada'))) {
      return 100;
    }
    
    // Both options available
    if (course.locations.includes('Nepal') && course.locations.includes('Abroad')) {
      return 75;
    }
    
    return 30; // Lower match for location mismatch
  }

  private calculateBudgetMatch(questionnaire: QuestionnaireData, course: Course): number {
    const userBudget = questionnaire.budgetPreference;
    const courseFee = course.feeRange.min;
    
    if (userBudget === 0) return 50; // No budget preference
    
    if (courseFee <= userBudget) {
      return 100;
    }
    
    // Calculate how much over budget
    const overBudgetRatio = courseFee / userBudget;
    
    if (overBudgetRatio <= 1.2) return 80; // 20% over budget
    if (overBudgetRatio <= 1.5) return 60; // 50% over budget
    if (overBudgetRatio <= 2.0) return 40; // 100% over budget
    
    return 20; // Significantly over budget
  }

  private calculateCareerMatch(questionnaire: QuestionnaireData, course: Course): number {
    let match = 0;
    
    for (const goal of questionnaire.careerGoals) {
      for (const prospect of course.jobProspects) {
        if (prospect.toLowerCase().includes(goal.toLowerCase()) ||
            goal.toLowerCase().includes(prospect.toLowerCase())) {
          match += 20;
        }
      }
      
      for (const careerPath of course.careerPaths) {
        if (careerPath.toLowerCase().includes(goal.toLowerCase()) ||
            goal.toLowerCase().includes(careerPath.toLowerCase())) {
          match += 15;
        }
      }
    }
    
    return Math.min(match, 100);
  }

  private calculatePersonalityMatch(questionnaire: QuestionnaireData, course: Course): number {
    let match = 0;
    
    for (const trait of questionnaire.personalityTraits) {
      for (const ideal of course.idealFor) {
        if (ideal.toLowerCase().includes(trait.toLowerCase()) ||
            trait.toLowerCase().includes(ideal.toLowerCase())) {
          match += 15;
        }
      }
    }
    
    // Work environment matching
    const workEnv = questionnaire.workEnvironment.toLowerCase();
    if (workEnv.includes('office') && course.tags.some(tag => 
        ['Business', 'IT', 'Management'].includes(tag))) {
      match += 10;
    }
    
    if (workEnv.includes('field') && course.tags.some(tag => 
        ['Engineering', 'Agriculture', 'Environment'].includes(tag))) {
      match += 10;
    }
    
    if (workEnv.includes('creative') && course.tags.some(tag => 
        ['Arts', 'Design', 'Creative'].includes(tag))) {
      match += 10;
    }
    
    return Math.min(match, 50);
  }

  private calculateOverallMatch(criteria: MatchCriteria): number {
    // Weighted average of all criteria
    const weights = {
      educationMatch: 0.25,
      streamMatch: 0.05,
      interestMatch: 0.25,
      learningStyleMatch: 0.15,
      locationMatch: 0.10,
      budgetMatch: 0.10,
      careerMatch: 0.20,
      personalityMatch: 0.10
    };
    
    return (
      criteria.educationMatch * weights.educationMatch +
      criteria.streamMatch * weights.streamMatch +
      criteria.interestMatch * weights.interestMatch +
      criteria.learningStyleMatch * weights.learningStyleMatch +
      criteria.locationMatch * weights.locationMatch +
      criteria.budgetMatch * weights.budgetMatch +
      criteria.careerMatch * weights.careerMatch +
      criteria.personalityMatch * weights.personalityMatch
    );
  }

  private generateRecommendationReason(
    course: Course, 
    questionnaire: QuestionnaireData, 
    matchPercentage: number
  ): string {
    const reasons = [];
    
    // Education background
    if (questionnaire.subjectStream.toLowerCase().includes('science') && 
        course.eligibility.some(req => req.toLowerCase().includes('science'))) {
      reasons.push(`your ${questionnaire.subjectStream} background aligns perfectly with the course requirements`);
    }
    
    // Interest matching
    const matchingInterests = questionnaire.interests.filter(interest =>
      course.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
    );
    if (matchingInterests.length > 0) {
      reasons.push(`your interests in ${matchingInterests.join(', ')} directly relate to this field`);
    }
    
    // Career goals
    const matchingCareers = questionnaire.careerGoals.filter(goal =>
      course.jobProspects.some(prospect => 
        prospect.toLowerCase().includes(goal.toLowerCase()) ||
        goal.toLowerCase().includes(prospect.toLowerCase())
      )
    );
    if (matchingCareers.length > 0) {
      reasons.push(`it leads to careers in ${matchingCareers.join(', ')} which matches your goals`);
    }
    
    // Learning style
    if (course.learningStyle.some(style => 
        style.toLowerCase() === questionnaire.learningStyle.toLowerCase())) {
      reasons.push(`the ${questionnaire.learningStyle.toLowerCase()} learning approach suits your preferences`);
    }
    
    // Location preference
    if (questionnaire.preferredCountry.toLowerCase().includes('nepal') && 
        course.locations.includes('Nepal')) {
      reasons.push('it\'s available in Nepal as you prefer');
    } else if (questionnaire.preferredCountry.toLowerCase().includes('abroad') && 
               course.locations.includes('Abroad')) {
      reasons.push('it offers international study opportunities as you desire');
    }
    
    // Default reason if no specific matches
    if (reasons.length === 0) {
      reasons.push('it offers excellent career prospects and matches your academic background');
    }
    
    return `This course is recommended because ${reasons.slice(0, 2).join(' and ')}.`;
  }

  public generateRecommendations(questionnaire: QuestionnaireData): Recommendation {
    const courseMatches = courses.map(course => {
      const criteria: MatchCriteria = {
        educationMatch: this.calculateEducationMatch(questionnaire, course),
        streamMatch: 0, // Not used in current implementation
        interestMatch: this.calculateInterestMatch(questionnaire, course),
        learningStyleMatch: this.calculateLearningStyleMatch(questionnaire, course),
        locationMatch: this.calculateLocationMatch(questionnaire, course),
        budgetMatch: this.calculateBudgetMatch(questionnaire, course),
        careerMatch: this.calculateCareerMatch(questionnaire, course),
        personalityMatch: this.calculatePersonalityMatch(questionnaire, course)
      };
      
      const matchPercentage = Math.round(this.calculateOverallMatch(criteria));
      
      return {
        course,
        matchPercentage,
        reason: this.generateRecommendationReason(course, questionnaire, matchPercentage)
      };
    });
    
    // Sort by match percentage
    courseMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);
    
    // Ensure diversity in recommendations
    const primaryRecommendation = courseMatches[0];
    
    // Find alternatives from different categories
    const alternatives = [];
    const usedCategories = new Set(primaryRecommendation.course.tags);
    
    for (const match of courseMatches.slice(1)) {
      if (alternatives.length >= 2) break;
      
      // Try to find courses from different categories
      const hasNewCategory = match.course.tags.some(tag => !usedCategories.has(tag));
      if (hasNewCategory || alternatives.length === 0) {
        alternatives.push(match);
        match.course.tags.forEach(tag => usedCategories.add(tag));
      }
    }
    
    // If we still need more alternatives, add the next best matches
    while (alternatives.length < 2 && alternatives.length < courseMatches.length - 1) {
      const nextBest = courseMatches.find(match => 
        match !== primaryRecommendation && 
        !alternatives.includes(match)
      );
      if (nextBest) {
        alternatives.push(nextBest);
      } else {
        break;
      }
    }
    
    return {
      primary: primaryRecommendation,
      alternatives: alternatives,
      timestamp: new Date()
    };
  }
}

export const recommendationEngine = new RecommendationEngine();