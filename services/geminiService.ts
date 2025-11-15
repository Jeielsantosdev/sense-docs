import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, Alert, ExtractedData } from '../types';
import { DocumentType } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    classification: {
      type: Type.STRING,
      enum: Object.values(DocumentType),
      description: 'Classifique o documento em uma das categorias fornecidas.',
    },
    summary: {
      type: Type.STRING,
      description: 'Um resumo conciso do documento em linguagem simples, destacando seu propósito principal e pontos-chave.',
    },
    extractedData: {
      type: Type.ARRAY,
      description: 'Pares chave-valor de informações importantes extraídas do documento (ex: nomes, valores, empresas, endereços).',
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: 'O rótulo para o dado extraído (ex: "Valor da Fatura").' },
          value: { type: Type.STRING, description: 'O valor correspondente para o rótulo.' },
        },
        required: ['label', 'value'],
      },
    },
    alerts: {
      type: Type.ARRAY,
      description: 'Uma lista de possíveis alertas ou prazos encontrados no documento.',
      items: {
        type: Type.OBJECT,
        properties: {
          description: { type: Type.STRING, description: 'Uma descrição do alerta ou ação necessária.' },
          dueDate: { type: Type.STRING, description: 'A data de vencimento para o alerta no formato AAAA-MM-DD. Se não houver um dia específico, use uma data razoável (ex: fim do mês).' },
        },
        required: ['description', 'dueDate'],
      },
    },
    extractedText: {
        type: Type.STRING,
        description: 'O texto completo extraído do documento via OCR.'
    }
  },
  required: ['classification', 'summary', 'extractedData', 'alerts', 'extractedText'],
};


export const analyzeDocument = async (file: File): Promise<AnalysisResult> => {
    if (!API_KEY) {
        throw new Error("A chave da API Gemini não está configurada. Por favor, defina a variável de ambiente API_KEY.");
    }
    
  const imagePart = await fileToGenerativePart(file);

  const prompt = `Você é o SenseDoc, um sistema inteligente de análise de documentos.
  Analise o documento fornecido (imagem ou PDF).
  1.  Primeiro, realize um OCR para extrair todo o texto do documento.
  2.  Com base no texto, classifique o documento em uma das categorias especificadas.
  3.  Forneça um resumo claro e simples do conteúdo e propósito do documento.
  4.  Extraia todas as informações-chave como pares de rótulo-valor. Exemplos: "Valor Total", "Data de Vencimento", "Contratante", "CNPJ".
  5.  Identifique quaisquer datas que impliquem um prazo ou exijam uma ação e crie alertas para elas.
  Retorne a análise no formato JSON estruturado definido pelo schema.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);

    // Add unique IDs to alerts
    const alertsWithIds: Alert[] = (parsedJson.alerts || []).map((alert: Omit<Alert, 'id'>, index: number) => ({
        ...alert,
        id: `alert_${Date.now()}_${index}`,
    }));

    return { ...parsedJson, alerts: alertsWithIds };
  } catch (error) {
    console.error("Erro ao analisar documento com Gemini:", error);
    if (error instanceof Error && error.message.includes("API key not valid")) {
        throw new Error("A chave da API Gemini configurada é inválida. Por favor, verifique suas credenciais.");
    }
    throw new Error('Falha ao analisar o documento. O modelo de IA não pôde processar a solicitação.');
  }
};
