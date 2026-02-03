import React from 'react';
import { ArrowLeft, GraduationCap, Brain, Users, Target, Trophy, Rocket } from 'lucide-react';

interface FeaturesPageProps {
  onBack: () => void;
  onViewInterviewPrep: () => void;
  onViewBrainAnalysis: () => void;
}

const FeaturesPage: React.FC<FeaturesPageProps> = ({
  onBack,
  onViewInterviewPrep,
  onViewBrainAnalysis
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={onBack}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Career Development Tools
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to plan, build, and advance your career
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <button
            onClick={onViewBrainAnalysis}
            className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Brain Analysis</h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li className="flex items-center">
                <Target className="w-4 h-4 mr-2 text-purple-600" />
                Cognitive strengths assessment
              </li>
              <li className="flex items-center">
                <Trophy className="w-4 h-4 mr-2 text-purple-600" />
                Personalized career matching
              </li>
              <li className="flex items-center">
                <Rocket className="w-4 h-4 mr-2 text-purple-600" />
                Detailed insights
              </li>
            </ul>
          </button>

          <button
            onClick={onViewInterviewPrep}
            className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Interview Prep</h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li className="flex items-center">
                <Brain className="w-4 h-4 mr-2 text-green-600" />
                AI-powered practice
              </li>
              <li className="flex items-center">
                <Target className="w-4 h-4 mr-2 text-green-600" />
                Field-specific questions
              </li>
              <li className="flex items-center">
                <Trophy className="w-4 h-4 mr-2 text-green-600" />
                Expert guidance
              </li>
            </ul>
          </button>
        </div>

        {/* Additional Features */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-8 text-center">Additional Tools & Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: 'AI Career Counselor',
                description: '24/7 guidance for your career questions'
              },
              {
                icon: Users,
                title: 'Community',
                description: 'Connect with peers and mentors'
              },
              {
                icon: Target,
                title: 'Skill Assessment',
                description: 'Evaluate and improve your skills'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;