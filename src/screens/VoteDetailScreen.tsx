import React from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const VoteDetailScreen: React.FC = () => {
  const { state, goBack, navigateTab } = useApp();
  const poll =
    state.polls.find((p) => p.id === state.selectedPollId) ??
    state.polls.find((p) => p.isClosed) ??
    state.polls[0];

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  const rankedOptions = [...poll.options].sort((a, b) => b.votes - a.votes);

  return (
    <SubPageShell
      title="투표 상세"
      onBack={goBack}
      bottomBar={
        <button
          type="button"
          onClick={() => navigateTab('vote')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>투표 목록으로 돌아가기</span>
        </button>
      }
    >
      {/* Poll Header Info */}
      <section aria-label="투표 개요" className="flex flex-col gap-2">
        <div>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-body text-label-sm tabular-nums ${
              poll.isClosed
                ? 'bg-light-surface-container-highest text-light-on-surface-variant'
                : 'bg-light-secondary-container text-light-on-secondary-container'
            }`}
          >
            {poll.isClosed
              ? `종료됨 · ${poll.deadlineDateLabel ?? '마감 완료'}`
              : `${poll.deadlineLabel} · ${poll.deadlineDateLabel ?? '진행 중'}`}
          </span>
        </div>

        <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
          {poll.title}
        </h1>

        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          총 {poll.totalParticipants}명 참여 · {poll.allowMultiple ? '복수 선택 허용' : '단일 선택'}
          {poll.isAnonymous ? ' · 익명 투표' : ''}
        </p>
      </section>

      {/* Vote Results Ranking Cards */}
      <section aria-labelledby="ranking-heading" className="flex flex-col gap-gutter-sm">
        <h2 id="ranking-heading" className="font-body text-title-md text-light-primary">
          득표 순위
        </h2>

        <div className="flex flex-col gap-3">
          {rankedOptions.map((opt, idx) => {
            const rank = idx + 1;
            const isFirst = rank === 1 && opt.votes > 0;
            const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;

            return (
              <article
                key={opt.id}
                className={`rounded-xl bg-light-surface-container-lowest p-gutter-md flex flex-col gap-2.5 ${
                  isFirst
                    ? 'border border-amber-gold/70 shadow-sm'
                    : 'border border-light-outline-variant/50'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    {isFirst ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm shrink-0">
                        <span
                          className="material-symbols-outlined text-body-sm text-amber-gold"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          workspace_premium
                        </span>
                        <span>1위</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-body text-label-sm shrink-0">
                        {rank}위
                      </span>
                    )}
                    <h3 className="font-body text-title-md text-light-primary">{opt.label}</h3>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {isFirst ? '최다 득표' : '득표 수'}
                  </span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isFirst ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {opt.votes}표 / {pct}%
                  </span>
                </div>

                <div
                  className={`w-full h-2 rounded-full overflow-hidden ${
                    isFirst ? 'bg-light-surface-container-highest' : 'bg-light-surface-container'
                  }`}
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${rank}위 ${opt.label} 득표율 ${pct}%`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isFirst ? 'bg-amber-gold' : 'bg-light-primary'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SubPageShell>
  );
};
