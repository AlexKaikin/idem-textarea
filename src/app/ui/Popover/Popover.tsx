import { type ComponentProps, type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from 'react'

type Props = ComponentProps<'div'> & { children: ReactNode; triggerRect: DOMRect | null }
type Position = { top: number; left: number }

export function Popover({ children, triggerRect, ...rest }: Props) {
  const popoverRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<Position>({ top: 0, left: 0 })

  useLayoutEffect(() => {
    if (!triggerRect || !popoverRef.current) return

    const popover = popoverRef.current
    const popoverRect = popover.getBoundingClientRect()
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    let top: number
    let left: number

    // Вертикальное позиционирование
    const spaceBelow = viewportHeight - triggerRect.bottom // место снизу от триггера
    const spaceAbove = triggerRect.top // место сверху от триггера
    const fitsBelow = spaceBelow >= popoverRect.height // умещаемся снизу
    const fitsAbove = spaceAbove >= popoverRect.height // умещаемся сверху
    const SPACING = 12
    const LINE_HEIGHT = 25

    if (fitsBelow) {
      top = triggerRect.bottom - SPACING // под триггером
    } else if (fitsAbove) {
      top = triggerRect.top - popoverRect.height - LINE_HEIGHT // над триггером
    } else {
      top = spaceBelow > spaceAbove ? triggerRect.bottom - SPACING : triggerRect.top - popoverRect.height - LINE_HEIGHT // Не влезает ни сверху ни снизу — показываем где больше места
    }

    // Горизонтальное позиционирование
    const spaceRight = viewportWidth - triggerRect.left
    const spaceLeft = triggerRect.left
    const fitsRight = spaceRight >= popoverRect.width
    const fitsLeft = spaceLeft >= popoverRect.width
   
    if (fitsRight) {
      left = triggerRect.left + 2 // слева от триггера
    } else if (fitsLeft) {
      left = triggerRect.left - popoverRect.width + SPACING // справа от триггера
    } else {
      left = Math.max(SPACING, Math.min(viewportWidth - popoverRect.width - SPACING))
    }

    setPosition({ top, left })
  }, [triggerRect])

  if (!triggerRect) return null

  const style: CSSProperties = { position: 'fixed', top: position.top, left: position.left }

  return (
    <div ref={popoverRef} {...rest} style={{ ...rest.style, ...style }}>
      {children}
    </div>
  )
}
