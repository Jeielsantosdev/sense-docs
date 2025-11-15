import React, { useState } from 'react';
// FIX: Import DocumentType enum to use as a fallback value.
import { DocumentType, type Document } from '../types';
import { DOCUMENT_TYPE_METADATA } from '../constants';
import { AlertCard } from './AlertCard';
import { X, ClipboardCheck, FileText, Info } from 'lucide-react';

interface DocumentDetailModalProps {
  document: Document;
  onClose: () => void;
}

type Tab = 'summary' | 'data' | 'fulltext';

export const DocumentDetailModal: React.FC<DocumentDetailModalProps> = ({ document, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('summary');
  // FIX: Use DocumentType.OUTRO as a fallback instead of the non-existent 'Other'.
  const metadata = DOCUMENT_TYPE_METADATA[document.classification] || DOCUMENT_TYPE_METADATA[DocumentType.OUTRO];
  const Icon = metadata.icon;

  const TabButton: React.FC<{tab: Tab, label: string, icon: React.ElementType}> = ({ tab, label, icon: Icon}) => {
    const isActive = activeTab === tab;
    return (
      <button
        onClick={() => setActiveTab(tab)}
        className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
          isActive
            ? 'bg-brand-primary text-white'
            : 'text-gray-600 hover:bg-gray-200'
        }`}
      >
        <Icon size={16}/>
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-4">
             <div className={`p-2 rounded-full ${metadata.bgColor}`}>
                <Icon className={`h-8 w-8 ${metadata.color}`} />
             </div>
             <div>
                <h2 className="text-xl font-bold text-brand-secondary truncate" title={document.fileName}>{document.fileName}</h2>
                <p className={`text-sm font-semibold ${metadata.color}`}>{document.classification}</p>
             </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition-colors">
            <X size={24} />
          </button>
        </header>

        <main className="flex-grow p-6 overflow-y-auto">
          {document.alerts.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-red-800">Alertas</h3>
              <div className="space-y-3">
                {document.alerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            </div>
          )}
          
          <div className="border-b border-gray-200 mb-4">
              <nav className="flex space-x-2" aria-label="Tabs">
                  <TabButton tab="summary" label="Resumo e Ações" icon={Info}/>
                  <TabButton tab="data" label="Dados Extraídos" icon={ClipboardCheck}/>
                  <TabButton tab="fulltext" label="Texto Completo" icon={FileText}/>
              </nav>
          </div>

          <div className="prose max-w-none">
            {activeTab === 'summary' && (
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p>{document.summary}</p>
                </div>
            )}
            {activeTab === 'data' && (
              <div>
                {document.extractedData.length > 0 ? (
                  <ul className="divide-y divide-gray-200">
                    {document.extractedData.map((data, index) => (
                      <li key={index} className="py-3 flex justify-between items-center">
                        <span className="font-semibold text-gray-700">{data.label}</span>
                        <span className="text-gray-800 bg-gray-100 px-2 py-1 rounded">{data.value}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-gray-500">Nenhum dado chave foi extraído deste documento.</p>}
              </div>
            )}
            {activeTab === 'fulltext' && (
              <div className="bg-gray-100 p-4 rounded-lg max-h-96 overflow-y-auto whitespace-pre-wrap text-sm font-mono text-gray-700">
                {document.extractedText || 'Não foi possível extrair texto deste documento.'}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
