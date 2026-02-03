import React, { useState } from 'react';
import { MessageSquare, Heart, Share2, Filter } from 'lucide-react';
import type { CommunityPost } from '../../types';

const mockPosts: CommunityPost[] = [
  {
    id: '1',
    title: 'Career Switch: From Marketing to UX Design',
    content: 'I recently made the transition from marketing to UX design. Here's my journey and key learnings...',
    author: 'Sarah Chen',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 8,
    tags: ['career-change', 'ux-design', 'success-story']
  },
  {
    id: '2',
    title: 'Tips for Remote Job Interviews',
    content: 'After conducting over 50 remote interviews, here are my top tips for success...',
    author: 'Michael Rodriguez',
    timestamp: '5 hours ago',
    likes: 42,
    comments: 15,
    tags: ['interviews', 'remote-work', 'tips']
  },
  {
    id: '3',
    title: 'Learning to Code at 40: My Experience',
    content: 'It's never too late to start a new career. Here's my coding journey...',
    author: 'James Wilson',
    timestamp: '1 day ago',
    likes: 156,
    comments: 23,
    tags: ['coding', 'career-change', 'learning']
  }
];

const Community: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('');

  const allTags = Array.from(
    new Set(mockPosts.flatMap(post => post.tags))
  );

  const filteredPosts = selectedTag
    ? mockPosts.filter(post => post.tags.includes(selectedTag))
    : mockPosts;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Community</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Create Post
        </button>
      </div>

      <div className="flex items-center space-x-4 overflow-x-auto pb-2">
        <div className="flex items-center bg-gray-100 rounded-lg p-2">
          <Filter className="w-4 h-4 text-gray-500 mr-2" />
          <span className="text-sm text-gray-600">Filter by:</span>
        </div>
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
              tag === selectedTag
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1">
                  {post.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500">
                  <span>{post.author}</span>
                  <span className="mx-2">•</span>
                  <span>{post.timestamp}</span>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Share2 className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <p className="text-gray-600 mb-4">{post.content}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center space-x-4 text-gray-500">
              <button className="flex items-center space-x-1 hover:text-blue-600">
                <Heart className="w-4 h-4" />
                <span>{post.likes}</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-blue-600">
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;