// Integración con Ollama (LLM local)
import axios from 'axios'

const OLLAMA_API_URL = process.env.OLLAMA_API_URL || 'http://localhost:11434'
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'neural-chat'

interface OllamaMessage {
  role: 'user' | 'assistant'
  content: string
}

/**
 * Envía un mensaje a Ollama y obtiene una respuesta
 * @param message - Mensaje del usuario
 * @param context - Contexto adicional (ej: contenido del Estatuto)
 * @param conversationHistory - Historial de conversación previo
 */
export async function sendMessageToOllama(
  message: string,
  context: string = '',
  conversationHistory: OllamaMessage[] = []
): Promise<string> {
  try {
    // Construir el prompt con contexto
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

    // Construir historial de mensajes
    const messages = [
      ...conversationHistory.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user', content: message },
    ]

    // Enviar solicitud a Ollama
    const response = await axios.post(`${OLLAMA_API_URL}/api/chat`, {
      model: OLLAMA_MODEL,
      messages: messages,
      system: systemPrompt,
      stream: false,
    })

    return response.data.message?.content || 'No se pudo procesar la respuesta'
  } catch (error) {
    console.error('Error al comunicarse con Ollama:', error)
    throw new Error(
      'Error al conectar con Ollama. Asegúrate de que Ollama está ejecutándose en ' +
        OLLAMA_API_URL
    )
  }
}

/**
 * Verifica si Ollama está disponible
 */
export async function isOllamaAvailable(): Promise<boolean> {
  try {
    const response = await axios.get(`${OLLAMA_API_URL}/api/tags`, {
      timeout: 5000,
    })
    return response.status === 200
  } catch (error) {
    return false
  }
}
