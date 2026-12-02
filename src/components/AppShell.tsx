import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { TabRoute } from '../types';
import { NotificationDrawer } from './NotificationDrawer';
import { CrossBadgeIcon } from './ParishEmblems';

const NAV_ITEMS: Array<{ id: TabRoute; label: string; icon: string }> = [
  { id: 'home', label: '홈', icon: 'home' },
  { id: 'schedule', label: '일정', icon: 'calendar_month' },
  { id: 'groups', label: '단체소개', icon: 'groups' },
  { id: 'vote', label: '투표', icon: 'how_to_vote' },
  { id: 'profile', label: '내정보', icon: 'person' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, navigateTab, navigate } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="max-w-md lg:max-w-6xl mx-auto min-h-screen flex flex-col lg:flex-row lg:gap-8 lg:px-6">
        {/* Desktop Left Sanctuary Rail */}
        <aside
          aria-label="데스크톱 주 메뉴"
          className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:py-6 lg:sticky lg:top-0 lg:h-screen lg:justify-between"
        >
          <div className="flex flex-col gap-6">
            <button
              type="button"
              onClick={() => navigateTab('home')}
              className="flex items-center gap-gutter-sm px-2 py-1.5 text-left rounded-lg hover:bg-light-surface-container-low transition-colors"
            >
              <CrossBadgeIcon size="md" />
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-light-primary leading-tight">
                  화곡2동 청년연합회
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  함께 걷는 신앙 공동체
                </span>
              </div>
            </button>

            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = state.activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-body text-label-lg transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-headline-md"
                      style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-light-outline-variant/30">
              <button
                type="button"
                onClick={() => navigate('schedule-add')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-secondary-container text-light-on-secondary-container border border-amber-gold/30 font-body text-label-md hover:bg-amber-gold/20 transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
                <span className="whitespace-nowrap">새 일정 추가</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateTab('profile')}
            className="flex items-center gap-3 p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 text-left hover:bg-light-surface-container-low transition-colors"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-headline text-label-lg shrink-0">
              {state.member.name.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-body text-label-md text-light-primary truncate">
                {state.member.name}
                {state.member.baptismalName ? ` (${state.member.baptismalName})` : ''}
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                {state.member.isGuest ? '둘러보기 중 · 로그인하기' : state.member.groups.join(' · ') || '청년연합회'}
              </p>
            </div>
          </button>
        </aside>

        {/* Main Column */}
        <div className="relative flex-1 min-w-0 flex flex-col bg-light-background">
          {/* Top App Header (Mobile Stitch parity + Desktop utility bar) */}
          <header className="sticky top-0 z-20 flex items-center justify-between px-gutter-md lg:px-0 pt-3.5 pb-2.5 lg:pt-6 lg:pb-4 bg-light-background/95 backdrop-blur-sm border-b border-light-outline-variant/30">
            <div className="flex items-center gap-gutter-sm lg:hidden">
              <CrossBadgeIcon size="sm" />
              <span className="font-body text-title-md text-light-primary tracking-tight whitespace-nowrap">
                화곡2동 청년연합회
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <span className="font-headline text-headline-md text-light-primary">
                {NAV_ITEMS.find((i) => i.id === state.activeTab)?.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {state.activeTab === 'schedule' && (
                <button
                  type="button"
                  onClick={() => navigate('schedule-add')}
                  aria-label="새 일정 추가"
                  className="lg:hidden inline-flex items-center gap-1 px-2.5 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-amber-gold/30 font-body text-label-sm hover:bg-amber-gold/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add
                  </span>
                  <span>일정 추가</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setNotifOpen(true)}
                aria-label="알림 보기"
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant/50 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  notifications
                </span>
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-gold" aria-hidden="true" />
                )}
              </button>
            </div>
          </header>

          <main className="flex-1 flex flex-col gap-gutter-md px-gutter-md lg:px-0 pt-4 pb-24 lg:pb-12">
            {children}
          </main>

          {/* Fixed Bottom Tab Bar (Mobile / Tablet) */}
          <nav
            aria-label="주 메뉴"
            className="lg:hidden fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant/50 px-gutter-sm pt-1.5 pb-3"
          >
            <ul className="grid grid-cols-5 items-center">
              {NAV_ITEMS.map((item) => {
                const isActive = state.activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTab(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex flex-col items-center justify-center gap-1 py-1 transition-colors duration-state-change ease-state-change ${
                        isActive
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-headline-md"
                        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-body text-label-sm whitespace-nowrap">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};

interface SubPageShellProps {
  title: string;
  backIcon?: 'arrow_back' | 'close';
  onBack: () => void;
  rightAction?: React.ReactNode;
  bottomBar?: React.ReactNode;
  children: React.ReactNode;
}

export const SubPageShell: React.FC<SubPageShellProps> = ({
  title,
  backIcon = 'arrow_back',
  onBack,
  rightAction,
  bottomBar,
  children,
}) => {
  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="relative min-h-screen w-full max-w-md lg:max-w-2xl mx-auto flex flex-col bg-light-background lg:border-x lg:border-light-outline-variant/25">
        <header className="sticky top-0 z-20 flex items-center justify-between px-gutter-md lg:px-6 pt-3.5 pb-2.5 bg-light-background/95 backdrop-blur-sm border-b border-light-outline-variant/30">
          <button
            type="button"
            onClick={onBack}
            aria-label={backIcon === 'close' ? '닫기' : '뒤로 가기'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant/50 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {backIcon}
            </span>
          </button>

          <span className="font-body text-title-md text-light-primary">{title}</span>

          <div className="min-w-[36px] flex justify-end">{rightAction ?? <div className="w-9 h-9" aria-hidden="true" />}</div>
        </header>

        <main className={`flex-1 flex flex-col gap-gutter-md px-gutter-md lg:px-6 pt-gutter-md ${bottomBar ? 'pb-28' : 'pb-10'}`}>
          {children}
        </main>

        {bottomBar && (
          <footer className="fixed bottom-0 inset-x-0 z-30 max-w-md lg:max-w-2xl mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant/50 px-gutter-md lg:px-6 pt-3 pb-4">
            {bottomBar}
          </footer>
        )}
      </div>
    </div>
  );
};
