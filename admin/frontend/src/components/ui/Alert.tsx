import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon, 
  XCircleIcon 
} from '@heroicons/react/24/solid';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

export interface AlertProps {
  variant: AlertVariant;
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const variantClasses: Record<AlertVariant, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  success: {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-400',
    icon: <CheckCircleIcon className="h-5 w-5 text-green-400" aria-hidden="true" />
  },
  warning: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-400',
    icon: <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
  },
  error: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-400',
    icon: <XCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
  },
  info: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-400',
    icon: <InformationCircleIcon className="h-5 w-5 text-blue-400" aria-hidden="true" />
  }
};

export function Alert({
  variant,
  title,
  children,
  dismissible = false,
  onDismiss,
  className = '',
}: AlertProps) {
  const { bg, text, border, icon } = variantClasses[variant];

  return (
    <div className={`rounded-md p-4 ${bg} border-l-4 ${border} ${className}`} role="alert">
      <div className="flex">
        <div className="flex-shrink-0">
          {icon}
        </div>
        <div className="ml-3">
          {title && (
            <h3 className={`text-sm font-medium ${text}`}>{title}</h3>
          )}
          <div className={`text-sm ${text} ${title ? 'mt-2' : ''}`}>
            {children}
          </div>
        </div>
        {dismissible && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                type="button"
                onClick={onDismiss}
                className={`inline-flex rounded-md p-1.5 ${text} hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-${variant}-50 focus:ring-${variant}-600`}
              >
                <span className="sr-only">Dismiss</span>
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}