import React from 'react';
// FIX: Import DocumentType enum to use as a fallback value.
import { DocumentType, type Document } from '../types';
import { DOCUMENT_TYPE_METADATA } from '../constants';
import { AlertCircle, Calendar, FileText } from 'lucide-react';

interface DocumentCardProps {
  document: Document;
  onSelect: () => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onSelect }) => {
  // FIX: Use DocumentType.OUTRO as a fallback instead of the non-existent 'Other'.
  const metadata = DOCUMENT_TYPE_METADATA[document.classification] || DOCUMENT_TYPE_METADATA[DocumentType.OUTRO];
  const Icon = metadata.icon;

  return (
    <div
      onClick={onSelect}
      className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-xl hover:border-brand-primary transition-all duration-300 cursor-pointer flex flex-col"
    >
      <div className="p-5 flex-grow">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-full ${metadata.bgColor}`}>
            <Icon className={`h-6 w-6 ${metadata.color}`} />
          </div>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${metadata.bgColor} ${metadata.color}`}>
            {document.classification}
          </span>
        </div>
        <h3 className="text-lg font-bold text-brand-secondary truncate mb-2" title={document.fileName}>
          {document.fileName}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3">
          {document.summary}
        </p>
      </div>
      <div className="border-t border-gray-200 bg-gray-50 px-5 py-3 rounded-b-lg">
        <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-2">
                 <Calendar size={16} />
                 <span>{new Date(document.uploadDate).toLocaleDateString('pt-BR')}</span>
            </div>
            {document.alerts.length > 0 && (
                 <div className="flex items-center space-x-1 text-red-500 font-medium">
                    <AlertCircle size={16} />
                    <span>{document.alerts.length} Alerta{document.alerts.length > 1 ? 's' : ''}</span>
                 </div>
            )}
             {document.extractedData.length > 0 && (
                 <div className="flex items-center space-x-1 text-blue-500">
                    <FileText size={16} />
                    <span>{document.extractedData.length} dado{document.extractedData.length > 1 ? 's' : ''}</span>
                 </div>
            )}
        </div>
      </div>
    </div>
  );
};
