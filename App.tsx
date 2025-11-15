import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { DocumentCard } from './components/DocumentCard';
import { DocumentHistory } from './components/DocumentHistory';
import { DocumentDetailModal } from './components/DocumentDetailModal';
import { Spinner } from './components/Spinner';
import { analyzeDocument } from './services/geminiService';
import type { Document, AppState } from './types';
import { AlertTriangle, Info } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    documents: [],
    isLoading: false,
    error: null,
    selectedDocument: null,
  });

  const handleFileUpload = useCallback(async (file: File) => {
    setState(prevState => ({ ...prevState, isLoading: true, error: null }));
    try {
      const analysisResult = await analyzeDocument(file);

      const newDocument: Document = {
        id: `doc_${Date.now()}`,
        fileName: file.name,
        uploadDate: new Date().toISOString(),
        ...analysisResult,
      };

      setState(prevState => ({
        ...prevState,
        documents: [newDocument, ...prevState.documents],
        isLoading: false,
        selectedDocument: newDocument,
      }));
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro desconhecido durante a análise.';
      setState(prevState => ({ ...prevState, isLoading: false, error: errorMessage }));
    }
  }, []);

  const handleSelectDocument = (doc: Document) => {
    setState(prevState => ({ ...prevState, selectedDocument: doc }));
  };

  const handleCloseModal = () => {
    setState(prevState => ({ ...prevState, selectedDocument: null }));
  };
  
  const handleClearError = () => {
    setState(prevState => ({ ...prevState, error: null }));
  };
  
  const recentDocuments = useMemo(() => state.documents.slice(0, 3), [state.documents]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-brand-secondary">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-2">Enviar e Analisar um Documento</h2>
          <p className="text-gray-600 mb-6">
            Arraste e solte um documento (imagem ou PDF) abaixo. Nossa IA irá extrair o texto, classificá-lo, resumir o conteúdo e identificar informações e prazos importantes.
          </p>
          <FileUpload onFileUpload={handleFileUpload} disabled={state.isLoading} />
        </div>

        {state.isLoading && (
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl shadow-lg border border-gray-200">
            <Spinner />
            <p className="mt-4 text-lg font-semibold text-brand-primary animate-pulse">
              Analisando documento... isso pode levar um momento.
            </p>
            <p className="text-gray-500 mt-1">Nossa IA está trabalhando!</p>
          </div>
        )}
        
        {state.error && (
            <div className="relative bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md" role="alert">
                <div className="flex">
                    <div className="py-1"><AlertTriangle className="h-6 w-6 text-red-500 mr-4"/></div>
                    <div>
                        <p className="font-bold">Falha na Análise</p>
                        <p className="text-sm">{state.error}</p>
                    </div>
                </div>
                 <button onClick={handleClearError} className="absolute top-2 right-2 text-red-500 hover:text-red-800">&times;</button>
            </div>
        )}

        {!state.isLoading && state.documents.length === 0 && !state.error && (
           <div className="text-center p-12 bg-white rounded-xl shadow-lg border border-gray-200">
            <Info className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-xl font-medium text-gray-900">Seus documentos aparecerão aqui</h3>
            <p className="mt-2 text-sm text-gray-500">
              Comece enviando seu primeiro documento.
            </p>
          </div>
        )}

        {!state.isLoading && state.documents.length > 0 && (
          <div className="space-y-12">
             <div>
                <h2 className="text-2xl font-bold mb-4 text-brand-secondary">Documentos Recentes</h2>
                {recentDocuments.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {recentDocuments.map((doc) => (
                          <DocumentCard key={doc.id} document={doc} onSelect={() => handleSelectDocument(doc)} />
                      ))}
                  </div>
                ) : (
                   <p className="text-gray-500">Nenhum documento recente.</p>
                )}
            </div>
            
            <DocumentHistory documents={state.documents} onSelectDocument={handleSelectDocument} />

          </div>
        )}
      </main>

      {state.selectedDocument && (
        <DocumentDetailModal document={state.selectedDocument} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
