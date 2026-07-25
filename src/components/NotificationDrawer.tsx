import React from 'react';
import { X, Check, Bell, MessageSquare, Sparkles } from 'lucide-react';
import { NotificationItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#010102]/80 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over panel */}
      <div className="relative w-full max-w-md bg-[#0f1015] border-l border-[#23252a] h-full shadow-2xl p-6 flex flex-col justify-between z-10 animate-slideLeft">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#23252a]">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#5e6ad2]" />
              <h2 className="text-sm font-bold font-mono-code text-[#f7f8f8] tracking-wider uppercase">
                {t.notificationsHeader}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[#16181d]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-xl border transition-all ${
                  n.unread
                    ? 'bg-[#16181d] border-[#5e6ad2]'
                    : 'bg-[#010102] border-[#23252a] opacity-80'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono-code mb-1">
                  <span className="text-[#5e6ad2] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {n.type.toUpperCase()}
                  </span>
                  <span className="text-[#8a8f98]">{n.timestamp}</span>
                </div>
                <h4 className="text-sm font-bold text-[#f7f8f8]">{n.title}</h4>
                <p className="text-xs text-[#8a8f98] mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#23252a]">
          <button
            onClick={onMarkAllAsRead}
            className="w-full py-2.5 rounded-xl bg-[#16181d] border border-[#23252a] hover:border-[#5e6ad2] text-xs font-mono-code text-[#f7f8f8] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4 text-[#27a644]" />
            {t.clearAll} / {t.markRead}
          </button>
        </div>
      </div>
    </div>
  );
};
