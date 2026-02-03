import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import GuidanceSystem from './components/GuidanceSystem';
import LandingPage from './components/LandingPage';
import AICounselor from './components/AICounselor';
import InterviewPrep from './components/features/InterviewPrep';
import BrainAnalysis from './components/features/BrainAnalysis';
import FeaturesPage from './components/FeaturesPage';

function App() {
  const [showGuidance, setShowGuidance] = useState(false);
  const [showCounselor, setShowCounselor] = useState(false);
  const [showInterviewPrep, setShowInterviewPrep] = useState(false);
  const [showBrainAnalysis, setShowBrainAnalysis] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);
  const [isStudent, setIsStudent] = useState<boolean | null>(null);

  if (showFeatures) {
    return (
      <FeaturesPage
        onBack={() => setShowFeatures(false)}
        onViewInterviewPrep={() => {
          setShowFeatures(false);
          setShowInterviewPrep(true);
        }}
        onViewBrainAnalysis={() => {
          setShowFeatures(false);
          setShowBrainAnalysis(true);
        }}
      />
    );
  }

  if (showBrainAnalysis) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setShowBrainAnalysis(false)}
            className="mb-8 inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <BrainAnalysis />
        </div>
      </div>
    );
  }

  if (showInterviewPrep) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setShowInterviewPrep(false)}
            className="mb-8 inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <InterviewPrep />
        </div>
      </div>
    );
  }

  if (showCounselor) {
    return <AICounselor onBack={() => setShowCounselor(false)} />;
  }

  if (!showGuidance) {
    return (
      <LandingPage 
        onStartStudent={() => {
          setIsStudent(true);
          setShowGuidance(true);
        }}
        onStartProfessional={() => {
          setIsStudent(false);
          setShowGuidance(true);
        }}
        onStartCounselor={() => setShowCounselor(true)}
        onViewFeatures={() => setShowFeatures(true)}
      />
    );
  }

  return <GuidanceSystem initialIsStudent={isStudent!} onBack={() => setShowGuidance(false)} />;
}

export default App;