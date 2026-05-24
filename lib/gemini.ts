// Integración con Google Gemini API
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

/**
 * Envía un mensaje a Gemini y obtiene una respuesta
 * @param message - Mensaje del usuario
 * @param context - Contexto adicional (ej: contenido del Estatuto)
 * @param conversationHistory - Historial de conversación previo
 */
export async function sendMessageToGemini(
  message: string,
  context: string = '',
  conversationHistory: ChatMessage[] = []
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    // Construir el prompt con contexto del Estatuto
    const systemPrompt = `Eres un asistente inteligente especializado en consultas sobre el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo (UASD).

Instrucciones:
1. Responde SOLO preguntas basadas en el contenido del Estatuto Orgánico de la UASD.
2. Si la pregunta no está relacionada con el Estatuto, explica que solo puedes responder consultas sobre el mismo.
3. Proporciona respuestas claras, concisas y bien estructuradas.
4. Si no tienes suficiente información para responder, di "No tengo información suficiente en el Estatuto para responder esta pregunta".
5. Siempre cita la sección o artículo del Estatuto cuando sea posible.
6. Usa un tono profesional y académico.

${
  context
    ? `Contexto del Estatuto Orgánico:\n${context}\n\n`
    : ''
}`

    // Construir historial de conversación
    const chat = model.startChat({
      history: conversationHistory.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
    })

    // Enviar mensaje
    const result = await chat.sendMessage(message)
    const response = result.response

    return response.text()
  } catch (error) {
    console.error('Error al comunicarse con Gemini:', error)
    throw new Error('Error al procesar la pregunta con Gemini')
  }
}

/**
 * Verifica si la API key está configurada
 */
export function isGeminiConfigured(): boolean {
  return !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 0)
}
