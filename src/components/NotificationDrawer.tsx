import React from 'react';
import { useApp } from '../context/AppContext';
import type { NotificationItem } from '../types';

interface NotificationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ open, onClose }) => {
  const { state, navigate, markNotificationsRead } = useApp();

  if (!open) return null;

  const handleNotificationClick = (item: NotificationItem) => {
    markNotificationsRead();
    onClose();
    if (item.targetRoute === 'notice-detail') {
      navigate('notice-detail', { noticeId: item.targetId });
    } else if (item.targetRoute === 'schedule-detail') {
      navigate('schedule-detail', { eventId: item.targetId });
    } else {
      navigate(item.targetRoute);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-start sm:justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="알림 목록"
    >
      <div
        className="w-full sm:w-96 sm:m-4 sm:mt-16 rounded-t-2xl sm:rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-gutter-md py-3.5 border-b border-light-outline-variant/30 bg-light-surface-container-low">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-title-md text-amber-gold" aria-hidden="true">
              notifications
            </span>
            <h2 className="font-headline text-title-md text-light-primary">알림</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markNotificationsRead}
              className="px-2.5 py-1 rounded-md text-label-sm text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container transition-colors"
            >
              모두 읽음
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="알림 닫기"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-light-outline-variant/30 overflow-y-auto">
          {state.notifications.map((notif) => (
            <button
              key={notif.id}
              type="button"
              onClick={() => handleNotificationClick(notif)}
              className="w-full text-left px-gutter-md py-3.5 flex items-start gap-3 hover:bg-light-surface-container-low transition-colors"
            >
              <span
                className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                  notif.unread ? 'bg-amber-gold' : 'bg-light-outline-variant/40'
                }`}
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-title-md text-light-primary truncate">{notif.title}</span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant shrink-0">{notif.timeAgo}</span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{notif.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
