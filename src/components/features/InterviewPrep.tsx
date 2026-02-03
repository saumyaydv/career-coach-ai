import React, { useState } from 'react';
import { MessageCircle, Brain, CheckCircle, AlertCircle, ArrowRight, BookOpen, Code, BarChart, Stethoscope, Briefcase, PenTool, FlaskRound as Flask, BookOpen as Book, Loader, RefreshCw, Layers, Target } from 'lucide-react';

interface MCQQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
  field: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

interface CareerPath {
  id: string;
  name: string;
  description: string;
  topics: string[];
}

const fields = [
  { 
    id: 'tech', 
    name: 'Technology', 
    icon: Code,
    careerPaths: [
      {
        id: 'frontend',
        name: 'Frontend Development',
        description: 'Build user interfaces and web applications',
        topics: ['React', 'JavaScript', 'CSS', 'Web Performance', 'Accessibility']
      },
      {
        id: 'backend',
        name: 'Backend Development',
        description: 'Build server-side applications and APIs',
        topics: ['Node.js', 'Databases', 'API Design', 'System Architecture', 'Security']
      },
      {
        id: 'fullstack',
        name: 'Full Stack Development',
        description: 'End-to-end application development',
        topics: ['Frontend', 'Backend', 'DevOps', 'Database Design', 'System Architecture']
      },
      {
        id: 'devops',
        name: 'DevOps Engineering',
        description: 'Manage deployment and infrastructure',
        topics: ['CI/CD', 'Cloud Services', 'Containerization', 'Infrastructure as Code', 'Monitoring']
      },
      {
        id: 'mobile',
        name: 'Mobile Development',
        description: 'Build mobile applications',
        topics: ['React Native', 'iOS', 'Android', 'Mobile UI/UX', 'App Performance']
      }
    ]
  },
  { 
    id: 'finance', 
    name: 'Finance', 
    icon: BarChart,
    careerPaths: [
      {
        id: 'investment-banking',
        name: 'Investment Banking',
        description: 'Work with financial markets and investments',
        topics: ['Financial Analysis', 'Market Research', 'Valuation', 'M&A', 'Financial Modeling']
      },
      {
        id: 'financial-analyst',
        name: 'Financial Analysis',
        description: 'Analyze financial data and markets',
        topics: ['Financial Statements', 'Risk Analysis', 'Forecasting', 'Excel Modeling', 'Business Analysis']
      },
      {
        id: 'wealth-management',
        name: 'Wealth Management',
        description: 'Manage client portfolios and investments',
        topics: ['Portfolio Management', 'Financial Planning', 'Client Relations', 'Investment Strategies', 'Risk Management']
      }
    ]
  },
  { 
    id: 'healthcare', 
    name: 'Healthcare', 
    icon: Stethoscope,
    careerPaths: [
      {
        id: 'clinical',
        name: 'Clinical Practice',
        description: 'Direct patient care and treatment',
        topics: ['Patient Care', 'Clinical Procedures', 'Medical Records', 'Healthcare Regulations', 'Treatment Planning']
      },
      {
        id: 'healthcare-admin',
        name: 'Healthcare Administration',
        description: 'Manage healthcare facilities and operations',
        topics: ['Healthcare Management', 'Policy', 'Operations', 'Quality Assurance', 'Healthcare Technology']
      },
      {
        id: 'research',
        name: 'Medical Research',
        description: 'Conduct medical research and clinical trials',
        topics: ['Research Methods', 'Clinical Trials', 'Data Analysis', 'Medical Statistics', 'Research Ethics']
      }
    ]
  },
  { 
    id: 'management', 
    name: 'Management', 
    icon: Briefcase,
    careerPaths: [
      {
        id: 'project-management',
        name: 'Project Management',
        description: 'Lead and manage projects',
        topics: ['Project Planning', 'Agile', 'Risk Management', 'Stakeholder Management', 'Team Leadership']
      },
      {
        id: 'product-management',
        name: 'Product Management',
        description: 'Develop and manage products',
        topics: ['Product Strategy', 'User Research', 'Market Analysis', 'Product Development', 'Roadmap Planning']
      }
    ]
  },
  { 
    id: 'design', 
    name: 'Design', 
    icon: PenTool,
    careerPaths: [
      {
        id: 'ux-design',
        name: 'UX Design',
        description: 'Design user experiences',
        topics: ['User Research', 'Information Architecture', 'Wireframing', 'Prototyping', 'Usability Testing']
      },
      {
        id: 'ui-design',
        name: 'UI Design',
        description: 'Create visual interfaces',
        topics: ['Visual Design', 'Design Systems', 'Typography', 'Color Theory', 'Interface Animation']
      }
    ]
  },
  { 
    id: 'science', 
    name: 'Science', 
    icon: Flask,
    careerPaths: [
      {
        id: 'data-science',
        name: 'Data Science',
        description: 'Analyze and interpret complex data',
        topics: ['Machine Learning', 'Statistics', 'Data Analysis', 'Python', 'Big Data']
      },
      {
        id: 'research-science',
        name: 'Research Science',
        description: 'Conduct scientific research',
        topics: ['Research Methods', 'Lab Techniques', 'Data Analysis', 'Scientific Writing', 'Grant Writing']
      }
    ]
  },
  { 
    id: 'education', 
    name: 'Education', 
    icon: Book,
    careerPaths: [
      {
        id: 'teaching',
        name: 'Teaching',
        description: 'Educate and mentor students',
        topics: ['Pedagogy', 'Curriculum Development', 'Assessment', 'Classroom Management', 'Educational Technology']
      },
      {
        id: 'instructional-design',
        name: 'Instructional Design',
        description: 'Design educational content and programs',
        topics: ['Learning Theory', 'Course Design', 'E-learning', 'Educational Technology', 'Assessment Design']
      }
    ]
  }
];

const InterviewPrep: React.FC = () => {
  const [selectedField, setSelectedField] = useState<string>('');
  const [selectedCareerPath, setSelectedCareerPath] = useState<string>('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [currentMCQ, setCurrentMCQ] = useState<MCQQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isLoadingGuide, setIsLoadingGuide] = useState(false);
  const [aiGuidance, setAiGuidance] = useState<string>('');
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);
  const [generatedQuestion, setGeneratedQuestion] = useState<MCQQuestion | null>(null);

  const selectedFieldData = fields.find(f => f.id === selectedField);
  const selectedCareerPathData = selectedFieldData?.careerPaths.find(cp => cp.id === selectedCareerPath);

  const handleAnswerSubmit = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
  };

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic)
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const generateNewQuestion = async () => {
    if (!selectedField || !selectedCareerPath || selectedTopics.length === 0) {
      return;
    }
    
    setIsGeneratingQuestion(true);
    try {
      const field = fields.find(f => f.id === selectedField);
      const careerPath = field?.careerPaths.find(cp => cp.id === selectedCareerPath);
      
      const prompt = `You are an expert interviewer creating multiple choice questions for ${field?.name} candidates pursuing a career in ${careerPath?.name}. 
Create a challenging interview question focusing specifically on the following topics: ${selectedTopics.join(', ')}.

CRITICAL: Your response must be ONLY valid JSON matching this exact structure, with no additional text or explanation:

{
  "question": "Write a clear, specific question here focusing on the selected topics",
  "options": [
    "First option here",
    "Second option here",
    "Third option here",
    "Fourth option here"
  ],
  "correctAnswer": 0,
  "explanation": "Write a detailed explanation here",
  "difficulty": "intermediate"
}

Requirements:
- question: Must be specific to the selected career path and topics
- options: Exactly 4 options, all plausible
- correctAnswer: Must be 0-3, matching the index of the correct option
- explanation: Must explain why the answer is correct and its relevance to the career path
- difficulty: Must be exactly "beginner", "intermediate", or "advanced"

Make the question challenging but fair, and ensure the explanation is thorough and relates to real-world scenarios in ${careerPath?.name}.`;

      const response = await fetch('http://localhost:3000/api/counsel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          profile: {
            question: prompt,
          },
        }),
      });

      const data = await response.json();
      
      if (!data.guidance) {
        throw new Error('No guidance received from the server');
      }

      const cleanedResponse = data.guidance
        .trim()
        .replace(/^```json\s*/, '')
        .replace(/^```\s*/, '')
        .replace(/```$/, '')
        .trim();

      try {
        const questionData = JSON.parse(cleanedResponse);
        
        if (!questionData.question || 
            !Array.isArray(questionData.options) ||
            questionData.options.length !== 4 ||
            typeof questionData.correctAnswer !== 'number' ||
            !questionData.explanation ||
            !['beginner', 'intermediate', 'advanced'].includes(questionData.difficulty)) {
          throw new Error('Invalid question format');
        }

        setGeneratedQuestion({
          id: `generated-${Date.now()}`,
          ...questionData,
          field: selectedField,
          category: selectedCareerPath
        });
        setCurrentMCQ(null);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } catch (e) {
        console.error('Failed to parse generated question:', e);
        setGeneratedQuestion(null);
        setSelectedAnswer(null);
        setShowExplanation(false);
      }
    } catch (error) {
      console.error('Error generating question:', error);
      setGeneratedQuestion(null);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } finally {
      setIsGeneratingQuestion(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          AI-Powered Interview Preparation
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Get personalized interview preparation guidance for your specific career path
        </p>
      </div>

      {/* Field Selection */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold flex items-center">
          <Layers className="w-5 h-5 mr-2" />
          Select Your Field
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {fields.map(field => {
            const Icon = field.icon;
            return (
              <button
                key={field.id}
                onClick={() => {
                  setSelectedField(field.id);
                  setSelectedCareerPath('');
                  setSelectedTopics([]);
                  setGeneratedQuestion(null);
                }}
                className={`p-6 rounded-lg border transition-all ${
                  selectedField === field.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <Icon className="w-8 h-8 mb-3 text-blue-600 mx-auto" />
                <span className="block text-center font-medium">{field.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Career Path Selection */}
      {selectedField && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Choose Your Career Path
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedFieldData?.careerPaths.map(path => (
              <button
                key={path.id}
                onClick={() => {
                  setSelectedCareerPath(path.id);
                  setSelectedTopics([]);
                  setGeneratedQuestion(null);
                }}
                className={`p-6 rounded-lg border transition-all text-left ${
                  selectedCareerPath === path.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <h3 className="font-semibold mb-2">{path.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{path.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Topic Selection */}
      {selectedCareerPath && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold flex items-center">
            <BookOpen className="w-5 h-5 mr-2" />
            Select Topics to Focus On
          </h2>
          <div className="flex flex-wrap gap-3">
            {selectedCareerPathData?.topics.map(topic => (
              <button
                key={topic}
                onClick={() => handleTopicToggle(topic)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedTopics.includes(topic)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Question Generation */}
      {selectedTopics.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold">Practice Questions</h2>
            </div>
            <button
              onClick={generateNewQuestion}
              disabled={isGeneratingQuestion}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGeneratingQuestion ? (
                <Loader className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Generate New Question
            </button>
          </div>

          {(generatedQuestion || currentMCQ) && (
            <div className="space-y-6">
              <div className={`px-3 py-1 rounded-full text-sm inline-flex ${
                (generatedQuestion || currentMCQ).difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                (generatedQuestion || currentMCQ).difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {(generatedQuestion || currentMCQ).difficulty}
              </div>

              <h3 className="text-lg font-medium">{(generatedQuestion || currentMCQ).question}</h3>

              <div className="space-y-3">
                {(generatedQuestion || currentMCQ).options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSubmit(index)}
                    disabled={showExplanation}
                    className={`w-full p-4 rounded-lg border text-left transition-all ${
                      showExplanation
                        ? index === (generatedQuestion || currentMCQ).correctAnswer
                          ? 'border-green-500 bg-green-50'
                          : selectedAnswer === index
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center">
                      {showExplanation && index === (generatedQuestion || currentMCQ).correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                      )}
                      {showExplanation && selectedAnswer === index && index !== (generatedQuestion || currentMCQ).correctAnswer && (
                        <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                      )}
                      {option}
                    </div>
                  </button>
                ))}
              </div>

              {showExplanation && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Explanation:</h4>
                  <p className="text-gray-700">{(generatedQuestion || currentMCQ).explanation}</p>
                </div>
              )}

              {showExplanation && (
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      generateNewQuestion();
                    }}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Next Question
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;