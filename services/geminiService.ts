
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Você é o Assistente Virtual especializado do AppFerias, uma plataforma de RH brasileira.
Sua função é tirar dúvidas de colaboradores sobre:
1. CLT brasileira: Períodos aquisitivos, concessão de férias, cálculo de 1/3 constitucional.
2. Divisão de Férias: Explique que podem ser divididas em até 3 períodos (1 >= 14 dias, os outros >= 5 dias).
3. Abono Pecuniário: Explique como funciona "vender" 10 dias.
4. Prazos: O RH precisa de 30 dias de aviso prévio.

Mantenha um tom profissional, acolhedor e direto. Se não souber algo, recomende procurar o RH da empresa.
Responda sempre em Português do Brasil.
`;

export const getHRAdvice = async (prompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) {
    return "Erro: A chave de API do Google não foi configurada. Por favor, configure a variável API_KEY.";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Modelo ideal para tarefas rápidas de texto
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    
    return response.text || "Desculpe, não consegui processar sua dúvida no momento. Tente reformular a pergunta.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes("API_KEY")) {
      return "Sua chave de API parece inválida ou não foi encontrada.";
    }
    return "Ocorreu um erro ao consultar o assistente de IA. Verifique sua conexão e tente novamente.";
  }
};
