import React from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const HomeScreen: React.FC = () => {
  const { state, navigate, navigateTab } = useApp();

  const featuredNotices = state.notices.slice(0, 2);
  const ongoingPoll = state.polls.find((p) => !p.isClosed) ?? state.polls[0];
  const leadingOption = ongoingPoll
    ? [...ongoingPoll.options].sort((a, b) => b.votes - a.votes)[0]
    : null;

  return (
    <AppShell>
      <div className="flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:gap-6">
        {/* Left / Primary Column */}
        <div className="flex flex-col gap-gutter-md lg:col-span-7">
          {/* Featured Upcoming Schedule Card */}
          <section aria-labelledby="upcoming-schedule-heading" className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('schedule-detail', { eventId: 'evt-dec-24' })}
              className="relative overflow-hidden rounded-xl bg-light-primary text-light-on-primary p-gutter-md lg:p-6 flex flex-col gap-gutter-sm shadow-sm text-left transition-transform duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {/* Subtle decorative arch accent */}
              <div aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-10 opacity-15">
                <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M25 140V65C25 40.1472 45.1472 20 70 20C94.8528 20 115 40.1472 115 65V140"
                    stroke="#D99B26"
                    strokeWidth="1.5"
                  />
                  <path d="M70 42V92" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M52 60H88" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
                <span
                  id="upcoming-schedule-heading"
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-primary-container text-amber-gold font-body text-label-sm border border-amber-gold/30"
                >
                  <span
                    className="material-symbols-outlined text-body-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    event
                  </span>
                  <span>다가오는 주요 일정</span>
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-gutter-xs">
                <h1 className="font-headline text-title-lg lg:text-headline-md text-light-on-primary break-keep">
                  12월 성탄 전야 미사
                  <br />
                  및 청년회 나눔
                </h1>
                <p className="font-body text-body-sm text-light-on-primary-container flex items-center gap-1.5 tabular-nums">
                  <span className="material-symbols-outlined text-body-md text-amber-gold" aria-hidden="true">
                    schedule
                  </span>
                  <span>12월 24일(목) 오후 8시</span>
                </p>
              </div>
            </button>
          </section>

          {/* Latest Announcements Section */}
          <section aria-labelledby="announcements-heading" className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 id="announcements-heading" className="font-headline text-title-lg text-light-primary">
                최신 공지사항
              </h2>
              <button
                type="button"
                onClick={() => navigate('notices')}
                className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change inline-flex items-center gap-0.5"
              >
                <span>전체보기</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-gutter-sm">
              {featuredNotices.map((notice) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => navigate('notice-detail', { noticeId: notice.id })}
                  className="p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full font-body text-label-sm ${
                          notice.badge === '중요'
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : notice.badge === '모집'
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container text-light-primary'
                        }`}
                      >
                        {notice.badge}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {notice.date}
                      </span>
                    </div>
                    <h3 className="font-body text-title-md text-light-primary text-pretty">{notice.title}</h3>
                  </div>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right / Secondary Column */}
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          {/* Weekly Youth Mass Info Card */}
          <section aria-labelledby="weekly-mass-heading" className="flex flex-col gap-gutter-sm">
            <h2 id="weekly-mass-heading" className="font-headline text-title-lg text-light-primary">
              이번 주 청년미사 안내
            </h2>

            <button
              type="button"
              onClick={() => navigate('schedule-detail', { eventId: 'evt-dec-13' })}
              className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex items-center gap-gutter-sm text-left hover:bg-light-surface-container transition-colors"
            >
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-secondary-container border border-amber-gold/30 shrink-0"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-title-lg text-amber-gold">church</span>
              </span>
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <p className="font-body text-title-md text-light-primary tabular-nums">주일 저녁 6:00 · 대성전</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  전례봉사: 전례단 1조 · 성가대 연습 17:00
                </p>
              </div>
              <span
                className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          </section>

          {/* Ongoing Poll Mini Card */}
          {ongoingPoll && (
            <section aria-labelledby="ongoing-poll-heading" className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 id="ongoing-poll-heading" className="font-headline text-title-lg text-light-primary">
                  진행 중인 투표
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm tabular-nums">
                  {ongoingPoll.deadlineLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigateTab('vote')}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="font-body text-title-md text-light-primary text-pretty">{ongoingPoll.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {ongoingPoll.totalParticipants}명 참여 중
                    {leadingOption ? ` · ${leadingOption.label.split(' ')[0]} ${leadingOption.label.split(' ')[1] ?? ''} 우세` : ''}
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-sm shrink-0 whitespace-nowrap">
                  투표하러 가기
                </span>
              </button>
            </section>
          )}

          {/* Desktop Quick Shortcuts */}
          <section className="hidden lg:flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-title-lg text-light-primary">바로가기</h2>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigate('my-applications')}
                className="p-3.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex flex-col gap-1 text-left hover:bg-light-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg text-amber-gold" aria-hidden="true">
                  assignment_turned_in
                </span>
                <span className="font-body text-label-md text-light-primary">신청 내역 확인</span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  {state.applications.filter((a) => a.category === 'active').length}건 예정
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTab('groups')}
                className="p-3.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex flex-col gap-1 text-left hover:bg-light-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg text-amber-gold" aria-hidden="true">
                  groups
                </span>
                <span className="font-body text-label-md text-light-primary">청년 단체 둘러보기</span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  6개 단체 활동 중
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
};
