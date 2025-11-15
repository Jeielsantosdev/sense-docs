export enum DocumentType {
  CONTRATO = "Contrato",
  NOTA_FISCAL = "Nota Fiscal",
  BOLETO = "Boleto",
  GARANTIA = "Garantia",
  RECEITA = "Receita / Atestado",
  CERTIDAO = "Certidão",
  DOCUMENTO_GERAL = "Documento Geral",
  OUTRO = "Outro",
}

export interface ExtractedData {
  label: string;
  value: string;
}

export interface Alert {
  id: string;
  description: string;
  dueDate: string; // YYYY-MM-DD format
}

export interface AnalysisResult {
  classification: DocumentType;
  summary: string;
  extractedData: ExtractedData[];
  alerts: Alert[];
  extractedText: string;
}

export interface Document extends AnalysisResult {
  id: string;
  fileName: string;
  uploadDate: string;
}

export interface AppState {
  documents: Document[];
  isLoading: boolean;
  error: string | null;
  selectedDocument: Document | null;
}
