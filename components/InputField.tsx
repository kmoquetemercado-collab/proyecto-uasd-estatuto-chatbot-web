'use client'

import { useState } from 'react'

interface InputFieldProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export default function InputField({ onSendMessage, isLoading }: InputFieldProps) {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input)
      setInput('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="input-area">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe tu pregunta sobre el Estatuto Orgánico..."
        disabled={isLoading}
        className="input-field disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      <button
        type="submit"
        disabled={isLoading || !input.trim()}
        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
      >
        {isLoading ? '⏳' : '➤'}
      </button>
    </form>
  )
}
