import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon,
}: ButtonProps) {
  
  // Base Styles: Ultra-wide tracking and bold weights
  const baseStyles = "inline-flex items-center justify-center font-black uppercase tracking-[0.3em] transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-2xl";

  const variants = {
    primary: "bg-black text-white hover:bg-blue-600 shadow-xl shadow-gray-200 hover:shadow-blue-900/20",
    secondary: "bg-blue-600 text-white hover:bg-black shadow-lg shadow-blue-900/10",
    outline: "bg-transparent text-black border-2 border-gray-100 hover:border-black",
    ghost: "bg-transparent text-gray-400 hover:text-black hover:bg-gray-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white",
  };

  const sizes = {
    sm: "px-6 py-3 text-[8px]",
    md: "px-10 py-5 text-[10px]",
    lg: "px-14 py-7 text-[12px]",
    xl: "w-full py-8 text-[12px]", // Full width for mobile/modals
  };

  const content = (
    <>
      {children}
      {icon && <span className="ml-4 text-lg transition-transform group-hover:translate-x-1">{icon}</span>}
    </>
  );

  // If href is provided, render as a Next.js Link
  if (href) {
    return (
      <Link href={href} className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} group`}>
        {content}
      </Link>
    );
  }

  // Otherwise, render as a standard button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} group`}
    >
      {content}
    </button>
  );
}