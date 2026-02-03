import React from 'react';
import { Play, FileText, Users, BookOpen } from 'lucide-react';
import type { CareerResource } from '../../types';

const mockResources: CareerResource[] = [
  {
    id: '1',
    title: 'Day in the Life: Software Engineer at Google',
    type: 'video',
    url: '#',
    duration: '15:30',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'How to Ace Your Technical Interview',
    type: 'article',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Interview with a Senior Product Manager',
    type: 'interview',
    url: '#',
    duration: '25:00',
    thumbnail: 'https://images.unsplash.com/photo-1565728744382-61accd4aa148?auto=format&fit=crop&w=800&q=80'
  }
];

const CareerResources: React.FC = () => {
  const getIcon = (type: CareerResource['type']) => {
    switch (type) {
      case 'video':
        return <Play className="w-5 h-5" />;
      case 'article':
        return <FileText className="w-5 h-5" />;
      case 'interview':
        return <Users className="w-5 h-5" />;
      case 'case-study':
        return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Career Resources</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockResources.map((resource) => (
          <div
            key={resource.id}
            className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
          >
            <div className="relative h-48">
              <img
                src={resource.thumbnail}
                alt={resource.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  {getIcon(resource.type)}
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span className="capitalize">{resource.type}</span>
                {resource.duration && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{resource.duration}</span>
                  </>
                )}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <a
                href={resource.url}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm inline-flex items-center"
              >
                Learn More
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerResources;