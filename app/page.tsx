'use client'

import { useState, useRef, useEffect } from 'react'
import ChatBox from '@/components/ChatBox'
import InputField from '@/components/InputField'
import SuggestedQuestions from '@/components/SuggestedQuestions'
import Header from '@/components/Header'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setError(null)
    setIsLoading(true)

    try {
      // Enviar pregunta al servidor
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: content,
          conversationHistory: messages,
        }),
      })

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor')
      }

      const data = await response.json()

      // Agregar respuesta del asistente
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: data.response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error desconocido al procesar la pregunta'
      )
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectSuggestedQuestion = (question: string) => {
    handleSendMessage(question)
  }

  return (
    <div className="chat-container">
      <Header />
      
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Bienvenido al Chatbot UASD</h1>
          <p className="text-gray-600 mb-8 text-center">
            Haz preguntas sobre el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo
          </p>
          <SuggestedQuestions onSelectQuestion={handleSelectSuggestedQuestion} />
        </div>
      ) : (
        <>
          <ChatBox messages={messages} isLoading={isLoading} />
          <div ref={messagesEndRef} />
        </>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 mx-4 mb-4 rounded relative">
          <strong>Error:</strong> {error}
          <button
            onClick={() => setError(null)}
            className="absolute top-0 right-0 px-4 py-3"
          >
            ✕
          </button>
        </div>
      )}

      <InputField onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}
