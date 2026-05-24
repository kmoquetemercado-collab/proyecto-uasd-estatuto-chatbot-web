'use client'

import MessageBubble from './MessageBubble'
import Loading from './Loading'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatBoxProps {
  messages: Message[]
  isLoading: boolean
}

export default function ChatBox({ messages, isLoading }: ChatBoxProps) {
  return (
    <div className="messages-area">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isLoading && <Loading />}
    </div>
  )
}
