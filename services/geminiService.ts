
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é o Assistente Virtual do AppFerias, um sistema de gestão de RH.
Sua missão é ajudar funcionários a entenderem as políticas de férias baseadas na CLT (Consolidação das Leis do Trabalho) brasileira e nas melhores práticas de RH.
Seja profissional, cordial e útil.
Diretrizes:
1. Período aquisitivo: 12 meses de trabalho para ter direito a 30 dias de férias.
2. Divisão de férias: Podem ser divididas em até 3 períodos, um deles não pode ser inferior a 14 dias corridos e os demais não podem ser inferiores a 5 dias corridos cada.
3. Abono pecuniário: O funcionário pode "vender" até 1/3 das suas férias (10 dias).
4. Antecedência: O aviso de férias deve ser dado pelo empregador com no mínimo 30 dias de antecedência.
Responda sempre em Português do Brasil.
`;

export const getHRAdvice = async (prompt: string): Promise<string> => {
  // Garantimos que a instância seja criada com a chave atualizada do ambiente
  const apiKey = process.env.API_KEY || '';
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text || "Desculpe, não consegui processar sua dúvida no momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao consultar o assistente de IA. Verifique se a API_KEY foi configurada corretamente nas variáveis de ambiente.";
  }
};
