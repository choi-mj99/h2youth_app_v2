import React, { useMemo } from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export const ScheduleScreen: React.FC = () => {
  const { state, selectDate, changeCalendarMonth, navigate } = useApp();
  const { year, month } = state.calendarMonth;

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const cells: Array<{ day: number | null; dateStr: string | null; weekday: number }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, dateStr: null, weekday: i % 7 });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${year}-${mm}-${dd}`;
      const weekday = (firstDayOfWeek + d - 1) % 7;
      cells.push({ day: d, dateStr, weekday });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, dateStr: null, weekday: cells.length % 7 });
    }
    return cells;
  }, [year, month]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, typeof state.events>();
    state.events.forEach((evt) => {
      const list = map.get(evt.date) ?? [];
      list.push(evt);
      map.set(evt.date, list);
    });
    return map;
  }, [state.events]);

  const selectedDayEvents = eventsByDate.get(state.selectedDate) ?? [];

  const formattedSelectedHeading = useMemo(() => {
    const [y, m, d] = state.selectedDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const wd = WEEKDAYS[dt.getDay()];
    return `${m}월 ${d}일 (${wd}) 일정`;
  }, [state.selectedDate]);

  const highlightEvent =
    state.events.find((e) => e.isHighlight) ?? state.events.find((e) => e.id === 'evt-dec-24') ?? state.events[0];

  return (
    <AppShell>
      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-12 lg:gap-6">
        {/* Left Column: Mini Monthly Calendar Card */}
        <section aria-labelledby="calendar-month-heading" className="flex flex-col gap-gutter-sm lg:col-span-6">
          <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-3.5 lg:p-5 flex flex-col gap-gutter-sm shadow-sm">
            {/* Month Navigation Header */}
            <div className="flex items-center justify-between px-gutter-xs">
              <button
                type="button"
                onClick={() => changeCalendarMonth(-1)}
                aria-label="이전 달"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              <h1 id="calendar-month-heading" className="font-headline text-title-lg text-light-primary tabular-nums">
                {year}년 {month}월
              </h1>

              <button
                type="button"
                onClick={() => changeCalendarMonth(1)}
                aria-label="다음 달"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            {/* Weekday Labels */}
            <div className="grid grid-cols-7 text-center border-b border-light-outline-variant/30 pb-gutter-xs">
              {WEEKDAYS.map((wd, idx) => (
                <span
                  key={wd}
                  className={`font-body text-label-sm ${
                    idx === 0
                      ? 'text-light-error'
                      : idx === 6
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                  }`}
                >
                  {wd}
                </span>
              ))}
            </div>

            {/* Calendar Dates Grid */}
            <div className="grid grid-cols-7 gap-y-0.5 text-center">
              {calendarCells.map((cell, idx) => {
                if (!cell.day || !cell.dateStr) {
                  return <span key={`empty-${idx}`} className="h-9" aria-hidden="true" />;
                }

                const hasEvents = (eventsByDate.get(cell.dateStr)?.length ?? 0) > 0;
                const isSelected = cell.dateStr === state.selectedDate;
                const textColor = isSelected
                  ? 'text-light-on-primary'
                  : cell.weekday === 0
                    ? 'text-light-error'
                    : cell.weekday === 6
                      ? 'text-light-primary'
                      : 'text-light-on-surface';

                return (
                  <button
                    key={cell.dateStr}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectDate(cell.dateStr!)}
                    className={`flex flex-col items-center justify-center gap-0.5 h-9 w-9 mx-auto rounded-full transition-colors ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className={`font-body text-body-sm tabular-nums ${textColor}`}>{cell.day}</span>
                    {hasEvents && <span className="w-1.5 h-1.5 rounded-full bg-amber-gold" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        {/* Right Column: Selected Date Events + Highlight */}
        <div className="flex flex-col gap-3 lg:col-span-6 lg:gap-5">
          {/* Selected Date Events List */}
          <section aria-labelledby="selected-date-heading" className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 id="selected-date-heading" className="font-headline text-title-lg text-light-primary tabular-nums">
                {formattedSelectedHeading}
              </h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm tabular-nums">
                {selectedDayEvents.length}건
              </span>
            </div>

            {selectedDayEvents.length > 0 ? (
              <div className="grid grid-cols-1 gap-gutter-sm">
                {selectedDayEvents.map((evt, idx) => (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => navigate('schedule-detail', { eventId: evt.id })}
                    className="p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex items-center gap-gutter-md text-left hover:bg-light-surface-container-low transition-colors"
                  >
                    <div
                      className={`flex flex-col items-center justify-center px-2.5 py-1.5 rounded-md shrink-0 ${
                        idx === 0
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-surface-container text-light-primary'
                      }`}
                    >
                      <span className="font-body text-label-sm tabular-nums">{evt.periodLabel}</span>
                      <span className="font-body text-title-md tabular-nums">{evt.timeLabel}</span>
                    </div>

                    <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h3 className="font-body text-title-md text-light-primary text-pretty">{evt.title}</h3>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full font-body text-label-sm shrink-0 ${
                            idx === 0
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-surface-container text-light-primary'
                          }`}
                        >
                          {evt.group}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-body-sm text-amber-gold" aria-hidden="true">
                          location_on
                        </span>
                        <span>{evt.location}</span>
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-5 flex flex-col items-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">
                  event_available
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  선택한 날짜에 등록된 일정이 없습니다.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('schedule-add')}
                  className="mt-1 inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-sm hover:bg-light-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    add
                  </span>
                  <span>이 날 일정 추가하기</span>
                </button>
              </div>
            )}
          </section>

          {/* Weekly Highlight Schedule Summary Card */}
          {highlightEvent && (
            <section aria-labelledby="weekly-highlight-heading" className="flex flex-col gap-gutter-xs">
              <h2 id="weekly-highlight-heading" className="font-headline text-title-lg text-light-primary">
                이번 주 주요 일정
              </h2>

              <button
                type="button"
                onClick={() => navigate('schedule-detail', { eventId: highlightEvent.id })}
                className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-3 flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-secondary-container border border-amber-gold/30 shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md text-amber-gold">event</span>
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-body text-title-md text-light-primary text-pretty">{highlightEvent.title}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      12월 24일(목) 오후 8:00 · {highlightEvent.location}
                    </p>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
};
