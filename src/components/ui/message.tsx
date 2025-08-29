import React from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type MessageType = 'success' | 'error' | 'info' | 'warning';

interface MessageProps {
  type: MessageType;
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

const messageConfig = {
  success: {
    icon: CheckCircle,
    className: 'bg-green-50 border-green-200 text-green-800',
    iconClassName: 'text-green-600',
  },
  error: {
    icon: XCircle,
    className: 'bg-red-50 border-red-200 text-red-800',
    iconClassName: 'text-red-600',
  },
  info: {
    icon: Info,
    className: 'bg-blue-50 border-blue-200 text-blue-800',
    iconClassName: 'text-blue-600',
  },
  warning: {
    icon: AlertTriangle,
    className: 'bg-orange-50 border-orange-200 text-orange-800',
    iconClassName: 'text-orange-600',
  },
};

export const Message: React.FC<MessageProps> = ({
  type,
  title,
  message,
  onClose,
  className,
}) => {
  const config = messageConfig[type];
  const IconComponent = config.icon;

  return (
    <div
      className={cn(
        'flex items-start space-x-3 p-4 border rounded-lg transition-smooth shadow-soft',
        config.className,
        className
      )}
    >
      <IconComponent className={cn('h-5 w-5 mt-0.5 shrink-0', config.iconClassName)} />
      
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="text-sm font-semibold mb-1">{title}</h4>
        )}
        <p className="text-sm font-medium">{message}</p>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="shrink-0 p-1 hover:bg-black/10 rounded transition-smooth"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};