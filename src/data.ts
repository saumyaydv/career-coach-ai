import { Field, Skill, CareerPath, StreamRecommendation } from './types';

export const fields: Field[] = [
  {
    id: 'tech',
    name: 'Technology',
    description: 'Software development, IT, and digital solutions'
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Medical, nursing, and healthcare services'
  },
  {
    id: 'finance',
    name: 'Finance',
    description: 'Banking, investment, and financial services'
  },
  {
    id: 'design',
    name: 'Design',
    description: 'UX/UI, graphic design, and creative services'
  },
  {
    id: 'science',
    name: 'Pure Sciences',
    description: 'Research, laboratories, and scientific exploration'
  },
  {
    id: 'arts',
    name: 'Arts & Humanities',
    description: 'Literature, fine arts, and social sciences'
  }
];

export const skills: Skill[] = [
  // Technology Skills
  { id: 'js', name: 'JavaScript', category: 'tech' },
  { id: 'python', name: 'Python', category: 'tech' },
  { id: 'java', name: 'Java', category: 'tech' },
  { id: 'react', name: 'React', category: 'tech' },
  { id: 'angular', name: 'Angular', category: 'tech' },
  { id: 'node', name: 'Node.js', category: 'tech' },
  { id: 'sql', name: 'SQL', category: 'tech' },
  { id: 'aws', name: 'AWS', category: 'tech' },
  { id: 'devops', name: 'DevOps', category: 'tech' },
  { id: 'mobile', name: 'Mobile Development', category: 'tech' },

  // Healthcare Skills
  { id: 'patient-care', name: 'Patient Care', category: 'healthcare' },
  { id: 'clinical', name: 'Clinical Practice', category: 'healthcare' },
  { id: 'medical-records', name: 'Medical Records', category: 'healthcare' },
  { id: 'healthcare-tech', name: 'Healthcare Technology', category: 'healthcare' },
  { id: 'pharma', name: 'Pharmaceutical Knowledge', category: 'healthcare' },
  { id: 'diagnostics', name: 'Diagnostic Skills', category: 'healthcare' },
  { id: 'emergency', name: 'Emergency Care', category: 'healthcare' },
  { id: 'medical-devices', name: 'Medical Devices', category: 'healthcare' },

  // Finance Skills
  { id: 'financial-analysis', name: 'Financial Analysis', category: 'finance' },
  { id: 'investment', name: 'Investment Management', category: 'finance' },
  { id: 'risk-mgmt', name: 'Risk Management', category: 'finance' },
  { id: 'accounting', name: 'Accounting', category: 'finance' },
  { id: 'banking', name: 'Banking Operations', category: 'finance' },
  { id: 'trading', name: 'Trading', category: 'finance' },
  { id: 'fintech', name: 'FinTech', category: 'finance' },
  { id: 'compliance', name: 'Regulatory Compliance', category: 'finance' },

  // Design Skills
  { id: 'ui-design', name: 'UI Design', category: 'design' },
  { id: 'ux-research', name: 'UX Research', category: 'design' },
  { id: 'graphic-design', name: 'Graphic Design', category: 'design' },
  { id: 'figma', name: 'Figma', category: 'design' },
  { id: 'adobe-suite', name: 'Adobe Creative Suite', category: 'design' },
  { id: 'motion-design', name: 'Motion Design', category: 'design' },
  { id: 'prototyping', name: 'Prototyping', category: 'design' },
  { id: 'design-systems', name: 'Design Systems', category: 'design' },

  // Science Skills
  { id: 'research', name: 'Research Methodology', category: 'science' },
  { id: 'data-analysis', name: 'Data Analysis', category: 'science' },
  { id: 'lab-tech', name: 'Laboratory Techniques', category: 'science' },
  { id: 'scientific-writing', name: 'Scientific Writing', category: 'science' },
  { id: 'experimentation', name: 'Experimentation', category: 'science' },
  { id: 'statistical-analysis', name: 'Statistical Analysis', category: 'science' },
  { id: 'microscopy', name: 'Microscopy', category: 'science' },
  { id: 'molecular-bio', name: 'Molecular Biology', category: 'science' },

  // Arts & Humanities Skills
  { id: 'content-writing', name: 'Content Writing', category: 'arts' },
  { id: 'critical-analysis', name: 'Critical Analysis', category: 'arts' },
  { id: 'research-writing', name: 'Research Writing', category: 'arts' },
  { id: 'cultural-studies', name: 'Cultural Studies', category: 'arts' },
  { id: 'creative-writing', name: 'Creative Writing', category: 'arts' },
  { id: 'editing', name: 'Editing', category: 'arts' },
  { id: 'language-prof', name: 'Language Proficiency', category: 'arts' },
  { id: 'social-research', name: 'Social Research', category: 'arts' }
];

export const experienceLevels = [
  'Entry Level',
  'Junior (1-3 years)',
  'Mid-Level (3-5 years)',
  'Senior (5+ years)'
];

export const interests = [
  'Problem Solving',
  'Creativity',
  'Leadership',
  'Research',
  'Teaching',
  'Analysis',
  'Communication',
  'Innovation',
  'Teamwork',
  'Project Management',
  'Client Relations',
  'Strategic Thinking'
];

export const mockCareerPaths: CareerPath[] = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    description: 'Build user interfaces and web applications',
    requiredSkills: ['js', 'react'],
    growthPotential: 'High demand with continuous learning opportunities',
    salary: '$70,000 - $150,000'
  },
  {
    id: 'uxdesigner',
    title: 'UX Designer',
    description: 'Design user experiences for digital products',
    requiredSkills: ['ui-design', 'ux-research'],
    growthPotential: 'Growing field with increasing importance',
    salary: '$65,000 - $130,000'
  }
];

export const academicPerformanceLevels = [
  'Excellent (90-100%)',
  'Very Good (80-89%)',
  'Good (70-79%)',
  'Average (60-69%)',
  'Below Average (<60%)'
];

export const subjects = [
  'Mathematics',
  'Science',
  'English',
  'Social Studies',
  'Computer Science',
  'Physics',
  'Chemistry',
  'Biology',
  'Economics',
  'Business Studies',
  'Accounts',
  'Literature',
  'History',
  'Geography',
  'Arts'
];

export const streamRecommendations: StreamRecommendation[] = [
  {
    stream: 'Science',
    description: 'Perfect for students interested in scientific principles, research, and technology',
    careers: [
      'Doctor',
      'Engineer',
      'Scientist',
      'IT Professional',
      'Researcher',
      'Pharmacist'
    ],
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics'],
    skillsRequired: ['Analytical Thinking', 'Problem Solving', 'Research', 'Laboratory Work']
  },
  {
    stream: 'Commerce',
    description: 'Ideal for students interested in business, finance, and entrepreneurship',
    careers: [
      'Chartered Accountant',
      'Business Manager',
      'Investment Banker',
      'Financial Analyst',
      'Entrepreneur'
    ],
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
    skillsRequired: ['Numerical Ability', 'Business Acumen', 'Analysis', 'Communication']
  },
  {
    stream: 'Arts',
    description: 'Great for students passionate about creativity, humanities, and social sciences',
    careers: [
      'Journalist',
      'Lawyer',
      'Teacher',
      'Social Worker',
      'Content Creator',
      'Designer'
    ],
    subjects: ['History', 'Political Science', 'Psychology', 'Literature', 'Fine Arts'],
    skillsRequired: ['Creativity', 'Critical Thinking', 'Writing', 'Research']
  }
];