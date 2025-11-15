import React, { useState, useMemo } from 'react';
import type { Document } from '../types';
import { DocumentType } from '../types';
import { DOCUMENT_TYPE_METADATA } from '../constants';
import { Filter, XCircle } from 'lucide-react';

interface DocumentHistoryProps {
  documents: Document[];
  onSelectDocument: (doc: Document) => void;
}

export const DocumentHistory: React.FC<DocumentHistoryProps> = ({ documents, onSelectDocument }) => {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('');

  const filteredDocuments = useMemo(() => {
    return documents.filter(doc => {
      const typeMatch = typeFilter === 'all' || doc.classification === typeFilter;
      const dateMatch = !dateFilter || new Date(doc.uploadDate).toISOString().startsWith(dateFilter);
      return typeMatch && dateMatch;
    });
  }, [documents, typeFilter, dateFilter]);

  const handleClearFilters = () => {
    setTypeFilter('all');
    setDateFilter('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-brand-secondary">Histórico de Documentos</h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg border">
        <div className="flex-1">
          <label htmlFor="type-filter" className="block text-sm font-medium text-gray-700 mb-1">Filtrar por tipo</label>
          <select
            id="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          >
            <option value="all">Todos os Tipos</option>
            {Object.values(DocumentType).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label htmlFor="date-filter" className="block text-sm font-medium text-gray-700 mb-1">Filtrar por data</label>
          <input
            type="date"
            id="date-filter"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary"
          />
        </div>
        <div className="flex items-end">
            <button
                onClick={handleClearFilters}
                className="w-full md:w-auto flex items-center justify-center gap-2 p-2 px-4 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                title="Limpar filtros"
            >
                <XCircle size={18} />
                <span className="hidden md:inline">Limpar</span>
            </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome do Arquivo</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data de Upload</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredDocuments.length > 0 ? (
              filteredDocuments.map(doc => {
                const metadata = DOCUMENT_TYPE_METADATA[doc.classification] || DOCUMENT_TYPE_METADATA.Outro;
                const Icon = metadata.icon;
                return (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`p-1.5 rounded-full ${metadata.bgColor}`}>
                          <Icon className={`h-5 w-5 ${metadata.color}`} />
                        </div>
                        <div className="ml-3 text-sm font-medium text-gray-900">{doc.classification}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 truncate max-w-xs" title={doc.fileName}>{doc.fileName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(doc.uploadDate).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button onClick={() => onSelectDocument(doc)} className="text-brand-primary hover:text-brand-accent">
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-sm text-gray-500">
                  Nenhum documento corresponde aos filtros atuais.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
