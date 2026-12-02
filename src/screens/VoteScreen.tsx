import React, { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { PollItem } from '../types';

export const VoteScreen: React.FC = () => {
  const { state, castPollVote, navigate, showToast } = useApp();

  const activePolls = state.polls.filter((p) => !p.isClosed);
  const closedPolls = state.polls.filter((p) => p.isClosed);

  const [drafts, setDrafts] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const initial: Record<string, string[]> = {};
    state.polls.forEach((poll) => {
      if (poll.selectedOptionIds?.length) {
        initial[poll.id] = poll.selectedOptionIds;
      } else if (poll.selectedOptionId) {
        initial[poll.id] = [poll.selectedOptionId];
      } else {
        initial[poll.id] = [];
      }
    });
    setDrafts(initial);
  }, [state.polls]);

  const handleToggleDraft = (poll: PollItem, optionId: string) => {
    setDrafts((prev) => {
      const current = prev[poll.id] ?? [];
      if (poll.allowMultiple) {
        const exists = current.includes(optionId);
        return {
          ...prev,
          [poll.id]: exists ? current.filter((id) => id !== optionId) : [...current, optionId],
        };
      }
      return {
        ...prev,
        [poll.id]: [optionId],
      };
    });
  };

  const handleSubmitVote = (poll: PollItem) => {
    const chosen = drafts[poll.id] ?? [];
    if (chosen.length === 0) {
      showToast('선택지를 먼저 골라주세요.');
      return;
    }
    castPollVote(poll.id, chosen);
  };

  return (
    <AppShell>
      <div className="flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:gap-6 items-start">
        {/* Active Polls Section */}
        <section aria-labelledby="active-poll-heading" className="w-full lg:col-span-7 flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h1 id="active-poll-heading" className="font-headline text-title-lg text-light-primary">
              진행 중인 투표
            </h1>
            <button
              type="button"
              onClick={() => navigate('vote-create')}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add
              </span>
              <span>새 투표</span>
            </button>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {activePolls.map((poll) => {
              const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
              const selectedIds = drafts[poll.id] ?? [];

              return (
                <article
                  key={poll.id}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-gutter-md flex flex-col gap-gutter-sm shadow-sm"
                >
                  {/* Poll Status & Participants */}
                  <header className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-gutter-sm flex-wrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm tabular-nums">
                          {poll.deadlineLabel}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {poll.totalParticipants}명 참여 중
                        </span>
                        {poll.allowMultiple && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-body text-label-sm">
                            복수 선택
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate('vote-detail', { pollId: poll.id })}
                        className="inline-flex items-center gap-0.5 font-body text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors shrink-0"
                      >
                        <span>현황 보기</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          chevron_right
                        </span>
                      </button>
                    </div>

                    <h2 className="font-headline text-headline-md text-light-primary text-balance break-keep">
                      {poll.title}
                    </h2>
                  </header>

                  {/* Poll Options with Progress Bars */}
                  <div
                    className="flex flex-col gap-2"
                    role={poll.allowMultiple ? 'group' : 'radiogroup'}
                    aria-label={`${poll.title} 선택지`}
                  >
                    {poll.options.map((opt) => {
                      const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                      const isSelected = selectedIds.includes(opt.id);

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role={poll.allowMultiple ? 'checkbox' : 'radio'}
                          aria-checked={isSelected}
                          onClick={() => handleToggleDraft(poll, opt.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border flex flex-col gap-1.5 transition-colors duration-state-change ease-state-change ${
                            isSelected
                              ? 'bg-light-surface-container-low border-light-primary'
                              : 'bg-light-surface-container-lowest border-light-outline-variant/50 hover:bg-light-surface-container-low'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-gutter-sm">
                            <div className="flex items-center gap-gutter-xs min-w-0">
                              <span
                                className={`material-symbols-outlined text-title-md shrink-0 ${
                                  isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                                }`}
                                style={{ fontVariationSettings: isSelected ? "'FILL' 1" : "'FILL' 0" }}
                                aria-hidden="true"
                              >
                                {isSelected
                                  ? poll.allowMultiple
                                    ? 'check_box'
                                    : 'check_circle'
                                  : poll.allowMultiple
                                    ? 'check_box_outline_blank'
                                    : 'radio_button_unchecked'}
                              </span>
                              <span
                                className={`font-body text-body-md tabular-nums ${
                                  isSelected ? 'text-light-primary font-medium' : 'text-light-on-surface'
                                }`}
                              >
                                {opt.label}
                              </span>
                            </div>
                            <span
                              className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                                isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                              }`}
                            >
                              {pct}%
                            </span>
                          </div>
                          <div
                            className={`w-full h-1.5 rounded-full overflow-hidden ${
                              isSelected ? 'bg-light-surface-container-highest' : 'bg-light-surface-container'
                            }`}
                          >
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isSelected ? 'bg-amber-gold' : 'bg-light-primary'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Primary Vote Action Button */}
                  <footer className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleSubmitVote(poll)}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                    >
                      <span>투표하기</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Closed Polls Section */}
        <section aria-labelledby="closed-poll-heading" className="w-full lg:col-span-5 flex flex-col gap-gutter-sm">
          <h2 id="closed-poll-heading" className="font-headline text-title-lg text-light-primary">
            종료된 투표
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {closedPolls.map((poll) => {
              const winner = [...poll.options].sort((a, b) => b.votes - a.votes)[0];

              return (
                <button
                  key={poll.id}
                  type="button"
                  onClick={() => navigate('vote-detail', { pollId: poll.id })}
                  className="w-full p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container-highest text-light-on-surface-variant font-body text-label-sm">
                        종료
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {poll.totalParticipants}명 참여
                      </span>
                    </div>
                    <h3 className="font-body text-title-md text-light-primary text-pretty">
                      {poll.title} (완료)
                    </h3>
                    {winner && (
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        최다 득표: {winner.label}
                      </p>
                    )}
                  </div>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Mobile Floating Action Button (+ 새 투표) */}
      <div className="lg:hidden fixed bottom-20 inset-x-0 z-20 max-w-md mx-auto px-gutter-md flex justify-end pointer-events-none">
        <button
          type="button"
          onClick={() => navigate('vote-create')}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg shadow-md transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>새 투표</span>
        </button>
      </div>
    </AppShell>
  );
};
