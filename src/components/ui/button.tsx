import * as React from 'react';

function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(' ');
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = 'default', ...props }, ref) => (
  <button ref={ref} className={cn('inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors', variant === 'ghost' ? 'bg-transparent' : '', className)} {...props} />
));
Button.displayName = 'Button';

export { Button, cn };
