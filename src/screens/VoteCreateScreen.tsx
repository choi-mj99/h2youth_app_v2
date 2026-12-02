import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

const TARGET_AUDIENCES = ['전체 청년회', '임원진', '전례단', '성가대'];

const DEADLINE_PRESETS = [
  { display: '2026.12.06 (일) 오후 11:59', badge: '마감 D-3', dateLabel: '2026.12.06 마감' },
  { display: '2026.12.09 (수) 오후 11:59', badge: '마감 D-6', dateLabel: '2026.12.09 마감' },
  { display: '2026.12.13 (일) 오후 11:59', badge: '마감 D-10', dateLabel: '2026.12.13 마감' },
];

export const VoteCreateScreen: React.FC = () => {
  const { goBack, createPoll, showToast } = useApp();

  const [title, setTitle] = useState('2026 겨울 청년 피정 날짜 투표');
  const [options, setOptions] = useState<string[]>([
    '1월 16일(토) ~ 17일(일)',
    '1월 23일(토) ~ 24일(일)',
    '1월 30일(토) ~ 31일(일)',
  ]);
  const [deadlineIdx, setDeadlineIdx] = useState(0);
  const [deadlineMenuOpen, setDeadlineMenuOpen] = useState(false);
  const [targetGroup, setTargetGroup] = useState('전체 청년회');
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(true);

  const handleOptionChange = (idx: number, val: string) => {
    setOptions((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleAddOption = () => {
    if (options.length >= 6) {
      showToast('선택지는 최대 6개까지 추가할 수 있습니다.');
      return;
    }
    setOptions((prev) => [...prev, '']);
  };

  const handleRemoveOption = (idx: number) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('투표 제목을 입력해 주세요.');
      return;
    }
    const validOptions = options.map((o) => o.trim()).filter(Boolean);
    if (validOptions.length < 2) {
      showToast('선택지를 2개 이상 입력해 주세요.');
      return;
    }

    const chosenDeadline = DEADLINE_PRESETS[deadlineIdx];
    createPoll({
      title,
      options: validOptions,
      deadlineLabel: chosenDeadline.badge,
      deadlineDateLabel: chosenDeadline.dateLabel,
      targetGroup,
      allowMultiple,
      isAnonymous,
    });
  };

  return (
    <SubPageShell
      title="새 투표 만들기"
      backIcon="close"
      onBack={goBack}
      rightAction={
        <button
          type="submit"
          form="vote-add-form"
          className="inline-flex items-center justify-center px-2 py-1 rounded-md text-light-primary font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>등록</span>
        </button>
      }
      bottomBar={
        <button
          type="submit"
          form="vote-add-form"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>투표 등록하기</span>
        </button>
      }
    >
      <form id="vote-add-form" onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        {/* Poll Title */}
        <div className="flex flex-col gap-1">
          <label htmlFor="vote-title" className="font-body text-label-md text-light-primary">
            투표 제목
          </label>
          <input
            id="vote-title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="투표 제목을 입력해 주세요"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        {/* Poll Options (3+ inputs + '+ 선택지 추가') */}
        <fieldset className="flex flex-col gap-1.5">
          <legend className="font-body text-label-md text-light-primary pb-1">선택지 목록</legend>
          <div className="flex flex-col gap-2">
            {options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <input
                  type="text"
                  aria-label={`선택지 ${idx + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  placeholder={`선택지 ${idx + 1}`}
                  className="flex-1 px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(idx)}
                    aria-label={`선택지 ${idx + 1} 삭제`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={handleAddOption}
            className="w-full mt-0.5 py-2 rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-low text-light-primary font-body text-label-md inline-flex items-center justify-center gap-1 hover:bg-light-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-md text-amber-gold" aria-hidden="true">
              add
            </span>
            <span>선택지 추가</span>
          </button>
        </fieldset>

        {/* Deadline Field */}
        <div className="flex flex-col gap-1">
          <span className="font-body text-label-md text-light-primary">마감일시</span>
          <button
            type="button"
            onClick={() => setDeadlineMenuOpen((prev) => !prev)}
            aria-expanded={deadlineMenuOpen}
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-between gap-gutter-sm text-left hover:border-light-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="inline-flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0" aria-hidden="true">
                schedule
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                {DEADLINE_PRESETS[deadlineIdx].display}
              </span>
            </span>
            <span
              className={`material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 transition-transform ${
                deadlineMenuOpen ? 'rotate-90' : ''
              }`}
              aria-hidden="true"
            >
              chevron_right
            </span>
          </button>

          {deadlineMenuOpen && (
            <div className="mt-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 p-1.5 flex flex-col gap-1">
              {DEADLINE_PRESETS.map((preset, idx) => (
                <button
                  key={preset.display}
                  type="button"
                  onClick={() => {
                    setDeadlineIdx(idx);
                    setDeadlineMenuOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-md text-left font-body text-label-md flex items-center justify-between transition-colors ${
                    deadlineIdx === idx
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <span className="tabular-nums">{preset.display}</span>
                  <span className="text-label-sm opacity-85">{preset.badge}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Target Audience Chips */}
        <fieldset className="flex flex-col gap-1.5">
          <legend className="font-body text-label-md text-light-primary pb-1">대상 선택</legend>
          <div className="flex flex-wrap gap-1.5">
            {TARGET_AUDIENCES.map((audience) => {
              const selected = targetGroup === audience;
              return (
                <button
                  key={audience}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTargetGroup(audience)}
                  className={`inline-flex items-center px-3 py-1.5 rounded-full border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{audience}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Toggle Switches Card */}
        <section
          aria-label="투표 설정"
          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/60 px-3.5 py-1 flex flex-col"
        >
          {/* Multiple Choice Toggle */}
          <div className="flex items-center justify-between py-2.5">
            <span id="label-multi-choice" className="font-body text-body-md text-light-primary">
              복수 선택 허용
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={allowMultiple}
              aria-labelledby="label-multi-choice"
              onClick={() => setAllowMultiple((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                allowMultiple ? 'bg-light-primary' : 'bg-light-outline-variant'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-light-surface-container-lowest shadow transition-transform duration-state-change ease-state-change ${
                  allowMultiple ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />

          {/* Anonymous Vote Toggle */}
          <div className="flex items-center justify-between py-2.5">
            <span id="label-anonymous" className="font-body text-body-md text-light-primary">
              익명 투표
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnonymous}
              aria-labelledby="label-anonymous"
              onClick={() => setIsAnonymous((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                isAnonymous ? 'bg-light-primary' : 'bg-light-outline-variant'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-light-surface-container-lowest shadow transition-transform duration-state-change ease-state-change ${
                  isAnonymous ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>
      </form>
    </SubPageShell>
  );
};
