'use client';

import { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  containerClassName?: string;
}

export default function Input({
  label,
  error,
  icon,
  containerClassName = '',
  className = '',
  ...props
}: InputProps) {
  return (
    <div className={`flex flex-col gap-3 w-full ${containerClassName}`}>
      {/* Label: Ultra-wide technical tracking */}
      {label && (
        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 ml-6">
          {label}
        </label>
      )}

      <div className="relative group">
        {/* Optional Icon Overlay */}
        {icon && (
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-blue-600 transition-colors">
            {icon}
          </div>
        )}

        {/* The Core Input */}
        <input
          {...props}
          className={`
            w-full bg-gray-50 p-6 rounded-[2rem] 
            border-2 border-transparent 
            text-black font-bold text-sm uppercase tracking-tight
            placeholder:text-gray-300 placeholder:uppercase placeholder:text-[9px] placeholder:tracking-[0.3em]
            focus:bg-white focus:border-blue-600 focus:shadow-2xl focus:shadow-blue-900/5
            transition-all duration-300 outline-none
            ${icon ? 'pl-16' : 'px-8'}
            ${error ? 'border-red-500 bg-red-50/30' : ''}
            ${className}
          `}
        />
      </div>

      {/* Error Message: High-visibility status */}
      {error && (
        <p className="text-[9px] font-black uppercase tracking-widest text-red-500 ml-6 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}