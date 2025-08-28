// Server-side recommendation engine
export const generateRecommendations = (questionnaire, courses) => {
  const calculateMatch = (course, questionnaire) => {
    let score = 0;
    let maxScore = 0;

    // Education match (25 points)
    maxScore += 25;
    if (course.eligibility && course.eligibility.length > 0) {
      const educationMatch = course.eligibility.some(req => 
        req.toLowerCase().includes(questionnaire.lastEducation.toLowerCase()) ||
        req.toLowerCase().includes(questionnaire.subjectStream.toLowerCase()) ||
        req.toLowerCase().includes('any stream')
      );
      if (educationMatch) score += 25;
    } else {
      score += 12; // Default partial score if no specific requirements
    }

    // Interest match (25 points)
    maxScore += 25;
    const interestMatches = questionnaire.interests.filter(interest =>
      course.tags.some(tag => 
        tag.toLowerCase().includes(interest.toLowerCase()) ||
        interest.toLowerCase().includes(tag.toLowerCase())
      )
    );
    score += Math.min(interestMatches.length * 8, 25);

    // Learning style match (15 points)
    maxScore += 15;
    if (course.learningStyle.some(style => 
        style.toLowerCase() === questionnaire.learningStyle.toLowerCase())) {
      score += 15;
    } else if (questionnaire.learningStyle.toLowerCase().includes('mixed')) {
      score += 10;
    }

    // Location preference (10 points)
    maxScore += 10;
    if (questionnaire.preferredCountry.toLowerCase().includes('nepal') && 
        course.locations.includes('Nepal')) {
      score += 10;
    } else if (questionnaire.preferredCountry.toLowerCase().includes('abroad') && 
               course.locations.includes('Abroad')) {
      score += 10;
    } else if (questionnaire.preferredCountry.toLowerCase().includes('both')) {
      score += 8;
    }

    // Budget match (10 points)
    maxScore += 10;
    if (questionnaire.budgetPreference === 0 || course.feeRange.min <= questionnaire.budgetPreference) {
      score += 10;
    } else if (course.feeRange.min <= questionnaire.budgetPreference * 1.2) {
      score += 6;
    }

    // Career goals match (15 points)
    maxScore += 15;
    const careerMatches = questionnaire.careerGoals.filter(goal =>
      course.jobProspects.some(prospect => 
        prospect.toLowerCase().includes(goal.toLowerCase()) ||
        goal.toLowerCase().includes(prospect.toLowerCase())
      )
    );
    score += Math.min(careerMatches.length * 5, 15);

    return Math.round((score / maxScore) * 100);
  };

  const generateReason = (course, questionnaire, matchPercentage) => {
    const reasons = [];

    // Check education background
    if (questionnaire.subjectStream.toLowerCase().includes('science') && 
        course.eligibility.some(req => req.toLowerCase().includes('science'))) {
      reasons.push(`your ${questionnaire.subjectStream} background aligns with the requirements`);
    }

    // Check interests
    const matchingInterests = questionnaire.interests.filter(interest =>
      course.tags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
    );
    if (matchingInterests.length > 0) {
      reasons.push(`your interests in ${matchingInterests.slice(0, 2).join(' and ')} match this field`);
    }

    // Check career goals
    const matchingCareers = questionnaire.careerGoals.filter(goal =>
      course.jobProspects.some(prospect => 
        prospect.toLowerCase().includes(goal.toLowerCase())
      )
    );
    if (matchingCareers.length > 0) {
      reasons.push(`it offers careers in ${matchingCareers[0]} which aligns with your goals`);
    }

    if (reasons.length === 0) {
      reasons.push('it matches your academic profile and offers excellent career prospects');
    }

    return `This course is recommended because ${reasons.slice(0, 2).join(' and ')}.`;
  };

  // Calculate matches for all courses
  const courseMatches = courses.map(course => {
    const matchPercentage = calculateMatch(course, questionnaire);
    return {
      course,
      matchPercentage,
      reason: generateReason(course, questionnaire, matchPercentage)
    };
  });

  // Sort by match percentage
  courseMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);

  // Select primary and alternatives
  const primary = courseMatches[0];
  const alternatives = courseMatches.slice(1, 3);

  return {
    primary,
    alternatives,
    timestamp: new Date()
  };
};