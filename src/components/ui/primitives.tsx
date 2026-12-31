import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
      default:
        'bg-[var(--sc-card)] text-[var(--sc-text)] border border-[var(--sc-border)] hover:border-indigo-500/50 hover:bg-indigo-500/10',
      primary:
        'bg-[#c6ae79] text-[#09090b] hover:bg-[#d6c192] border border-[#c6ae79] shadow-sm font-semibold',
      secondary:
        'bg-cyan-600/15 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-600/25',
      ghost:
        'bg-transparent text-[var(--sc-muted)] hover:text-[var(--sc-text)] hover:bg-[var(--sc-card)]',
      outline:
        'bg-transparent text-[var(--sc-text)] border border-[var(--sc-border)] hover:bg-[var(--sc-card)]',
      destructive:
        'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25',
    };

    const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
      xs: 'h-6 px-2 text-xs rounded',
      sm: 'h-7 px-2.5 text-xs rounded-md',
      md: 'h-8 px-3 text-sm rounded-md',
      lg: 'h-10 px-4 text-sm rounded-lg',
      icon: 'h-8 w-8 rounded-md flex items-center justify-center p-0',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-45 cursor-pointer',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full h-8 rounded-md border border-[var(--sc-border)] bg-[var(--sc-bg)] px-2.5 text-xs text-[var(--sc-text)] placeholder:text-[var(--sc-muted)] focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'w-full rounded-md border border-[var(--sc-border)] bg-[var(--sc-bg)] p-2 text-xs text-[var(--sc-text)] placeholder:text-[var(--sc-muted)] focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 resize-y',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'w-full h-8 rounded-md border border-[var(--sc-border)] bg-[var(--sc-bg)] px-2 text-xs text-[var(--sc-text)] focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500',
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = 'Select';

export function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'warning';
  className?: string;
}) {
  const styles = {
    default: 'bg-[var(--sc-card)] text-[var(--sc-muted)] border-[var(--sc-border)]',
    primary: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    accent: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full border',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  maxWidth = 'max-w-lg',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={cn(
          'w-full rounded-xl border border-[var(--sc-border)] bg-[var(--sc-sidebar)] shadow-2xl overflow-hidden',
          maxWidth
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-[var(--sc-border)]">
          <div>
            <h2 className="text-base font-semibold text-[var(--sc-text)]">{title}</h2>
            {description && (
              <p className="text-xs text-[var(--sc-muted)] mt-0.5">{description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-[var(--sc-muted)] hover:text-[var(--sc-text)] text-lg leading-none px-1.5 py-0.5 rounded hover:bg-[var(--sc-card)]"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        <div className="p-5 max-h-[80vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
