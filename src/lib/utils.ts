// cn mínimo (sem clsx/tailwind-merge, para não adicionar dependência): junta classes e ignora valores vazios.
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}
