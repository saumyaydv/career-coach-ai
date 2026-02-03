import React, { useState } from 'react';
import { Calendar, Bookmark, Share2, TrendingUp, Building, DollarSign, Users, Briefcase, Search, MapPin, Filter, BarChart as ChartBar, Globe, Clock, Award, BookOpen } from 'lucide-react';

interface JobInsight {
  id: string;
  role: string;
  growth: string;
  avgSalary: string;
  demand: 'High' | 'Very High' | 'Moderate' | 'Low';
  topSkills: string[];
  companies: string[];
  location: string;
  industry: string;
  experience: string;
  workType: 'Remote' | 'Hybrid' | 'On-site';
  educationLevel: string;
  certifications: string[];
  marketTrends: string[];
}

const jobMarketInsights: JobInsight[] = [
  {
    id: '1',
    role: 'Software Engineer',
    growth: '+25%',
    avgSalary: '₹12-18 LPA',
    demand: 'High',
    topSkills: ['React', 'Node.js', 'Cloud Computing', 'System Design', 'DevOps'],
    companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Swiggy'],
    location: 'Bangalore',
    industry: 'Technology',
    experience: '2-5 years',
    workType: 'Hybrid',
    educationLevel: "Bachelor's in Computer Science or related field",
    certifications: ['AWS Certified Developer', 'Microsoft Azure Developer', 'Google Cloud Professional'],
    marketTrends: [
      'Increasing demand for full-stack developers',
      'Growing emphasis on cloud-native development',
      'Rising importance of DevOps practices'
    ]
  },
  {
    id: '2',
    role: 'Data Scientist',
    growth: '+30%',
    avgSalary: '₹14-20 LPA',
    demand: 'Very High',
    topSkills: ['Python', 'Machine Learning', 'SQL', 'Deep Learning', 'Natural Language Processing'],
    companies: ['IBM', 'Meta', 'Adobe', 'Intel', 'NVIDIA'],
    location: 'Mumbai',
    industry: 'Technology',
    experience: '3-6 years',
    workType: 'Remote',
    educationLevel: "Master's in Data Science, Statistics, or related field",
    certifications: ['TensorFlow Developer Certificate', 'IBM Data Science Professional', 'Azure Data Scientist'],
    marketTrends: [
      'Growing adoption of AI in enterprises',
      'Increased focus on ethical AI and ML',
      'Rising demand for NLP specialists'
    ]
  },
  {
    id: '3',
    role: 'UX Designer',
    growth: '+20%',
    avgSalary: '₹8-15 LPA',
    demand: 'Moderate',
    topSkills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Information Architecture'],
    companies: ['Apple', 'Uber', 'Airbnb', 'Razorpay', 'PhonePe'],
    location: 'Delhi',
    industry: 'Design',
    experience: '2-4 years',
    workType: 'Hybrid',
    educationLevel: "Bachelor's in Design, HCI, or related field",
    certifications: ['Google UX Design Certificate', 'Interaction Design Foundation', 'Certified Usability Analyst'],
    marketTrends: [
      'Growing focus on accessibility and inclusive design',
      'Increased demand for mobile-first design',
      'Rising importance of design systems'
    ]
  },
  {
    id: '4',
    role: 'Product Manager',
    growth: '+22%',
    avgSalary: '₹16-25 LPA',
    demand: 'High',
    topSkills: ['Product Strategy', 'Data Analysis', 'Agile', 'User Research', 'Stakeholder Management'],
    companies: ['Atlassian', 'Salesforce', 'Zomato', 'Ola', 'Paytm'],
    location: 'Bangalore',
    industry: 'Technology',
    experience: '4-8 years',
    workType: 'Hybrid',
    educationLevel: "Bachelor's degree with MBA preferred",
    certifications: ['Product Management Certification (PMC)', 'Scrum Product Owner', 'AIPMM Certified Product Manager'],
    marketTrends: [
      'Growing emphasis on data-driven decision making',
      'Increased focus on AI/ML product management',
      'Rising importance of product-led growth'
    ]
  }
];

const PersonalizedContent: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedWorkType, setSelectedWorkType] = useState<string>('');
  const [selectedExperience, setSelectedExperience] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const locations = Array.from(new Set(jobMarketInsights.map(job => job.location)));
  const industries = Array.from(new Set(jobMarketInsights.map(job => job.industry)));
  const workTypes = Array.from(new Set(jobMarketInsights.map(job => job.workType)));
  const experienceLevels = ['0-2 years', '2-5 years', '5-8 years', '8+ years'];

  const getDemandColor = (demand: JobInsight['demand']) => {
    switch (demand) {
      case 'Very High':
        return 'bg-green-100 text-green-800';
      case 'High':
        return 'bg-blue-100 text-blue-800';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Low':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredJobs = jobMarketInsights.filter(job => {
    const matchesLocation = !selectedLocation || job.location === selectedLocation;
    const matchesIndustry = !selectedIndustry || job.industry === selectedIndustry;
    const matchesWorkType = !selectedWorkType || job.workType === selectedWorkType;
    const matchesExperience = !selectedExperience || job.experience.includes(selectedExperience.split(' ')[0]);
    const matchesSearch = !searchQuery || 
      job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.companies.some(company => company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      job.topSkills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesLocation && matchesIndustry && matchesWorkType && matchesExperience && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Job Market Insights</h2>
          <p className="text-gray-600">Real-time analysis of job market trends and opportunities</p>
        </div>
        <div className="flex space-x-2">
          <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative col-span-2">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search roles, skills, or companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="">All Industries</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={selectedExperience}
              onChange={(e) => setSelectedExperience(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="">All Experience Levels</option>
              {experienceLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Job Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{job.role}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-gray-600 text-sm">{job.experience}</span>
                  <span className="text-gray-300">•</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getDemandColor(job.demand)}`}>
                    {job.demand} Demand
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-green-600 font-semibold">{job.growth} YoY</span>
                <span className="text-gray-600 text-sm">{job.avgSalary}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{job.location}</span>
                  <span className="mx-2">•</span>
                  <Globe className="w-4 h-4 mr-2" />
                  <span>{job.workType}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <Award className="w-4 h-4 mr-2" />
                  <span>{job.educationLevel}</span>
                </div>
              </div>
              
              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <Briefcase className="w-4 h-4 mr-2" />
                  <span>Required Skills:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.topSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <Building className="w-4 h-4 mr-2" />
                  <span>Top Companies:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.companies.map((company, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <BookOpen className="w-4 h-4 mr-2" />
                  <span>Recommended Certifications:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-sm"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center text-gray-600 mb-2">
                  <ChartBar className="w-4 h-4 mr-2" />
                  <span>Market Trends:</span>
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {job.marketTrends.map((trend, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      {trend}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                View Detailed Insights
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No jobs found matching your criteria. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
};

export default PersonalizedContent;