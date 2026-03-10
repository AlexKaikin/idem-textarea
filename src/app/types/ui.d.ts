import type { BASE_COLORS, BUTTON_VARIANTS, SEMANTIC_COLORS, SIZE_VALUES, TEXT_COLORS } from '@/constants'

type SemanticColor = (typeof SEMANTIC_COLORS)[number]
type BaseColor = (typeof BASE_COLORS)[number]
type TextColor = (typeof TEXT_COLORS)[number]

export type Size = (typeof SIZE_VALUES)[number]
export type Color = SemanticColor | BaseColor | TextColor
export type Variant = (typeof BUTTON_VARIANTS)[number]
