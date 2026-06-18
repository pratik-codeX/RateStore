import React, { InputHTMLAttributes, ReactNode, forwardRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col">
        {label && <label className="label">{label}</label>}
        <div className="relative flex items-center">
          {icon && <span className="absolute left-3 text-gray-400">{icon}</span>}
          <input
            ref={ref}
            className={clsx('input-field', error && 'input-error', icon && 'pl-10', className)}
            {...props}
          />
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-red-500 text-xs mt-1"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
Input.displayName = 'Input';
