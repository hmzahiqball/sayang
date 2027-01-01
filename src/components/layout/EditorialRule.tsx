interface EditorialRuleProps {
  variant?: 'double' | 'single' | 'dotted';
  theme?: 'paper' | 'darkroom';
  className?: string;
}

export function EditorialRule({
  variant = 'single',
  theme = 'paper',
  className = '',
}: EditorialRuleProps) {
  if (variant === 'double') {
    return (
      <div
        className={`${theme === 'darkroom' ? 'rule-double-dark' : 'rule-double'} ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (variant === 'dotted') {
    return (
      <div
        className={`w-full border-t border-dotted ${
          theme === 'darkroom'
            ? 'border-[var(--color-rule-on-dark)]'
            : 'border-[var(--color-rule-subtle)]'
        } ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`w-full border-t ${
        theme === 'darkroom'
          ? 'border-[var(--color-rule-on-dark)]'
          : 'border-[var(--color-rule)]'
      } ${className}`}
      aria-hidden="true"
    />
  );
}
