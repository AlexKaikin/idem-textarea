'use client'

import { useRef, useState } from 'react'
import { InsertUserPlugin } from '@/app/components/chat/ChatForm/plugins/InsertUserPlugin/InsertUserPlugin'
import { mockUsers } from '@/app/mocks/mockUsers'
import { Icon } from '@/app/ui/Icon/Icon'
import { IconButton } from '@/app/ui/IconButton/IconButton'
import { Textarea } from '@/app/ui/Textarea/Textarea'
import styles from './ChatForm.module.css'

export function ChatForm({ onSubmit }: { onSubmit: (message: string) => void }) {
  const [textareaValue, setTextareaValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const userDropdownItems = mockUsers.map((user) => ({ value: user.id, label: user.username }))

  const handleSubmit = () => {
    onSubmit(textareaValue)
    setTextareaValue('')
    textareaRef.current?.focus()
  }

  return (
    <div>
      <Textarea
        ref={textareaRef}
        value={textareaValue}
        onChange={(e) => setTextareaValue(e.currentTarget.value)}
        aria-label="Введите сообщение. Введите @ для упоминания пользователя"
        placeholder="Введите текст"
        autoResize
        endSlot={
          <div className={styles.toolbar}>
            <IconButton onClick={handleSubmit} aria-label="Отправить сообщение">
              <Icon name="send" color="heading-inversion" />
            </IconButton>
          </div>
        }
      />

      <InsertUserPlugin
        fieldRef={textareaRef}
        textareaValue={textareaValue}
        setTextareaValue={setTextareaValue}
        users={userDropdownItems}
      />
    </div>
  )
}
