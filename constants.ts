
import { DocumentType } from './types';
import { FileText, Receipt, Shield, Stethoscope, Banknote, Award, File, FileQuestion } from 'lucide-react';
import React from 'react';

export const DOCUMENT_TYPE_METADATA: Record<DocumentType, { icon: React.ElementType; color: string; bgColor: string }> = {
    [DocumentType.CONTRATO]: { icon: FileText, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    [DocumentType.NOTA_FISCAL]: { icon: Receipt, color: 'text-green-600', bgColor: 'bg-green-100' },
    [DocumentType.BOLETO]: { icon: Banknote, color: 'text-red-600', bgColor: 'bg-red-100' },
    [DocumentType.GARANTIA]: { icon: Shield, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    [DocumentType.RECEITA]: { icon: Stethoscope, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
    [DocumentType.CERTIDAO]: { icon: Award, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    [DocumentType.DOCUMENTO_GERAL]: { icon: File, color: 'text-gray-600', bgColor: 'bg-gray-100' },
    [DocumentType.OUTRO]: { icon: FileQuestion, color: 'text-gray-500', bgColor: 'bg-gray-100' },
};
