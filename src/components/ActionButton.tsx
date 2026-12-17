import React from 'react';

interface ActionButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'dark';
  ariaLabel?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  ariaLabel,
}) => {
  const variantClasses: Record<string, string> = {
    primary:
      'bg-[#F16A24] text-white hover:bg-[#e05d19] shadow-glowOrange border border-transparent',
    secondary:
      'bg-[#244B59] text-white hover:bg-[#1c3c48] shadow-elevated border border-transparent',
    dark:
      'bg-[#080808] text-[#F5F5F2] hover:bg-[#1a1a1a] shadow-soft border border-white/[0.08]',
    outline:
      'bg-white/85 backdrop-blur-md text-[#080808] border border-[#080808]/15 hover:border-[#244B59] hover:bg-white shadow-soft',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F16A24] focus-visible:ring-offset-2 ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses} aria-label={ariaLabel}>
      {children}
    </button>
  );
};
