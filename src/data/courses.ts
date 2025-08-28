import { Course } from '../types';

export const courses: Course[] = [
  // Computer Science & IT
  {
    id: 'bsc-csit',
    name: 'BSc Computer Science and Information Technology (BSc CSIT)',
    level: 'Bachelor',
    targetGroup: 'Science stream students with strong analytical skills',
    eligibility: ['+2 Science with Mathematics', 'Physics, Chemistry, Mathematics background'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Software Developer', 'System Analyst', 'Database Administrator', 'IT Consultant', 'Web Developer'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Students who love programming', 'Problem solvers', 'Tech enthusiasts'],
    feeRange: { min: 800000, max: 1200000, currency: 'NRs' },
    tags: ['IT', 'Computer Science', 'Programming', 'Technology'],
    description: 'Comprehensive computer science program focusing on software development, algorithms, and modern computing technologies.',
    subjects: ['Programming', 'Data Structures', 'Database Systems', 'Computer Networks', 'Software Engineering'],
    careerPaths: ['Software Engineer', 'Full Stack Developer', 'Data Scientist', 'Cybersecurity Expert'],
    universities: ['Tribhuvan University', 'Kathmandu University', 'Pokhara University']
  },
  {
    id: 'bca',
    name: 'Bachelor of Computer Applications (BCA)',
    level: 'Bachelor',
    targetGroup: 'Students interested in computer applications and programming',
    eligibility: ['+2 in any stream', 'Basic computer knowledge preferred'],
    locations: ['Nepal'],
    duration: '3 years',
    jobProspects: ['Software Developer', 'Web Designer', 'System Administrator', 'Technical Support'],
    learningStyle: ['Practical', 'Project-based'],
    idealFor: ['Practical learners', 'Application developers', 'Web technology enthusiasts'],
    feeRange: { min: 600000, max: 900000, currency: 'NRs' },
    tags: ['IT', 'Computer Applications', 'Programming', 'Web Development'],
    description: 'Practical-oriented program focusing on computer applications, programming languages, and software development.',
    subjects: ['C Programming', 'Java', 'Web Technologies', 'Database Management', 'Mobile App Development'],
    careerPaths: ['Application Developer', 'Web Developer', 'Mobile App Developer', 'IT Support Specialist'],
    universities: ['Tribhuvan University', 'Pokhara University', 'Nepal Open University']
  },
  {
    id: 'bit',
    name: 'Bachelor of Information Technology (BIT)',
    level: 'Bachelor',
    targetGroup: 'Students passionate about information systems and technology management',
    eligibility: ['+2 Science or Management', 'Interest in technology and business'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['IT Manager', 'Systems Analyst', 'Network Administrator', 'IT Consultant'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Technology managers', 'System integrators', 'IT consultants'],
    feeRange: { min: 700000, max: 1000000, currency: 'NRs' },
    tags: ['IT', 'Information Systems', 'Technology Management'],
    description: 'Focuses on information technology management, systems analysis, and enterprise solutions.',
    subjects: ['Information Systems', 'Network Management', 'IT Project Management', 'Enterprise Solutions'],
    careerPaths: ['IT Manager', 'Systems Analyst', 'Technology Consultant', 'Network Administrator'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Engineering
  {
    id: 'computer-engineering',
    name: 'Bachelor of Computer Engineering',
    level: 'Bachelor',
    targetGroup: 'Science students interested in hardware and software integration',
    eligibility: ['+2 Science with Physics, Chemistry, Mathematics', 'Engineering entrance exam'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Hardware Engineer', 'Embedded Systems Developer', 'Robotics Engineer', 'System Architect'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Hardware enthusiasts', 'System designers', 'Innovation-driven students'],
    feeRange: { min: 1000000, max: 1500000, currency: 'NRs' },
    tags: ['Engineering', 'Computer Hardware', 'Embedded Systems', 'Robotics'],
    description: 'Comprehensive engineering program combining computer science with electrical engineering principles.',
    subjects: ['Digital Logic', 'Microprocessors', 'Computer Architecture', 'Embedded Systems', 'VLSI Design'],
    careerPaths: ['Computer Engineer', 'Embedded Systems Engineer', 'Hardware Designer', 'Robotics Engineer'],
    universities: ['Pulchowk Campus', 'Kathmandu University', 'Pokhara University']
  },
  {
    id: 'civil-engineering',
    name: 'Bachelor of Civil Engineering',
    level: 'Bachelor',
    targetGroup: 'Students interested in construction, infrastructure, and urban planning',
    eligibility: ['+2 Science with Physics, Chemistry, Mathematics', 'Engineering entrance exam'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Civil Engineer', 'Construction Manager', 'Urban Planner', 'Structural Engineer'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Infrastructure builders', 'Urban planners', 'Construction enthusiasts'],
    feeRange: { min: 900000, max: 1400000, currency: 'NRs' },
    tags: ['Engineering', 'Construction', 'Infrastructure', 'Urban Planning'],
    description: 'Engineering discipline focused on designing, constructing, and maintaining infrastructure.',
    subjects: ['Structural Engineering', 'Construction Management', 'Hydraulics', 'Geotechnical Engineering'],
    careerPaths: ['Civil Engineer', 'Project Manager', 'Consultant Engineer', 'Government Engineer'],
    universities: ['Pulchowk Campus', 'Kathmandu University', 'Pokhara University']
  },

  // Business & Management
  {
    id: 'bba',
    name: 'Bachelor of Business Administration (BBA)',
    level: 'Bachelor',
    targetGroup: 'Students interested in business management and entrepreneurship',
    eligibility: ['+2 in any stream', 'Good communication skills preferred'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Business Manager', 'Marketing Executive', 'Human Resource Manager', 'Entrepreneur'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Future entrepreneurs', 'Business leaders', 'Management enthusiasts'],
    feeRange: { min: 600000, max: 1000000, currency: 'NRs' },
    tags: ['Business', 'Management', 'Entrepreneurship', 'Marketing'],
    description: 'Comprehensive business education covering all aspects of modern business management.',
    subjects: ['Marketing', 'Finance', 'Human Resources', 'Operations Management', 'Business Strategy'],
    careerPaths: ['Business Manager', 'Marketing Manager', 'HR Manager', 'Business Consultant'],
    universities: ['Tribhuvan University', 'Kathmandu University', 'Pokhara University']
  },
  {
    id: 'bbs',
    name: 'Bachelor of Business Studies (BBS)',
    level: 'Bachelor',
    targetGroup: 'Management stream students seeking business education',
    eligibility: ['+2 Management or equivalent', 'Basic business knowledge preferred'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Business Officer', 'Banking Professional', 'Accountant', 'Administrative Officer'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Banking professionals', 'Business administrators', 'Financial analysts'],
    feeRange: { min: 400000, max: 800000, currency: 'NRs' },
    tags: ['Business', 'Banking', 'Finance', 'Administration'],
    description: 'Business studies program focusing on practical business skills and management principles.',
    subjects: ['Business Studies', 'Accounting', 'Economics', 'Banking', 'Business Law'],
    careerPaths: ['Bank Officer', 'Business Administrator', 'Accountant', 'Financial Analyst'],
    universities: ['Tribhuvan University', 'Nepal Open University']
  },

  // Medical & Health Sciences
  {
    id: 'mbbs',
    name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
    level: 'Bachelor',
    targetGroup: 'High-achieving science students passionate about healthcare',
    eligibility: ['+2 Science with Biology, Chemistry, Physics', 'Medical entrance exam', 'High academic performance'],
    locations: ['Nepal', 'Abroad'],
    duration: '5.5 years',
    jobProspects: ['Doctor', 'Medical Officer', 'Specialist', 'Medical Researcher'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Compassionate individuals', 'Science enthusiasts', 'Healthcare advocates'],
    feeRange: { min: 3000000, max: 8000000, currency: 'NRs' },
    tags: ['Medical', 'Healthcare', 'Medicine', 'Biology'],
    description: 'Comprehensive medical education to become a qualified doctor and serve in healthcare.',
    subjects: ['Anatomy', 'Physiology', 'Pathology', 'Pharmacology', 'Clinical Medicine'],
    careerPaths: ['General Physician', 'Specialist Doctor', 'Medical Researcher', 'Public Health Officer'],
    universities: ['Institute of Medicine', 'Kathmandu Medical College', 'Manipal College']
  },
  {
    id: 'bds',
    name: 'Bachelor of Dental Surgery (BDS)',
    level: 'Bachelor',
    targetGroup: 'Science students interested in dental healthcare',
    eligibility: ['+2 Science with Biology, Chemistry, Physics', 'Dental entrance exam'],
    locations: ['Nepal'],
    duration: '5 years',
    jobProspects: ['Dentist', 'Oral Surgeon', 'Dental Consultant', 'Dental Researcher'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Detail-oriented students', 'Healthcare professionals', 'Manual dexterity enthusiasts'],
    feeRange: { min: 2500000, max: 4000000, currency: 'NRs' },
    tags: ['Medical', 'Dental', 'Healthcare', 'Surgery'],
    description: 'Specialized medical program focusing on oral health, dental care, and oral surgery.',
    subjects: ['Oral Anatomy', 'Dental Materials', 'Oral Surgery', 'Periodontology', 'Orthodontics'],
    careerPaths: ['General Dentist', 'Orthodontist', 'Oral Surgeon', 'Dental Consultant'],
    universities: ['BP Koirala Institute', 'Kantipur Dental College', 'Nepal Medical College']
  },

  // Pharmacy
  {
    id: 'b-pharma',
    name: 'Bachelor of Pharmacy (B.Pharma)',
    level: 'Bachelor',
    targetGroup: 'Science students interested in pharmaceutical sciences',
    eligibility: ['+2 Science with Biology, Chemistry, Physics'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Pharmacist', 'Drug Inspector', 'Pharmaceutical Sales', 'Research Scientist'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Chemistry enthusiasts', 'Healthcare supporters', 'Research-minded students'],
    feeRange: { min: 800000, max: 1200000, currency: 'NRs' },
    tags: ['Pharmacy', 'Healthcare', 'Chemistry', 'Medicine'],
    description: 'Pharmaceutical sciences program focusing on drug development, manufacturing, and patient care.',
    subjects: ['Pharmaceutical Chemistry', 'Pharmacology', 'Drug Manufacturing', 'Clinical Pharmacy'],
    careerPaths: ['Hospital Pharmacist', 'Community Pharmacist', 'Drug Inspector', 'Pharmaceutical Researcher'],
    universities: ['Tribhuvan University', 'Kathmandu University', 'Pokhara University']
  },

  // International Courses - Australia
  {
    id: 'cs-australia',
    name: 'Bachelor of Computer Science - Australia',
    level: 'Bachelor',
    targetGroup: 'International students seeking world-class computer science education',
    eligibility: ['+2 Science with good grades', 'IELTS 6.5+', 'Strong English proficiency'],
    locations: ['Abroad'],
    duration: '3-4 years',
    jobProspects: ['Software Engineer', 'Data Scientist', 'AI Specialist', 'Tech Lead'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Global career aspirants', 'Tech innovators', 'Research enthusiasts'],
    feeRange: { min: 3500000, max: 5000000, currency: 'NRs' },
    tags: ['IT', 'International', 'Computer Science', 'Australia'],
    description: 'World-class computer science education in Australia with cutting-edge curriculum and research opportunities.',
    subjects: ['Advanced Programming', 'Machine Learning', 'Software Architecture', 'Cybersecurity'],
    careerPaths: ['Software Architect', 'AI Engineer', 'Research Scientist', 'Tech Entrepreneur'],
    universities: ['University of Melbourne', 'Australian National University', 'University of Sydney']
  },
  {
    id: 'engineering-australia',
    name: 'Bachelor of Engineering - Australia',
    level: 'Bachelor',
    targetGroup: 'Engineering aspirants seeking international exposure',
    eligibility: ['+2 Science with Mathematics', 'IELTS 6.5+', 'Strong academic record'],
    locations: ['Abroad'],
    duration: '4 years',
    jobProspects: ['Professional Engineer', 'Project Manager', 'Technical Consultant', 'Innovation Leader'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Innovation seekers', 'Global engineers', 'Technology leaders'],
    feeRange: { min: 4000000, max: 6000000, currency: 'NRs' },
    tags: ['Engineering', 'International', 'Australia', 'Innovation'],
    description: 'Comprehensive engineering education with global perspective and industry connections.',
    subjects: ['Engineering Design', 'Systems Engineering', 'Innovation Management', 'Sustainability'],
    careerPaths: ['Professional Engineer', 'Engineering Manager', 'Consultant Engineer', 'Technology Leader'],
    universities: ['University of Melbourne', 'UNSW Sydney', 'Monash University']
  },

  // Arts & Design
  {
    id: 'fine-arts',
    name: 'Bachelor of Fine Arts (BFA)',
    level: 'Bachelor',
    targetGroup: 'Creative students passionate about visual arts',
    eligibility: ['+2 in any stream', 'Portfolio submission', 'Creative aptitude'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Artist', 'Art Teacher', 'Gallery Curator', 'Art Therapist'],
    learningStyle: ['Practical', 'Project-based'],
    idealFor: ['Creative minds', 'Visual artists', 'Cultural enthusiasts'],
    feeRange: { min: 500000, max: 800000, currency: 'NRs' },
    tags: ['Arts', 'Creative', 'Visual Arts', 'Culture'],
    description: 'Comprehensive fine arts program developing artistic skills and creative expression.',
    subjects: ['Drawing', 'Painting', 'Sculpture', 'Art History', 'Contemporary Art'],
    careerPaths: ['Professional Artist', 'Art Educator', 'Museum Curator', 'Art Critic'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },
  {
    id: 'graphic-design',
    name: 'Bachelor of Graphic Design',
    level: 'Bachelor',
    targetGroup: 'Creative students interested in digital design and visual communication',
    eligibility: ['+2 in any stream', 'Basic computer skills', 'Creative portfolio'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Graphic Designer', 'UI/UX Designer', 'Brand Designer', 'Creative Director'],
    learningStyle: ['Practical', 'Project-based'],
    idealFor: ['Digital artists', 'Brand enthusiasts', 'Visual communicators'],
    feeRange: { min: 600000, max: 1000000, currency: 'NRs' },
    tags: ['Design', 'Graphics', 'Digital Arts', 'Visual Communication'],
    description: 'Modern design program combining traditional design principles with digital technologies.',
    subjects: ['Typography', 'Brand Design', 'Digital Illustration', 'Web Design', 'Motion Graphics'],
    careerPaths: ['Graphic Designer', 'Brand Designer', 'UI Designer', 'Creative Director'],
    universities: ['Kathmandu University', 'Arts Schools Nepal']
  },

  // Agriculture
  {
    id: 'agriculture',
    name: 'Bachelor of Science in Agriculture',
    level: 'Bachelor',
    targetGroup: 'Students interested in sustainable farming and food security',
    eligibility: ['+2 Science with Biology', 'Interest in farming and environment'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Agricultural Officer', 'Farm Manager', 'Agricultural Consultant', 'Food Technologist'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Environmental advocates', 'Rural development enthusiasts', 'Food security champions'],
    feeRange: { min: 400000, max: 700000, currency: 'NRs' },
    tags: ['Agriculture', 'Environment', 'Sustainability', 'Food Security'],
    description: 'Comprehensive agricultural science program focusing on sustainable farming and food production.',
    subjects: ['Crop Science', 'Soil Science', 'Plant Protection', 'Agricultural Economics', 'Food Technology'],
    careerPaths: ['Agricultural Scientist', 'Farm Manager', 'Agricultural Consultant', 'Food Inspector'],
    universities: ['Agriculture and Forestry University', 'Tribhuvan University']
  },

  // Veterinary Science
  {
    id: 'veterinary',
    name: 'Bachelor of Veterinary Science (BVSc)',
    level: 'Bachelor',
    targetGroup: 'Animal lovers with strong science background',
    eligibility: ['+2 Science with Biology, Chemistry, Physics', 'Veterinary entrance exam'],
    locations: ['Nepal'],
    duration: '5 years',
    jobProspects: ['Veterinarian', 'Animal Health Officer', 'Livestock Consultant', 'Pet Clinic Owner'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Animal lovers', 'Healthcare professionals', 'Rural service providers'],
    feeRange: { min: 1500000, max: 2500000, currency: 'NRs' },
    tags: ['Veterinary', 'Animal Health', 'Healthcare', 'Agriculture'],
    description: 'Veterinary medicine program for diagnosis, treatment, and prevention of animal diseases.',
    subjects: ['Animal Anatomy', 'Veterinary Medicine', 'Animal Surgery', 'Livestock Management'],
    careerPaths: ['Veterinarian', 'Animal Health Officer', 'Livestock Specialist', 'Pet Care Professional'],
    universities: ['Agriculture and Forestry University', 'Tribhuvan University']
  },

  // Law
  {
    id: 'law',
    name: 'Bachelor of Laws (LLB)',
    level: 'Bachelor',
    targetGroup: 'Students interested in legal profession and justice system',
    eligibility: ['+2 in any stream', 'Good communication skills', 'Interest in law and justice'],
    locations: ['Nepal'],
    duration: '5 years',
    jobProspects: ['Lawyer', 'Legal Advisor', 'Judge', 'Legal Consultant'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Justice advocates', 'Debate enthusiasts', 'Social reformers'],
    feeRange: { min: 500000, max: 1000000, currency: 'NRs' },
    tags: ['Law', 'Legal Studies', 'Justice', 'Government'],
    description: 'Comprehensive legal education covering various aspects of law and legal practice.',
    subjects: ['Constitutional Law', 'Criminal Law', 'Civil Law', 'International Law', 'Legal Practice'],
    careerPaths: ['Advocate', 'Legal Advisor', 'Corporate Lawyer', 'Judge'],
    universities: ['Tribhuvan University', 'Kathmandu School of Law', 'Pokhara University']
  },

  // Mass Communication
  {
    id: 'mass-communication',
    name: 'Bachelor of Mass Communication',
    level: 'Bachelor',
    targetGroup: 'Students interested in media, journalism, and communication',
    eligibility: ['+2 in any stream', 'Good communication skills', 'Interest in media'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Journalist', 'Media Producer', 'Public Relations Officer', 'Content Creator'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Communication experts', 'Media enthusiasts', 'Storytellers'],
    feeRange: { min: 500000, max: 900000, currency: 'NRs' },
    tags: ['Media', 'Journalism', 'Communication', 'Broadcasting'],
    description: 'Media and communication program covering journalism, broadcasting, and digital media.',
    subjects: ['Journalism', 'Broadcasting', 'Digital Media', 'Public Relations', 'Media Ethics'],
    careerPaths: ['Journalist', 'News Anchor', 'Content Creator', 'Media Manager'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Hotel Management
  {
    id: 'hotel-management',
    name: 'Bachelor of Hotel Management (BHM)',
    level: 'Bachelor',
    targetGroup: 'Students interested in hospitality and tourism industry',
    eligibility: ['+2 in any stream', 'Good communication skills', 'Service orientation'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Hotel Manager', 'Restaurant Manager', 'Tourism Officer', 'Event Manager'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Service-oriented individuals', 'Tourism enthusiasts', 'Cultural ambassadors'],
    feeRange: { min: 600000, max: 1000000, currency: 'NRs' },
    tags: ['Hospitality', 'Tourism', 'Hotel Management', 'Service'],
    description: 'Hospitality management program focusing on hotel operations, tourism, and customer service.',
    subjects: ['Hotel Operations', 'Food & Beverage', 'Tourism Management', 'Customer Service'],
    careerPaths: ['Hotel Manager', 'Tourism Manager', 'Event Coordinator', 'Restaurant Owner'],
    universities: ['Tribhuvan University', 'Nepal Academy of Tourism & Hotel Management']
  },

  // International Business - Canada
  {
    id: 'business-canada',
    name: 'Bachelor of Business Administration - Canada',
    level: 'Bachelor',
    targetGroup: 'Students seeking international business education',
    eligibility: ['+2 in any stream', 'IELTS 6.5+', 'Strong academic record'],
    locations: ['Abroad'],
    duration: '4 years',
    jobProspects: ['Business Manager', 'International Trade Specialist', 'Management Consultant', 'Entrepreneur'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Global business leaders', 'International entrepreneurs', 'Cross-cultural communicators'],
    feeRange: { min: 2500000, max: 4000000, currency: 'NRs' },
    tags: ['Business', 'International', 'Canada', 'Management'],
    description: 'International business program with global perspective and multicultural experience.',
    subjects: ['International Business', 'Global Marketing', 'Cross-cultural Management', 'International Finance'],
    careerPaths: ['International Business Manager', 'Global Marketing Manager', 'Trade Specialist', 'Business Consultant'],
    universities: ['University of Toronto', 'McGill University', 'University of British Columbia']
  },

  // Nursing
  {
    id: 'nursing',
    name: 'Bachelor of Science in Nursing (BSc Nursing)',
    level: 'Bachelor',
    targetGroup: 'Compassionate students interested in healthcare and patient care',
    eligibility: ['+2 Science with Biology', 'Good physical and mental health', 'Caring nature'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Registered Nurse', 'Nursing Supervisor', 'Public Health Nurse', 'Nursing Educator'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Caring individuals', 'Healthcare advocates', 'Patient care specialists'],
    feeRange: { min: 800000, max: 1500000, currency: 'NRs' },
    tags: ['Healthcare', 'Nursing', 'Patient Care', 'Medical'],
    description: 'Comprehensive nursing program preparing students for professional nursing practice.',
    subjects: ['Nursing Fundamentals', 'Medical-Surgical Nursing', 'Community Health', 'Psychiatric Nursing'],
    careerPaths: ['Staff Nurse', 'Nursing Supervisor', 'Public Health Officer', 'Nursing Instructor'],
    universities: ['Tribhuvan University', 'Kathmandu University', 'Pokhara University']
  },

  // Architecture
  {
    id: 'architecture',
    name: 'Bachelor of Architecture (B.Arch)',
    level: 'Bachelor',
    targetGroup: 'Creative students with spatial visualization skills',
    eligibility: ['+2 Science with Mathematics', 'Architecture entrance exam', 'Creative aptitude'],
    locations: ['Nepal'],
    duration: '5 years',
    jobProspects: ['Architect', 'Urban Planner', 'Interior Designer', 'Construction Consultant'],
    learningStyle: ['Theory', 'Practical', 'Project-based'],
    idealFor: ['Design thinkers', 'Space planners', 'Creative problem solvers'],
    feeRange: { min: 1000000, max: 1800000, currency: 'NRs' },
    tags: ['Architecture', 'Design', 'Construction', 'Urban Planning'],
    description: 'Architectural design program combining creativity, technology, and environmental consciousness.',
    subjects: ['Architectural Design', 'Building Construction', 'Urban Planning', 'Sustainable Design'],
    careerPaths: ['Licensed Architect', 'Urban Planner', 'Design Consultant', 'Project Manager'],
    universities: ['Tribhuvan University', 'Kathmandu University', 'Pokhara University']
  },

  // Psychology
  {
    id: 'psychology',
    name: 'Bachelor of Arts in Psychology',
    level: 'Bachelor',
    targetGroup: 'Students interested in human behavior and mental processes',
    eligibility: ['+2 in any stream', 'Interest in human behavior', 'Good observation skills'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Counselor', 'HR Professional', 'Social Worker', 'Research Assistant'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['People-oriented individuals', 'Mental health advocates', 'Human behavior enthusiasts'],
    feeRange: { min: 400000, max: 700000, currency: 'NRs' },
    tags: ['Psychology', 'Mental Health', 'Counseling', 'Human Behavior'],
    description: 'Psychology program exploring human behavior, cognition, and mental health.',
    subjects: ['General Psychology', 'Developmental Psychology', 'Abnormal Psychology', 'Counseling Psychology'],
    careerPaths: ['Clinical Psychologist', 'Counselor', 'HR Specialist', 'Social Worker'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Microbiology
  {
    id: 'microbiology',
    name: 'Bachelor of Science in Microbiology',
    level: 'Bachelor',
    targetGroup: 'Science students interested in microorganisms and laboratory work',
    eligibility: ['+2 Science with Biology, Chemistry', 'Interest in laboratory work'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Microbiologist', 'Laboratory Technician', 'Quality Control Officer', 'Research Scientist'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Laboratory enthusiasts', 'Research-minded students', 'Healthcare supporters'],
    feeRange: { min: 600000, max: 1000000, currency: 'NRs' },
    tags: ['Science', 'Microbiology', 'Laboratory', 'Research'],
    description: 'Microbiology program focusing on microorganisms and their applications in health and industry.',
    subjects: ['General Microbiology', 'Medical Microbiology', 'Industrial Microbiology', 'Immunology'],
    careerPaths: ['Clinical Microbiologist', 'Research Scientist', 'Quality Assurance Officer', 'Laboratory Manager'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Environmental Science
  {
    id: 'environmental-science',
    name: 'Bachelor of Environmental Science',
    level: 'Bachelor',
    targetGroup: 'Students passionate about environmental conservation',
    eligibility: ['+2 Science with Biology/Chemistry', 'Environmental awareness'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Environmental Scientist', 'Conservation Officer', 'Environmental Consultant', 'Research Officer'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Environmental advocates', 'Conservation enthusiasts', 'Sustainability champions'],
    feeRange: { min: 500000, max: 800000, currency: 'NRs' },
    tags: ['Environment', 'Conservation', 'Sustainability', 'Science'],
    description: 'Environmental science program addressing environmental challenges and conservation strategies.',
    subjects: ['Environmental Chemistry', 'Ecology', 'Environmental Impact Assessment', 'Conservation Biology'],
    careerPaths: ['Environmental Consultant', 'Conservation Scientist', 'Environmental Policy Analyst', 'Research Scientist'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Social Work
  {
    id: 'social-work',
    name: 'Bachelor of Social Work (BSW)',
    level: 'Bachelor',
    targetGroup: 'Students committed to social service and community development',
    eligibility: ['+2 in any stream', 'Interest in social service', 'Community orientation'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Social Worker', 'Community Developer', 'NGO Officer', 'Program Coordinator'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Social activists', 'Community servants', 'Change makers'],
    feeRange: { min: 300000, max: 600000, currency: 'NRs' },
    tags: ['Social Work', 'Community Development', 'NGO', 'Social Service'],
    description: 'Social work program preparing students for professional social service and community development.',
    subjects: ['Social Work Theory', 'Community Development', 'Social Research', 'Human Rights'],
    careerPaths: ['Social Worker', 'Program Manager', 'Community Organizer', 'Policy Advocate'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  },

  // Education
  {
    id: 'education',
    name: 'Bachelor of Education (B.Ed)',
    level: 'Bachelor',
    targetGroup: 'Students interested in teaching and educational development',
    eligibility: ['+2 in any stream', 'Interest in teaching', 'Good communication skills'],
    locations: ['Nepal'],
    duration: '4 years',
    jobProspects: ['Teacher', 'Educational Administrator', 'Curriculum Developer', 'Education Officer'],
    learningStyle: ['Theory', 'Practical'],
    idealFor: ['Future teachers', 'Education reformers', 'Knowledge sharers'],
    feeRange: { min: 300000, max: 600000, currency: 'NRs' },
    tags: ['Education', 'Teaching', 'Curriculum', 'Child Development'],
    description: 'Education program preparing professional teachers and educational leaders.',
    subjects: ['Educational Psychology', 'Teaching Methods', 'Curriculum Development', 'Child Development'],
    careerPaths: ['School Teacher', 'Educational Coordinator', 'Curriculum Specialist', 'Training Officer'],
    universities: ['Tribhuvan University', 'Kathmandu University']
  }
];

export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.id === id);
};

export const filterCourses = (filters: {
  tags?: string[];
  level?: string;
  location?: string;
  maxFee?: number;
}) => {
  return courses.filter(course => {
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => 
        course.tags.some(courseTag => 
          courseTag.toLowerCase().includes(tag.toLowerCase())
        )
      );
      if (!hasMatchingTag) return false;
    }
    
    if (filters.level && course.level !== filters.level) {
      return false;
    }
    
    if (filters.location) {
      if (filters.location === 'Nepal' && !course.locations.includes('Nepal')) {
        return false;
      }
      if (filters.location === 'Abroad' && !course.locations.includes('Abroad')) {
        return false;
      }
    }
    
    if (filters.maxFee && course.feeRange.min > filters.maxFee) {
      return false;
    }
    
    return true;
  });
};