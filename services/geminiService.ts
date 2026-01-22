
import { GoogleGenAI, Type } from "@google/genai";
import { CargoItem } from "../types";

export const analyzeCargoLoad = async (items: CargoItem[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const cargoDescription = items.map((item, index) => 
    `第${index + 1}组: ${item.length}cm x ${item.width}cm x ${item.height}cm (数量: ${item.quantity})`
  ).join('\n');

  const prompt = `分析以下货物清单并提供物流建议。
  判断它们是否适合标准集装箱（20尺、40尺），估算如果是普通货物的重量，并给出装载建议。
  请使用中文回复。
  
  货物清单:
  ${cargoDescription}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "分析总结" },
            suggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "装载建议"
            },
            estimatedContainerType: { type: Type.STRING, description: "建议集装箱类型" }
          },
          required: ["summary", "suggestions", "estimatedContainerType"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return null;
  }
};
