import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ink' | 'outline' | 'ghost';
  surface?: 'paper' | 'darkroom';
  children: ReactNode;
}

export function EditorialButton({
  variant = 'ink',
  surface = 'paper',
  className = '',
  children,
  type = 'button',
  ...props
}: EditorialButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-editorial-mono uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2';

  const variants: Record<'paper' | 'darkroom', Record<'ink' | 'outline' | 'ghost', string>> = {
    paper: {
      ink: 'bg-[var(--color-ink)] text-[var(--color-paper)] border border-[var(--color-ink)] hover:bg-[var(--color-ink-soft)] focus-visible:outline-[var(--color-ink)]',
      outline:
        'bg-transparent text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] focus-visible:outline-[var(--color-ink)]',
      ghost:
        'bg-transparent text-[var(--color-ink-soft)] border border-transparent hover:border-[var(--color-rule-subtle)] focus-visible:outline-[var(--color-ink)]',
    },
    darkroom: {
      ink: 'bg-[var(--color-ivory-on-dark)] text-[var(--color-obsidian)] border border-[var(--color-ivory-on-dark)] hover:bg-[var(--color-paper-alt)] focus-visible:outline-[var(--color-ivory-on-dark)]',
      outline:
        'bg-transparent text-[var(--color-ivory-on-dark)] border border-[var(--color-rule-on-dark)] hover:bg-[var(--color-ivory-on-dark)] hover:text-[var(--color-obsidian)] focus-visible:outline-[var(--color-ivory-on-dark)]',
      ghost:
        'bg-transparent text-[var(--color-muted-on-dark)] border border-transparent hover:text-[var(--color-ivory-on-dark)] focus-visible:outline-[var(--color-ivory-on-dark)]',
    },
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[surface][variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
