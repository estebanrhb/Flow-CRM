
import React, { createContext, useContext } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Task } from '../types';

export const AIServiceContext = createContext<GoogleGenAI | null>(null);

export const useAIService = () => useContext(AIServiceContext);

export const generateLeadInsight = async (ai: GoogleGenAI, task: Task): Promise<string> => {
  if (!ai) return "API Key no configurada.";

  const prompt = `
    Actúa como un experto consultor de ventas CRM. Analiza el siguiente prospecto y dame 3 sugerencias breves y tácticas para avanzar a la siguiente etapa o cerrar la venta.
    
    Datos del prospecto:
    - Título: ${task.title}
    - Empresa: ${task.company}
    - Valor: $${task.amount}
    - Etapa Actual: ${task.stage}
    - Prioridad: ${task.priority}
    - Notas: ${task.description || "Sin notas adicionales"}
    
    Formato de respuesta: Texto plano, conciso, bullets.
  `;

  try {
    // Fixed: Using gemini-3-flash-preview for basic text tasks according to guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Error generating insight:", error);
    return "Error al conectar con el asistente de IA.";
  }
};

export const generateColdEmail = async (ai: GoogleGenAI, task: Task): Promise<string> => {
    if (!ai) return "API Key no configurada.";
  
    const prompt = `
      Escribe un correo electrónico de seguimiento profesional y persuasivo para este cliente.
      El tono debe ser amable pero orientado a resultados.
      
      Cliente: ${task.company}
      Proyecto: ${task.title}
      Etapa: ${task.stage}
      
      El objetivo es moverlo a la siguiente etapa del embudo de ventas.
    `;
  
    try {
      // Fixed: Using gemini-3-flash-preview for basic text tasks according to guidelines
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "No se pudo generar el correo.";
    } catch (error) {
      console.error("Error generating email:", error);
      return "Error al conectar con el asistente de IA.";
    }
  };
