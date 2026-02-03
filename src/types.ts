export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface Field {
  id: string;
  name: string;
  description: string;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  growthPotential: string;
  salary: string;
}

export interface UserProfile {
  selectedField: string;
  selectedSkills: string[];
  experienceLevel: string;
  interests: string[];
  isStudent?: boolean;
  academicPerformance?: string;
  preferredSubjects?: string[];
}

export interface StreamRecommendation {
  stream: string;
  description: string;
  careers: string[];
  subjects: string[];
  skillsRequired: string[];
}

export interface ResumeTemplate {
  id: string;
  name: string;
  category: string;
  previewUrl: string;
}

export interface CareerResource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'interview' | 'case-study';
  url: string;
  duration?: string;
  thumbnail?: string;
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  sampleAnswer?: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  likes: number;
  comments: number;
  tags: string[];
}

export interface ExportFormat {
  id: string;
  name: string;
  description: string;
  format: 'pdf' | 'docx' | 'pptx';
  icon: string;
}