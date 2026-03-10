import type { ComponentProps } from 'react'
import { classNames } from '@/app/lib/classNames'
import styles from './Dropdown.module.css'

export type DropdownItem = { value: string; label: string }
export type DropdownProps = ComponentProps<'div'> & { items: DropdownItem[]; onSelectItem: (selected: string) => void }

export function Dropdown({ items, onSelectItem, ...rest }: DropdownProps) {
  return (
    <div className={classNames(styles.dropdown, 'transition')} role="listbox" {...rest}>
      <div className={styles.container}>
        {items.map((item) => (
          <button type="button" key={item.value} className={styles.item} onClick={() => onSelectItem(item.label)}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
