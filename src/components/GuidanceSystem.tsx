import React, { useState } from 'react';
import { ChevronRight, Briefcase, GraduationCap, Target, Award, BookOpen, ArrowLeft } from 'lucide-react';
import { 
  fields, 
  skills, 
  experienceLevels, 
  interests, 
  mockCareerPaths,
  academicPerformanceLevels,
  subjects,
  streamRecommendations 
} from '../data';
import type { UserProfile } from '../types';

interface GuidanceSystemProps {
  initialIsStudent: boolean;
  onBack?: () => void;
}

const GuidanceSystem: React.FC<GuidanceSystemProps> = ({ initialIsStudent, onBack }) => {
  const [step, setStep] = useState(1);
  const [isStudent] = useState(initialIsStudent);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    selectedField: '',
    selectedSkills: [],
    experienceLevel: '',
    interests: [],
    isStudent: initialIsStudent,
    academicPerformance: '',
    preferredSubjects: []
  });
  const [guidance, setGuidance] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFieldSelect = (fieldId: string) => {
    setUserProfile(prev => ({ 
      ...prev, 
      selectedField: fieldId,
      selectedSkills: [] // Reset skills when field changes
    }));
  };

  const handleSkillSelect = (skillId: string) => {
    setUserProfile(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skillId)
        ? prev.selectedSkills.filter(id => id !== skillId)
        : [...prev.selectedSkills, skillId]
    }));
  };

  const handleExperienceSelect = (level: string) => {
    setUserProfile(prev => ({ ...prev, experienceLevel: level }));
  };

  const handleInterestSelect = (interest: string) => {
    setUserProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubjectSelect = (subject: string) => {
    setUserProfile(prev => ({
      ...prev,
      preferredSubjects: prev.preferredSubjects?.includes(subject)
        ? prev.preferredSubjects.filter(s => s !== subject)
        : [...(prev.preferredSubjects || []), subject]
    }));
  };

  const formatGuidanceResponse = (text: string) => {
    try {
      // Try to parse if it's JSON
      const data = JSON.parse(text);
      return data;
    } catch {
      // If not JSON, try to format the text-based response
      const sections = text.split('\n\n');
      const formattedSections = sections.map(section => {
        if (section.includes('₹') || section.toLowerCase().includes('salary')) {
          // Format salary information into a table
          const rows = section.split('\n').filter(row => row.trim());
          return {
            type: 'salary',
            title: rows[0],
            data: rows.slice(1).map(row => {
              const [level, range] = row.split(':').map(s => s.trim());
              return { level, range };
            })
          };
        } else if (section.includes('1.') || section.includes('•')) {
          // Format lists into structured data
          const rows = section.split('\n').filter(row => row.trim());
          const title = rows[0].replace(/\d+\.\s*/, '').trim();
          const items = rows.slice(1).map(row => 
            row.replace(/[•-]\s*/, '').trim()
          );
          return {
            type: 'list',
            title,
            items
          };
        }
        return {
          type: 'text',
          content: section
        };
      });
      return formattedSections;
    }
  };

  const renderFormattedGuidance = () => {
    if (!guidance) return null;

    const formattedGuidance = formatGuidanceResponse(guidance);

    if (Array.isArray(formattedGuidance)) {
      return (
        <div className="space-y-8">
          {formattedGuidance.map((section, index) => {
            if (section.type === 'salary') {
              return (
                <div key={index} className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Level
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Salary Range
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {section.data.map((row, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {row.level}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {row.range}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            } else if (section.type === 'list') {
              return (
                <div key={index} className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="text-gray-700">{item}</li>
                    ))}
                  </ul>
                </div>
              );
            }
            return (
              <p key={index} className="text-gray-700">
                {section.content}
              </p>
            );
          })}
        </div>
      );
    }

    // Fallback to pre-formatted text if parsing fails
    return <pre className="whitespace-pre-wrap font-sans">{guidance}</pre>;
  };

  const generateStudentGuidance = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/counsel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profile: userProfile }),
      });
      
      const data = await response.json();
      if (data.guidance) {
        setGuidance(data.guidance);
      } else {
        setGuidance('Failed to generate guidance. Please try again.');
      }
    } catch (error) {
      console.error('Error getting guidance:', error);
      setGuidance('Failed to generate guidance. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const generateProfessionalGuidance = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/counsel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profile: userProfile }),
      });
      
      const data = await response.json();
      if (data.guidance) {
        setGuidance(data.guidance);
      } else {
        setGuidance('Failed to generate guidance. Please try again.');
      }
    } catch (error) {
      console.error('Error getting guidance:', error);
      setGuidance('Failed to generate guidance. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const generateGuidance = async () => {
    if (isStudent) {
      await generateStudentGuidance();
    } else {
      await generateProfessionalGuidance();
    }
    setStep(isStudent ? 4 : 5);
  };

  const renderAcademicPerformance = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Your Academic Performance</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {academicPerformanceLevels.map(level => (
          <button
            key={level}
            onClick={() => {
              setUserProfile(prev => ({ ...prev, academicPerformance: level }));
              setStep(2);
            }}
            className="p-4 rounded-lg border border-gray-200 hover:border-blue-300"
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );

  const renderSubjects = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Select Your Favorite Subjects</h2>
      <p className="text-gray-600">Choose the subjects you enjoy and perform well in</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {subjects.map(subject => (
          <button
            key={subject}
            onClick={() => handleSubjectSelect(subject)}
            className={`p-3 rounded-lg border ${
              userProfile.preferredSubjects?.includes(subject)
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>
    </div>
  );

  const renderSkills = () => {
    const fieldSkills = skills.filter(skill => skill.category === userProfile.selectedField);
    
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Select Your Skills</h2>
        <p className="text-gray-600">Choose the skills you currently possess in {fields.find(f => f.id === userProfile.selectedField)?.name}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {fieldSkills.map(skill => (
            <button
              key={skill.id}
              onClick={() => handleSkillSelect(skill.id)}
              className={`p-3 rounded-lg border ${
                userProfile.selectedSkills.includes(skill.id)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {skill.name}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderStep = () => {
    if (isStudent) {
      switch (step) {
        case 1:
          return renderAcademicPerformance();
        case 2:
          return renderSubjects();
        case 3:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Select Your Interests</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interests.map(interest => (
                  <button
                    key={interest}
                    onClick={() => handleInterestSelect(interest)}
                    className={`p-3 rounded-lg border ${
                      userProfile.interests.includes(interest)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          );
        case 4:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Your Stream Recommendation</h2>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                ) : (
                  renderFormattedGuidance()
                )}
              </div>
            </div>
          );
      }
    } else {
      switch (step) {
        case 1:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Select Your Field</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fields.map(field => (
                  <button
                    key={field.id}
                    onClick={() => handleFieldSelect(field.id)}
                    className={`p-4 rounded-lg border ${
                      userProfile.selectedField === field.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <h3 className="font-medium">{field.name}</h3>
                    <p className="text-sm text-gray-600">{field.description}</p>
                  </button>
                ))}
              </div>
            </div>
          );
        case 2:
          return renderSkills();
        case 3:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Experience Level</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experienceLevels.map(level => (
                  <button
                    key={level}
                    onClick={() => handleExperienceSelect(level)}
                    className={`p-4 rounded-lg border ${
                      userProfile.experienceLevel === level
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          );
        case 4:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Select Your Interests</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interests.map(interest => (
                  <button
                    key={interest}
                    onClick={() => handleInterestSelect(interest)}
                    className={`p-3 rounded-lg border ${
                      userProfile.interests.includes(interest)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          );
        case 5:
          return (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Your Career Guidance</h2>
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                ) : (
                  renderFormattedGuidance()
                )}
              </div>
            </div>
          );
      }
    }
  };

  const canProceed = () => {
    if (isStudent) {
      switch (step) {
        case 1:
          return userProfile.academicPerformance !== '';
        case 2:
          return userProfile.preferredSubjects?.length! > 0;
        case 3:
          return userProfile.interests.length > 0;
        default:
          return false;
      }
    } else {
      switch (step) {
        case 1:
          return userProfile.selectedField !== '';
        case 2:
          return userProfile.selectedSkills.length > 0;
        case 3:
          return userProfile.experienceLevel !== '';
        case 4:
          return userProfile.interests.length > 0;
        default:
          return false;
      }
    }
  };

  const ProgressIcon = ({ icon: Icon, label, isActive, isCompleted }: { 
    icon: React.ElementType, 
    label: string,
    isActive: boolean,
    isCompleted: boolean 
  }) => (
    <div className="flex flex-col items-center">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          isCompleted
            ? 'bg-green-500'
            : isActive
            ? 'bg-blue-500'
            : 'bg-gray-200'
        }`}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-sm mt-2">{label}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          {onBack && (
            <button
              onClick={onBack}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
          )}
          <h1 className="text-3xl font-bold text-gray-900">Career Guidance System</h1>
          <p className="text-gray-600 mt-2">
            {isStudent
              ? "Let's help you choose the right stream after 10th"
              : "Let's find your ideal career path"}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          {step > 1 && (
            <div className="flex items-center justify-between mb-8">
              {(isStudent ? [
                { icon: BookOpen, label: 'Performance' },
                { icon: GraduationCap, label: 'Subjects' },
                { icon: Target, label: 'Interests' },
                { icon: Award, label: 'Results' }
              ] : [
                { icon: Briefcase, label: 'Field' },
                { icon: Award, label: 'Skills' },
                { icon: GraduationCap, label: 'Experience' },
                { icon: Target, label: 'Interests' }
              ]).map((item, index) => (
                <ProgressIcon
                  key={index}
                  icon={item.icon}
                  label={item.label}
                  isCompleted={step > index + 1}
                  isActive={step === index + 1}
                />
              ))}
            </div>
          )}

          {renderStep()}

          {step < (isStudent ? 4 : 5) && (
            <div className="mt-8 flex justify-end">
              <button
                onClick={() => {
                  if ((isStudent && step === 3) || (!isStudent && step === 4)) {
                    generateGuidance();
                  } else {
                    setStep(step + 1);
                  }
                }}
                disabled={!canProceed()}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
              >
                {(isStudent && step === 3) || (!isStudent && step === 4)
                  ? 'Generate Guidance'
                  : 'Next'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuidanceSystem;