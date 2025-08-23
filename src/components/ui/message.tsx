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
    className: 'bg-accent/10 border-accent/20 text-accent-foreground',
    iconClassName: 'text-accent',
  },
  error: {
    icon: XCircle,
    className: 'bg-destructive/10 border-destructive/20 text-destructive-foreground',
    iconClassName: 'text-destructive',
  },
  info: {
    icon: Info,
    className: 'bg-primary/10 border-primary/20 text-primary-foreground',
    iconClassName: 'text-primary',
  },
  warning: {
    icon: AlertTriangle,
    className: 'bg-orange-500/10 border-orange-500/20 text-orange-600 dark:text-orange-400',
    iconClassName: 'text-orange-500',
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
        'flex items-start space-x-3 p-4 border rounded-lg transition-smooth',
        config.className,
        className
      )}
    >
      <IconComponent className={cn('h-5 w-5 mt-0.5 shrink-0', config.iconClassName)} />
      
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="text-sm font-semibold mb-1">{title}</h4>
        )}
        <p className="text-sm">{message}</p>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="shrink-0 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded transition-smooth"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};