import { classNames } from '@/app/lib/classNames'
import styles from './ChatMessage.module.css'

export type ChatMessageProps = { id: string; body: string }

export function ChatMessage({ body }: ChatMessageProps) {
  return <div className={classNames(styles.message, 'transition')}>{body}</div>
}
