import { type ComponentProps, forwardRef, type Ref } from 'react'
import { Button } from '@/app/ui/Button/Button'

type Props = ComponentProps<typeof Button>

function ForwardRef(props: Props, ref: Ref<HTMLDivElement>) {
  const { children, ...rest } = props
  const size = props.size === 'small' ? 'calc(var(--spacing) / 2)' : 'calc(var(--spacing))'

  return (
    <Button ref={ref} {...rest} style={{ padding: props.variant === 'text' ? '0px' : size }}>
      {children}
    </Button>
  )
}

export const IconButton = forwardRef(ForwardRef)
