'use client'

import { useEffect, useRef } from 'react'
import { ChatMessage, type ChatMessageProps } from '@/app/components/chat/ChatMessage/ChatMessage'
import styles from './ChatMessages.module.css'

export function ChatMessages({ messages }: { messages: ChatMessageProps[] }) {
  const containerRef = useRef<HTMLDivElement>(null)

  // biome-ignore lint/correctness/useExhaustiveDependencies: messages need to trigger
  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = containerRef.current.scrollHeight
  }, [messages])

  return (
    <div ref={containerRef} className={styles.messages}>
      {messages.map((message) => (
        <ChatMessage key={message.id} {...message} />
      ))}
    </div>
  )
}
