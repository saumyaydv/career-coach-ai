import React from 'react';
import { FileText, Download, Presentation, FileJson } from 'lucide-react';
import type { ExportFormat } from '../../types';

const exportFormats: ExportFormat[] = [
  {
    id: 'pdf',
    name: 'PDF Document',
    description: 'Export your career plan as a professional PDF document',
    format: 'pdf',
    icon: 'FileText'
  },
  {
    id: 'docx',
    name: 'Word Document',
    description: 'Create a detailed Word document with your career roadmap',
    format: 'docx',
    icon: 'FileText'
  },
  {
    id: 'pptx',
    name: 'PowerPoint',
    description: 'Generate a presentation of your career journey',
    format: 'pptx',
    icon: 'Presentation'
  }
];

const ExportTools: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="w-6 h-6" />;
      case 'Presentation':
        return <Presentation className="w-6 h-6" />;
      default:
        return <FileJson className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Export Your Career Plan</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exportFormats.map((format) => (
          <div
            key={format.id}
            className="bg-white p-6 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  {getIcon(format.icon)}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{format.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{format.description}</p>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export as {format.format.toUpperCase()}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-600">
          Tip: You can customize the content and sections included in your exports from the settings panel.
        </p>
      </div>
    </div>
  );
};

export default ExportTools;