import { type RefObject, useCallback, useEffect, useState } from 'react'
import type { DropdownItem } from '@/app/ui/Dropdown/Dropdown'

/**
 * Логика упоминаний пользователей через символ @:
 *
 * 1. ПОИСК @:
 *    - Ищем последний символ @ перед текущей позицией каретки
 *    - atIndex хранит позицию @ (используется для позиционирования дропдауна)
 *    - caretPos хранит позицию каретки (используется для извлечения поискового запроса)
 *
 * 2. ФИЛЬТРАЦИЯ:
 *    - Извлекаем текст между @ и кареткой (searchText)
 *    - Если searchText содержит пробел — упоминание прервано, дропдаун скрывается
 *    - Фильтруем пользователей по совпадению с searchText
 *
 * 3. ПОЗИЦИОНИРОВАНИЕ ДРОПДАУНА:
 *    - Дропдаун закрепляется за символом @
 *
 * 4. ВЫБОР ПОЛЬЗОВАТЕЛЯ:
 *    - Заменяем текст от @ до каретки на "@username"
 *    - Устанавливаем каретку после вставленного имени
 */

export type InsertUserPluginProps = {
  fieldRef: RefObject<HTMLTextAreaElement | null>
  textareaValue: string
  setTextareaValue: (text: string) => void
  users: DropdownItem[]
}

export const useInsertUserPlugin = (props: InsertUserPluginProps) => {
  const { fieldRef: textareaRef, textareaValue, setTextareaValue, users } = props
  const [dropdownItems, setDropdownItems] = useState<DropdownItem[]>([])
  const [atTriggerRect, setAtTriggerRect] = useState<DOMRect | null>(null)

  const cleaning = useCallback(() => {
    setDropdownItems([])
    setAtTriggerRect(null)
  }, [])

  const insertUser = (selected: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const caretPos = textarea.selectionStart
    const atIndex = textareaValue.lastIndexOf('@', caretPos - 1)

    if (atIndex !== -1) {
      const beforeAt = textareaValue.substring(0, atIndex)
      const afterCaret = textareaValue.substring(caretPos)
      const inserted = `@${selected}`
      const newValue = beforeAt + inserted + afterCaret
      setTextareaValue(newValue)

      // Устанавливаем каретку после вставленного текста
      const newCaretPos = beforeAt.length + inserted.length
      requestAnimationFrame(() => {
        textarea.focus()
        textarea.setSelectionRange(newCaretPos, newCaretPos)
      })
    }

    cleaning()
  }

  useEffect(() => {
    requestAnimationFrame(() => {
      const textarea = textareaRef.current
      if (!textarea) return

      const caretPos = textarea.selectionStart
      const atIndex = textareaValue.lastIndexOf('@', caretPos - 1)

      if (atIndex !== -1) {
        // Текст после @ до каретки
        const searchText = textareaValue.substring(atIndex + 1, caretPos)

        // Если нет пробелов после @ (значит это одно слово для поиска)
        if (!searchText.includes(' ')) {
          const filtered = users
            .filter((user) => user.label.toLowerCase().includes(searchText.toLowerCase()))
            .slice(0, 10)

          if (filtered.length > 0) {
            const rect = getCaretCoordinates(textarea, atIndex + 1)
            setAtTriggerRect(rect)
            setDropdownItems(filtered)
            return
          }
        }
      }

      cleaning()
    })
  }, [textareaValue, textareaRef.current, cleaning, users])

  useEffect(() => {
    if (!dropdownItems.length) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dropdownItems.length > 0) cleaning()
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      const textarea = textareaRef.current
      const popover = document.querySelector('[data-users-dropdown]')

      if (textarea && !textarea.contains(target) && popover && !popover.contains(target)) cleaning()
    }

    document.addEventListener('click', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [dropdownItems.length, textareaRef.current, cleaning])

  return { insertUser, dropdownItems, atTriggerRect, cleaning }
}

function getCaretCoordinates(element: HTMLTextAreaElement, position: number): DOMRect {
  const { value } = element
  const style = window.getComputedStyle(element)

  const div = document.createElement('div')

  div.style.position = 'absolute'
  div.style.visibility = 'hidden'
  div.style.whiteSpace = 'pre-wrap'
  div.style.wordWrap = 'break-word'
  div.style.width = style.width
  div.style.font = style.font
  div.style.padding = style.padding
  div.style.border = style.border
  div.style.boxSizing = style.boxSizing
  div.style.lineHeight = style.lineHeight

  // Текст до позиции
  div.textContent = value.substring(0, position)

  // Маркер для измерения
  const span = document.createElement('span')
  span.textContent = '|'
  div.appendChild(span)

  document.body.appendChild(div)

  const elementRect = element.getBoundingClientRect()

  // Создаём виртуальный DOMRect
  const rect = new DOMRect(
    elementRect.left + span.offsetLeft, // ось x
    elementRect.top + span.offsetTop + span.offsetHeight, // ось y (под строкой с @)
    span.offsetWidth, // width
    span.offsetHeight, // height
  )

  document.body.removeChild(div)
  return rect
}
