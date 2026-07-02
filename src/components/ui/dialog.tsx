"use client";

import * as React from 'react';
import { cn } from './button';

type DialogProps = {
  open: boolean;
  children: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
};

const Dialog = ({ open, children, onOpenChange }: DialogProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onClick={() => onOpenChange?.(false)}>
      {children}
    </div>
  );
};

const DialogTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const DialogContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('relative w-full max-w-3xl rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-lg', className)} onClick={(event) => event.stopPropagation()} {...props}>
    {children}
  </div>
);
const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn('flex flex-col space-y-1.5 text-center sm:text-left', className)} {...props} />;
const DialogTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />;
const DialogDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => <p className={cn('text-sm text-slate-400', className)} {...props} />;

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription };
