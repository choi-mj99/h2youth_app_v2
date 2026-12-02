import React, { useMemo, useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { ParishGroupId } from '../types';

const GROUPS: ParishGroupId[] = ['전체', '임원진', '전례단', '성가대', '성서모임', '갓앤미', '교사회'];
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export const ScheduleAddScreen: React.FC = () => {
  const { state, goBack, addScheduleEvent } = useApp();
  const [title, setTitle] = useState('');
  const [group, setGroup] = useState<ParishGroupId>('성가대');
  const [date, setDate] = useState(state.selectedDate || '2026-12-12');
  const [time, setTime] = useState('18:00');
  const [location, setLocation] = useState('대성전');
  const [memo, setMemo] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState('');

  const formattedDateTime = useMemo(() => {
    const [y, m, d] = date.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    const dt = new Date(y, m - 1, d);
    const wd = WEEKDAYS[dt.getDay()];
    const period = hh >= 12 ? '오후' : '오전';
    const displayH = hh === 0 ? 12 : hh > 12 ? hh - 12 : hh;
    return `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')} (${wd}) ${period} ${displayH}:${String(mm).padStart(2, '0')}`;
  }, [date, time]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('일정 제목을 입력해 주세요.');
      return;
    }
    setError('');
    addScheduleEvent({
      title,
      group,
      date,
      time,
      location,
      memo,
    });
  };

  return (
    <SubPageShell
      title="새 일정 추가"
      backIcon="close"
      onBack={goBack}
      rightAction={
        <button
          type="submit"
          form="schedule-add-form"
          className="inline-flex items-center justify-center px-2 py-1 rounded-md text-light-primary font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>저장</span>
        </button>
      }
      bottomBar={
        <button
          type="submit"
          form="schedule-add-form"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>일정 등록하기</span>
        </button>
      }
    >
      <form id="schedule-add-form" onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        {/* Event Title */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-title" className="font-body text-label-md text-light-primary">
            일정 제목
          </label>
          <input
            id="event-title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예) 청년미사 및 성가대 연습"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        {/* Group Chips (7 Groups) */}
        <fieldset className="flex flex-col gap-1.5">
          <legend className="font-body text-label-md text-light-primary pb-1">소속 단체</legend>
          <div className="flex flex-wrap gap-1.5">
            {GROUPS.map((grp) => {
              const selected = group === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setGroup(grp)}
                  className={`inline-flex items-center px-3 py-1.5 rounded-full border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{grp}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Date & Time Picker Field */}
        <div className="flex flex-col gap-1">
          <span className="font-body text-label-md text-light-primary">날짜 및 시간</span>
          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-sm text-left hover:border-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="inline-flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0" aria-hidden="true">
                calendar_month
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">{formattedDateTime}</span>
            </span>
            <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0" aria-hidden="true">
              {pickerOpen ? 'expand_less' : 'chevron_right'}
            </span>
          </button>

          {pickerOpen && (
            <div className="mt-1.5 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label htmlFor="event-date" className="font-body text-label-sm text-light-on-surface-variant">
                  날짜
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="px-2.5 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="event-time" className="font-body text-label-sm text-light-on-surface-variant">
                  시간
                </label>
                <input
                  id="event-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="px-2.5 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface tabular-nums"
                />
              </div>
            </div>
          )}
        </div>

        {/* Location Input */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-location" className="font-body text-label-md text-light-primary">
            장소
          </label>
          <div className="relative">
            <span
              className="material-symbols-outlined text-title-md text-amber-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              location_on
            </span>
            <input
              id="event-location"
              name="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="장소를 입력해 주세요"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
            />
          </div>
        </div>

        {/* Detailed Notes */}
        <div className="flex flex-col gap-1">
          <label htmlFor="event-memo" className="font-body text-label-md text-light-primary">
            상세 메모
          </label>
          <textarea
            id="event-memo"
            name="memo"
            rows={3}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="준비물, 세부 진행 순서 등 안내할 내용을 적어주세요"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change resize-none"
          />
        </div>

        {error && (
          <p className="font-body text-body-sm text-light-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </SubPageShell>
  );
};
