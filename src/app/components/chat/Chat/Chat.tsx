'use client'

import { useCallback, useState } from 'react'
import { ChatForm } from '@/app/components/chat/ChatForm/ChatForm'
import type { ChatMessageProps } from '@/app/components/chat/ChatMessage/ChatMessage'
import { ChatMessages } from '@/app/components/chat/ChatMessages/ChatMessages'
import styles from './Chat.module.css'

export function Chat() {
  const [messages, setMessages] = useState<ChatMessageProps[]>([])

  const handleSubmit = useCallback(
    (body: string) => (body.length ? setMessages((prev) => [...prev, { id: String(Date.now()), body }]) : {}),
    [],
  )

  return (
    <div className={styles.section}>
      <div className={styles.container}>
        <ChatMessages messages={messages} />
        <ChatForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
