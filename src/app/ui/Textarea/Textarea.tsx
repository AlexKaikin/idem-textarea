import { type ComponentProps, type ReactNode, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { classNames } from '@/app/lib/classNames'
import styles from './Textarea.module.css'

type Props = ComponentProps<'textarea'> & {
  endSlot?: ReactNode
  autoResize?: boolean
}

export function Textarea(props: Props) {
  const { endSlot, autoResize, value, ...rest } = props
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMultiline, setIsMultiline] = useState(false)

  const heightContorl = useCallback((textarea: HTMLTextAreaElement) => {
    textarea.style.height = 'auto'
    const height = textarea.scrollHeight
    textarea.style.height = `${height}px`

    setIsMultiline((prev) => {
      if (height > 100) return true // почти 2 строки
      if (height < 70) return false // чуть больше 1 строки
      return prev
    })

    requestAnimationFrame(() => {
      textarea.style.height = 'auto'
      textarea.style.height = `${textarea.scrollHeight}px`
    })
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: need to trigger on value change
  useLayoutEffect(() => {
    if (autoResize) {
      const textarea = containerRef.current?.querySelector('textarea')
      if (textarea) heightContorl(textarea)
    }
  }, [value, heightContorl, autoResize])

  return (
    <div ref={containerRef} className={classNames(styles.section, (isMultiline || !autoResize) && styles.multiLine)}>
      <textarea rows={1} value={value} className={styles.textarea} {...rest} />
      {endSlot}
    </div>
  )
}
