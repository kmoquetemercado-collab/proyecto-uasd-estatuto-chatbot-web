'use client'

import { useState, useEffect } from 'react'

interface SuggestedQuestionsProps {
  onSelectQuestion: (question: string) => void
}

export default function SuggestedQuestions({ onSelectQuestion }: SuggestedQuestionsProps) {
  const [questions, setQuestions] = useState<string[]>([])

  useEffect(() => {
    // Cargar preguntas sugeridas del servidor
    const loadQuestions = async () => {
      try {
        const response = await fetch('/api/suggested-questions')
        if (response.ok) {
          const data = await response.json()
          setQuestions(data.questions)
        }
      } catch (error) {
        console.error('Error loading suggested questions:', error)
        // Usar preguntas por defecto si falla la carga
        setQuestions(DEFAULT_QUESTIONS)
      }
    }

    loadQuestions()
  }, [])

  return (
    <div className="w-full max-w-2xl">
      <p className="text-gray-600 mb-4 font-semibold">Preguntas sugeridas:</p>
      <div className="suggested-questions">
        {questions.slice(0, 4).map((question, index) => (
          <button
            key={index}
            onClick={() => onSelectQuestion(question)}
            className="question-button hover:shadow-md transition-all"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  )
}

const DEFAULT_QUESTIONS = [
  '¿Qué es la Universidad Autónoma de Santo Domingo?',
  '¿Cuál es la misión de la UASD?',
  '¿Cuáles son los fines de la Universidad?',
  '¿Cómo está organizada la Universidad?',
  '¿Qué establece el Estatuto sobre la autonomía universitaria?',
  '¿Cuáles son los principios que orientan a la Universidad?',
  '¿Qué es el Claustro Mayor?',
  '¿Qué es el Consejo Universitario?',
]
