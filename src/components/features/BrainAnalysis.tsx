import React, { useState } from 'react';
import { Brain, ChevronRight, Award, Sparkles, Scale, Target } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  category: 'left' | 'right';
  trait: string;
}

const questions: Question[] = [
  // Left Brain Questions
  {
    id: 1,
    text: "When solving problems, I prefer to follow a step-by-step approach",
    category: "left",
    trait: "analytical"
  },
  {
    id: 2,
    text: "I enjoy working with numbers and detailed calculations",
    category: "left",
    trait: "mathematical"
  },
  {
    id: 3,
    text: "I prefer structured and well-organized environments",
    category: "left",
    trait: "organized"
  },
  {
    id: 4,
    text: "Facts and logic influence my decisions more than feelings",
    category: "left",
    trait: "logical"
  },
  {
    id: 5,
    text: "I enjoy analyzing complex problems and finding solutions",
    category: "left",
    trait: "analytical"
  },
  {
    id: 6,
    text: "I prefer clear, detailed instructions over open-ended tasks",
    category: "left",
    trait: "structured"
  },
  {
    id: 7,
    text: "I'm good at planning and managing time efficiently",
    category: "left",
    trait: "organized"
  },
  {
    id: 8,
    text: "I enjoy subjects like mathematics and science",
    category: "left",
    trait: "mathematical"
  },

  // Right Brain Questions
  {
    id: 9,
    text: "I often rely on intuition when making decisions",
    category: "right",
    trait: "intuitive"
  },
  {
    id: 10,
    text: "I enjoy expressing myself through art, music, or writing",
    category: "right",
    trait: "creative"
  },
  {
    id: 11,
    text: "I can easily imagine how things will look in different arrangements",
    category: "right",
    trait: "visual"
  },
  {
    id: 12,
    text: "I'm good at understanding others' emotions and perspectives",
    category: "right",
    trait: "empathetic"
  },
  {
    id: 13,
    text: "I enjoy brainstorming and coming up with new ideas",
    category: "right",
    trait: "creative"
  },
  {
    id: 14,
    text: "I prefer open-ended projects that allow for creativity",
    category: "right",
    trait: "creative"
  },
  {
    id: 15,
    text: "I often think in images rather than words",
    category: "right",
    trait: "visual"
  },
  {
    id: 16,
    text: "I enjoy exploring different possibilities and scenarios",
    category: "right",
    trait: "intuitive"
  }
];

interface CareerSuggestion {
  title: string;
  description: string;
  skills: string[];
  brainDominance: 'left' | 'right' | 'balanced';
  growthPotential: string;
}

const careerSuggestions: CareerSuggestion[] = [
  // Left Brain Dominant Careers
  {
    title: "Data Scientist",
    description: "Analyze complex data sets to help organizations make data-driven decisions",
    skills: ["Statistical Analysis", "Programming", "Machine Learning", "Problem Solving"],
    brainDominance: "left",
    growthPotential: "High demand with excellent growth prospects"
  },
  {
    title: "Financial Analyst",
    description: "Evaluate financial data and market trends to guide investment decisions",
    skills: ["Financial Modeling", "Risk Analysis", "Market Research", "Analytical Thinking"],
    brainDominance: "left",
    growthPotential: "Strong career progression opportunities"
  },
  {
    title: "Software Engineer",
    description: "Design and develop software solutions using logical problem-solving",
    skills: ["Programming", "Algorithm Design", "System Architecture", "Debugging"],
    brainDominance: "left",
    growthPotential: "Excellent growth with continuous learning"
  },

  // Right Brain Dominant Careers
  {
    title: "UX/UI Designer",
    description: "Create intuitive and visually appealing digital experiences",
    skills: ["Visual Design", "User Empathy", "Creative Problem Solving", "Prototyping"],
    brainDominance: "right",
    growthPotential: "Growing demand in digital industries"
  },
  {
    title: "Art Director",
    description: "Lead creative teams and shape visual storytelling strategies",
    skills: ["Visual Communication", "Creative Direction", "Team Leadership", "Design Thinking"],
    brainDominance: "right",
    growthPotential: "Good prospects in creative industries"
  },
  {
    title: "Content Strategist",
    description: "Develop engaging content strategies that connect with audiences",
    skills: ["Storytelling", "Content Planning", "Audience Insight", "Creative Writing"],
    brainDominance: "right",
    growthPotential: "Growing demand in digital marketing"
  },

  // Balanced Brain Careers
  {
    title: "Product Manager",
    description: "Bridge technical and creative aspects of product development",
    skills: ["Strategic Thinking", "User Empathy", "Technical Understanding", "Communication"],
    brainDominance: "balanced",
    growthPotential: "Excellent career progression path"
  },
  {
    title: "Architect",
    description: "Combine technical expertise with creative design",
    skills: ["Spatial Design", "Technical Drawing", "Creative Problem Solving", "Project Management"],
    brainDominance: "balanced",
    growthPotential: "Stable with opportunities for specialization"
  },
  {
    title: "Marketing Manager",
    description: "Blend data analysis with creative campaign development",
    skills: ["Market Analysis", "Creative Strategy", "Campaign Planning", "Leadership"],
    brainDominance: "balanced",
    growthPotential: "Strong growth potential across industries"
  }
];

const BrainAnalysis: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: value }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let leftBrainScore = 0;
    let rightBrainScore = 0;
    let totalQuestions = { left: 0, right: 0 };

    Object.entries(answers).forEach(([questionId, value]) => {
      const question = questions.find(q => q.id === parseInt(questionId));
      if (question) {
        if (question.category === 'left') {
          leftBrainScore += value;
          totalQuestions.left++;
        } else {
          rightBrainScore += value;
          totalQuestions.right++;
        }
      }
    });

    const leftPercentage = (leftBrainScore / (totalQuestions.left * 5)) * 100;
    const rightPercentage = (rightBrainScore / (totalQuestions.right * 5)) * 100;

    setAnalysisComplete(true);
    setShowResults(true);
  };

  const getRecommendedCareers = () => {
    const leftBrainScore = Object.entries(answers)
      .filter(([questionId]) => questions.find(q => q.id === parseInt(questionId))?.category === 'left')
      .reduce((sum, [_, value]) => sum + value, 0);

    const rightBrainScore = Object.entries(answers)
      .filter(([questionId]) => questions.find(q => q.id === parseInt(questionId))?.category === 'right')
      .reduce((sum, [_, value]) => sum + value, 0);

    const totalLeft = questions.filter(q => q.category === 'left').length * 5;
    const totalRight = questions.filter(q => q.category === 'right').length * 5;

    const leftPercentage = (leftBrainScore / totalLeft) * 100;
    const rightPercentage = (rightBrainScore / totalRight) * 100;

    if (Math.abs(leftPercentage - rightPercentage) <= 10) {
      return careerSuggestions.filter(career => career.brainDominance === 'balanced');
    } else if (leftPercentage > rightPercentage) {
      return careerSuggestions.filter(career => career.brainDominance === 'left');
    } else {
      return careerSuggestions.filter(career => career.brainDominance === 'right');
    }
  };

  const renderQuestion = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Question {currentQuestion + 1} of {questions.length}</h2>
          <div className="text-sm text-gray-600">
            Progress: {Math.round((currentQuestion / questions.length) * 100)}%
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <p className="text-lg mb-6">{questions[currentQuestion].text}</p>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((value) => (
            <button
              key={value}
              onClick={() => handleAnswer(value)}
              className="w-full p-4 text-left rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors"
            >
              {value === 5 && "Strongly Agree"}
              {value === 4 && "Agree"}
              {value === 3 && "Neutral"}
              {value === 2 && "Disagree"}
              {value === 1 && "Strongly Disagree"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderResults = () => {
    const recommendedCareers = getRecommendedCareers();
    const leftBrainScore = Object.entries(answers)
      .filter(([questionId]) => questions.find(q => q.id === parseInt(questionId))?.category === 'left')
      .reduce((sum, [_, value]) => sum + value, 0);

    const rightBrainScore = Object.entries(answers)
      .filter(([questionId]) => questions.find(q => q.id === parseInt(questionId))?.category === 'right')
      .reduce((sum, [_, value]) => sum + value, 0);

    const totalLeft = questions.filter(q => q.category === 'left').length * 5;
    const totalRight = questions.filter(q => q.category === 'right').length * 5;

    const leftPercentage = Math.round((leftBrainScore / totalLeft) * 100);
    const rightPercentage = Math.round((rightBrainScore / totalRight) * 100);

    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Your Brain Dominance Analysis</h2>
          
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Left Brain</span>
                <span className="text-sm text-gray-600">{leftPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${leftPercentage}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">Logical • Analytical • Structured</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Right Brain</span>
                <span className="text-sm text-gray-600">{rightPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-purple-600 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${rightPercentage}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">Creative • Intuitive • Holistic</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold mb-4">Recommended Career Paths</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCareers.map((career, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-lg mb-2">{career.title}</h4>
                  <p className="text-gray-600 text-sm mb-4">{career.description}</p>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium mb-2">Key Skills:</div>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-white rounded-full text-xs text-gray-600 border"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-sm">
                      <div className="font-medium mb-1">Growth Potential:</div>
                      <p className="text-gray-600">{career.growthPotential}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Next Steps</h4>
              <p className="text-sm text-gray-600 mt-1">
                Based on your brain dominance analysis, consider exploring these career paths in detail.
                You can use our AI Career Counselor to learn more about specific roles and get
                personalized guidance for your career journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Brain Dominance Analysis
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover your cognitive strengths and get personalized career recommendations
            based on your thinking style.
          </p>
        </div>

        {!analysisComplete && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Cognitive Analysis</h3>
              <p className="text-sm text-gray-600">
                Understand your thinking patterns and decision-making style
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Career Matching</h3>
              <p className="text-sm text-gray-600">
                Get career recommendations aligned with your cognitive strengths
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Personalized Insights</h3>
              <p className="text-sm text-gray-600">
                Receive detailed insights about your thinking preferences
              </p>
            </div>
          </div>
        )}

        {!showResults ? renderQuestion() : renderResults()}
      </div>
    </div>
  );
};

export default BrainAnalysis;