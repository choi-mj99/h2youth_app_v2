import React from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { RsvpStatus } from '../types';

const RSVP_OPTIONS: Array<{ value: RsvpStatus; label: string }> = [
  { value: 'attending', label: '참석' },
  { value: 'absent', label: '불참' },
  { value: 'undecided', label: '미정' },
];

export const ScheduleDetailScreen: React.FC = () => {
  const { state, goBack, toggleEventRsvp, navigateTab, showToast } = useApp();
  const event = state.events.find((e) => e.id === state.selectedEventId) ?? state.events[0];

  const handleAddToCalendar = () => {
    const cleanDate = event.date.replace(/-/g, '');
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hwagok2 Youth Federation//KO',
      'BEGIN:VEVENT',
      `SUMMARY:${event.title}`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `LOCATION:${event.locationDetail ?? event.location}`,
      `DESCRIPTION:${event.memo}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    try {
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${event.title.replace(/\s+/g, '_')}.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Fallback gracefully if download blocked
    }
    showToast('내 캘린더 일정(.ics)으로 저장되었습니다.');
  };

  return (
    <SubPageShell
      title="일정 상세"
      onBack={goBack}
      bottomBar={
        <div className="flex flex-col items-center gap-gutter-xs">
          <button
            type="button"
            onClick={handleAddToCalendar}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>캘린더에 추가</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTab('schedule')}
            className="inline-flex items-center justify-center px-gutter-md py-1.5 rounded-md text-light-on-surface-variant font-body text-label-md transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>일정 목록으로</span>
          </button>
        </div>
      }
    >
      <article className="flex flex-col gap-gutter-md pt-2">
        <header className="flex flex-col gap-gutter-sm">
          <div className="flex items-center">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">
              {event.badgeLabel}
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
            {event.title}
          </h1>
        </header>

        {/* Summary Card */}
        <section
          aria-label="일정 핵심 정보"
          className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex flex-col gap-2.5"
        >
          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              calendar_today
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">일시</span>
            <span className="font-body text-label-md text-light-primary tabular-nums">{event.fullTimeLabel}</span>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />

          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">장소</span>
            <span className="font-body text-label-md text-light-primary">
              {event.locationDetail ?? event.location}
            </span>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />

          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              group
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">대상</span>
            <span className="font-body text-label-md text-light-primary">{event.target}</span>
          </div>
        </section>

        {/* Simple Guide Copy */}
        <section aria-label="안내 사항" className="flex flex-col gap-gutter-xs">
          <p className="font-body text-body-md text-light-on-surface text-pretty">{event.memo}</p>
        </section>

        {/* Attendance Selection */}
        <section
          aria-label="참석 여부 선택"
          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-body text-title-md text-light-primary">참석 여부</h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              현재 {event.attendeeCount}명 참석
            </span>
          </div>

          <div className="grid grid-cols-3 gap-gutter-sm">
            {RSVP_OPTIONS.map((opt) => {
              const selected = event.userRsvp === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleEventRsvp(event.id, opt.value)}
                  className={`inline-flex items-center justify-center py-2.5 rounded-lg border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </article>
    </SubPageShell>
  );
};
