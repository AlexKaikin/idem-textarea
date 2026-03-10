export const BASE_COLORS = ['dark', 'gray'] as const
export const BUTTON_VARIANTS = ['text', 'outlined', 'contained', 'clean'] as const
export const ORIENTATION_VALUES = ['horizontal', 'vertical'] as const
export const SPACING_VALUES = [0, 1, 2, 3, 4, 5] as const
export const SIZE_VALUES = ['small', 'medium', 'large'] as const
export const SEMANTIC_COLORS = ['primary', 'secondary', 'success', 'warning', 'error', 'info'] as const
export const TEXT_COLORS = ['heading', 'heading-inversion', 'text', 'text-inversion'] as const
export const COLORS = [...SEMANTIC_COLORS, ...BASE_COLORS, ...TEXT_COLORS]
