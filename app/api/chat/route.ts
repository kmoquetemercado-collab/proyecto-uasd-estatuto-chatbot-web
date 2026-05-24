import { NextRequest, NextResponse } from 'next/server'
import { sendMessageToGemini, isGeminiConfigured } from '@/lib/gemini'
import { sendMessageToOllama, isOllamaAvailable } from '@/lib/ollama'
import { loadEstatutoContent, findRelevantSections } from '@/lib/pdf-processor'

const AI_PROVIDER = process.env.AI_PROVIDER || 'gemini'

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mensaje inválido' },
        { status: 400 }
      )
    }

    // Cargar contenido del Estatuto
    const estatutoContent = await loadEstatutoContent()
    const relevantSections = findRelevantSections(message, estatutoContent)

    // Convertir historial a formato esperado
    const history = conversationHistory.map(
      (msg: any) => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })
    )

    let response: string

    // Seleccionar proveedor de IA
    if (AI_PROVIDER === 'ollama') {
      // Usar Ollama
      const available = await isOllamaAvailable()
      if (!available) {
        return NextResponse.json(
          {
            error: 'Ollama no está disponible. Asegúrate de ejecutar Ollama en tu máquina.',
          },
          { status: 503 }
        )
      }
      response = await sendMessageToOllama(message, relevantSections, history)
    } else {
      // Usar Gemini
      if (!isGeminiConfigured()) {
        return NextResponse.json(
          {
            error: 'Gemini API no está configurado. Verifica tu variable de entorno GEMINI_API_KEY.',
          },
          { status: 500 }
        )
      }
      response = await sendMessageToGemini(message, relevantSections, history)
    }

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error en endpoint de chat:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Error al procesar la pregunta',
      },
      { status: 500 }
    )
  }
}
