'use client'

import { useCallback } from 'react'
import {
  type InsertUserPluginProps,
  useInsertUserPlugin,
} from '@/app/components/chat/ChatForm/plugins/InsertUserPlugin/useInsertUserPlugin'
import { Dropdown } from '@/app/ui/Dropdown/Dropdown'
import { Popover } from '@/app/ui/Popover/Popover'

export function InsertUserPlugin(props: InsertUserPluginProps) {
  const { insertUser, dropdownItems, atTriggerRect } = useInsertUserPlugin(props)
  const handleSelectDropdownItem = useCallback((selected: string) => insertUser(selected), [insertUser])

  if (!dropdownItems.length) return null

  return (
    <Popover triggerRect={atTriggerRect} data-users-dropdown>
      <Dropdown
        items={dropdownItems}
        onSelectItem={handleSelectDropdownItem}
        role="listbox"
        aria-label="Список пользователей"
      />
    </Popover>
  )
}
