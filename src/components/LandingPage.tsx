import React from 'react';
import { ArrowRight, Brain, Sparkles, Rocket, Target, Users, GraduationCap } from 'lucide-react';

interface LandingPageProps {
  onStartStudent: () => void;
  onStartProfessional: () => void;
  onStartCounselor: () => void;
  onViewFeatures: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onStartStudent, 
  onStartProfessional,
  onStartCounselor,
  onViewFeatures
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-blue-600 font-medium">AI-Powered Career Guidance</span>
          </div>

          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Your Personal
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 ml-2">
              AI Career Coach
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Navigate your career journey with confidence using personalized AI guidance tailored to your goals.
          </p>

          {/* Main CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            <button
              onClick={onStartStudent}
              className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Rocket className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Student</h3>
              <p className="text-sm text-gray-600">Plan your academic and career path</p>
            </button>

            <button
              onClick={onStartProfessional}
              className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Professional</h3>
              <p className="text-sm text-gray-600">Advance your career journey</p>
            </button>

            <button
              onClick={onStartCounselor}
              className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">AI Counselor</h3>
              <p className="text-sm text-gray-600">Get instant career advice</p>
            </button>
          </div>

          {/* Features Preview */}
          <button
            onClick={onViewFeatures}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors group"
          >
            Explore All Features
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6">
            <Brain className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-semibold mb-2">Brain Analysis</h3>
            <p className="text-sm text-gray-600">Discover your cognitive strengths and ideal career paths</p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6">
            <GraduationCap className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-semibold mb-2">Interview Prep</h3>
            <p className="text-sm text-gray-600">Practice with AI-powered mock interviews</p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6">
            <Users className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="font-semibold mb-2">Career Community</h3>
            <p className="text-sm text-gray-600">Connect with peers and mentors</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;