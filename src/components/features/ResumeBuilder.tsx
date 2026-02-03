import React, { useState } from 'react';
import { FileText, Download, Edit2, Plus, Award, Briefcase, GraduationCap, Star, CheckCircle, Mail, Phone, Globe, MapPin, User } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'work' | 'education' | 'project' | 'award';
}

interface ResumeSection {
  id: string;
  title: string;
  content: string;
}

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  summary: string;
  jobTitle: string;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  grade?: string;
  achievements?: string;
}

const ResumeBuilder: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [sections, setSections] = useState<ResumeSection[]>([]);
  const [showAchievementForm, setShowAchievementForm] = useState(false);
  const [activeSection, setActiveSection] = useState<'personal' | 'education' | 'achievements'>('personal');
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
    jobTitle: ''
  });
  const [education, setEducation] = useState<Education[]>([]);
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [newEducation, setNewEducation] = useState<Partial<Education>>({});
  const [newAchievement, setNewAchievement] = useState<Partial<Achievement>>({
    type: 'work'
  });

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean and contemporary design perfect for tech and corporate roles',
      preview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'creative',
      name: 'Creative Portfolio',
      description: 'Stand out with a unique layout ideal for creative professionals',
      preview: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'executive',
      name: 'Executive Suite',
      description: 'Sophisticated design for senior professionals and executives',
      preview: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const handleAddEducation = () => {
    if (newEducation.institution && newEducation.degree) {
      setEducation(prev => [...prev, {
        ...newEducation,
        id: Date.now().toString()
      } as Education]);
      setNewEducation({});
      setShowEducationForm(false);
    }
  };

  const handleAddAchievement = () => {
    if (newAchievement.title && newAchievement.description) {
      setAchievements(prev => [...prev, {
        ...newAchievement,
        id: Date.now().toString(),
        type: newAchievement.type || 'work',
        date: newAchievement.date || new Date().toISOString().split('T')[0]
      } as Achievement]);
      setNewAchievement({ type: 'work' });
      setShowAchievementForm(false);
    }
  };

  const getAchievementIcon = (type: Achievement['type']) => {
    switch (type) {
      case 'work':
        return <Briefcase className="w-5 h-5" />;
      case 'education':
        return <GraduationCap className="w-5 h-5" />;
      case 'project':
        return <Star className="w-5 h-5" />;
      case 'award':
        return <Award className="w-5 h-5" />;
    }
  };

  const renderPersonalInfoForm = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <input
            type="text"
            value={personalInfo.firstName}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, firstName: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="John"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <input
            type="text"
            value={personalInfo.lastName}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, lastName: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Mail className="w-4 h-4 inline mr-1" />
            Email
          </label>
          <input
            type="email"
            value={personalInfo.email}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, email: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Phone className="w-4 h-4 inline mr-1" />
            Phone
          </label>
          <input
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, phone: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <MapPin className="w-4 h-4 inline mr-1" />
            Location
          </label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, location: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="City, Country"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Globe className="w-4 h-4 inline mr-1" />
            Website (Optional)
          </label>
          <input
            type="url"
            value={personalInfo.website}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, website: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="https://yourwebsite.com"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <User className="w-4 h-4 inline mr-1" />
            Professional Title
          </label>
          <input
            type="text"
            value={personalInfo.jobTitle}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, jobTitle: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="Senior Software Engineer"
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Professional Summary</label>
          <textarea
            value={personalInfo.summary}
            onChange={(e) => setPersonalInfo(prev => ({ ...prev, summary: e.target.value }))}
            className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
            rows={4}
            placeholder="Write a brief professional summary..."
          />
        </div>
      </div>
    </div>
  );

  const renderEducationSection = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Education</h3>
        <button
          onClick={() => setShowEducationForm(true)}
          className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </button>
      </div>

      {showEducationForm && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
              <input
                type="text"
                value={newEducation.institution || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, institution: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="University name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
              <input
                type="text"
                value={newEducation.degree || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, degree: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Bachelor's, Master's, etc."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
              <input
                type="text"
                value={newEducation.field || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, field: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Computer Science"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grade/GPA (Optional)</label>
              <input
                type="text"
                value={newEducation.grade || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, grade: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="3.8/4.0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={newEducation.startDate || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                value={newEducation.endDate || ''}
                onChange={(e) => setNewEducation(prev => ({ ...prev, endDate: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Achievements/Activities</label>
            <textarea
              value={newEducation.achievements || ''}
              onChange={(e) => setNewEducation(prev => ({ ...prev, achievements: e.target.value }))}
              className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
              rows={3}
              placeholder="List notable achievements, activities, or coursework..."
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowEducationForm(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              onClick={handleAddEducation}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Education
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-gray-50 rounded-lg p-4 space-y-2"
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-gray-900">{edu.institution}</h4>
                <p className="text-sm text-gray-600">{edu.degree} in {edu.field}</p>
                {edu.grade && <p className="text-sm text-gray-500">Grade: {edu.grade}</p>}
              </div>
              <div className="text-sm text-gray-500">
                {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
              </div>
            </div>
            {edu.achievements && (
              <p className="text-sm text-gray-600">{edu.achievements}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Resume Builder</h2>
          <p className="text-gray-600">Create a professional resume with AI-powered suggestions</p>
        </div>
        {selectedTemplate && (
          <div className="flex space-x-4">
            <button className="inline-flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        )}
      </div>

      {/* Template Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`group cursor-pointer rounded-lg overflow-hidden ${
              selectedTemplate === template.id
                ? 'ring-2 ring-blue-500'
                : 'hover:shadow-lg'
            } transition-all duration-200`}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="relative h-48">
              <img
                src={template.preview}
                alt={template.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="px-4 py-2 bg-white rounded-lg text-gray-900 font-medium">
                  Use Template
                </button>
              </div>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-gray-900">{template.name}</h3>
              <p className="text-sm text-gray-500">{template.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Section Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'personal', label: 'Personal Info', icon: User },
            { id: 'education', label: 'Education', icon: GraduationCap },
            { id: 'achievements', label: 'Achievements', icon: Award }
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`py-4 px-1 relative ${
                activeSection === section.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <section.icon className="w-5 h-5" />
                <span>{section.label}</span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Active Section Content */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {activeSection === 'personal' && renderPersonalInfoForm()}
        {activeSection === 'education' && renderEducationSection()}
        {activeSection === 'achievements' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Achievements & Experience</h3>
              <button
                onClick={() => setShowAchievementForm(true)}
                className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Achievement
              </button>
            </div>

            {showAchievementForm && (
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={newAchievement.title || ''}
                      onChange={(e) => setNewAchievement(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Achievement title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select
                      value={newAchievement.type}
                      onChange={(e) => setNewAchievement(prev => ({ ...prev, type: e.target.value as Achievement['type'] }))}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="work">Work Experience</option>
                      <option value="education">Education</option>
                      <option value="project">Project</option>
                      <option value="award">Award</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={newAchievement.description || ''}
                    onChange={(e) => setNewAchievement(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                    placeholder="Describe your achievement..."
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowAchievementForm(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-900"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddAchievement}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Save Achievement
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    {getAchievementIcon(achievement.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                        <p className="text-sm text-gray-500">{achievement.description}</p>
                      </div>
                      <span className="text-sm text-gray-500">{achievement.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* AI Suggestions */}
      <div className="bg-blue-50 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Suggestions</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                Consider adding quantifiable results to your achievements
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                Your experience aligns well with current industry trends
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                Add more technical skills to stand out in your field
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;