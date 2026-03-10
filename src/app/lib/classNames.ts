export const classNames = (...classes: (string | boolean | undefined | null)[]): string => {
  return classes.filter((item) => typeof item !== 'boolean' && item).join(' ')
}
