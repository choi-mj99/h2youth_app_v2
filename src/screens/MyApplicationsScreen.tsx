import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { EventApplication } from '../types';

type FilterTab = 'all' | 'active' | 'past';

export const MyApplicationsScreen: React.FC = () => {
  const { state, goBack, cancelApplication, navigate, showToast } = useApp();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [bankModalApp, setBankModalApp] = useState<EventApplication | null>(null);
  const [cancelTargetApp, setCancelTargetApp] = useState<EventApplication | null>(null);
  const [copied, setCopied] = useState(false);

  const activeApps = state.applications.filter((a) => a.category === 'active');
  const pastApps = state.applications.filter((a) => a.category === 'past');

  const showActive = filter === 'all' || filter === 'active';
  const showPast = filter === 'all' || filter === 'past';

  const handleCopy = (rawNumber: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(rawNumber).catch(() => {});
    }
    setCopied(true);
    showToast('계좌번호가 복사되었습니다.');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <SubPageShell title="내가 신청한 행사" onBack={goBack}>
      {/* Filter Chips */}
      <div role="tablist" aria-label="신청 상태 필터" className="flex items-center gap-gutter-sm">
        {[
          { id: 'all' as FilterTab, label: '전체', count: state.applications.length },
          { id: 'active' as FilterTab, label: '예정', count: activeApps.length },
          { id: 'past' as FilterTab, label: '완료', count: pastApps.length },
        ].map((tab) => {
          const selected = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full font-body text-label-md transition-colors duration-state-change ease-state-change ${
                selected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-label-sm tabular-nums">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* Upcoming Applications */}
      {showActive && (
        <section aria-labelledby="upcoming-events-heading" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h1 id="upcoming-events-heading" className="font-headline text-title-md text-light-primary">
              예정된 신청 행사
            </h1>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {activeApps.length}건
            </span>
          </div>

          {activeApps.length > 0 ? (
            <div className="grid grid-cols-1 gap-gutter-sm">
              {activeApps.map((app) => (
                <article
                  key={app.id}
                  className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-3.5 flex flex-col gap-2.5"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <div className="flex items-center gap-gutter-sm">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full font-body text-label-sm ${
                            app.status === 'payment_pending'
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-primary text-light-on-primary'
                          }`}
                        >
                          {app.status === 'payment_pending' ? '입금 대기' : '신청 확정'}
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          신청일 {app.appliedDate}
                        </span>
                      </div>
                      <h2 className="font-body text-title-md text-light-primary text-pretty pt-1">
                        {app.eventTitle}
                      </h2>
                    </div>
                    <span className="material-symbols-outlined text-title-lg text-amber-gold shrink-0" aria-hidden="true">
                      {app.icon}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 text-light-on-surface-variant">
                    <p className="font-body text-body-sm flex items-center gap-1.5 tabular-nums">
                      <span className="material-symbols-outlined text-body-md text-amber-gold" aria-hidden="true">
                        {app.fee > 0 ? 'calendar_today' : 'schedule'}
                      </span>
                      <span>
                        {app.dateLabel} · {app.locationLabel}
                      </span>
                    </p>
                    <p className="font-body text-body-sm flex items-center gap-1.5 tabular-nums">
                      <span className="material-symbols-outlined text-body-md text-amber-gold" aria-hidden="true">
                        {app.fee > 0 ? 'directions_bus' : 'group'}
                      </span>
                      <span>
                        {app.fee > 0
                          ? `${app.transport} · 참가비 ${app.feeLabel}`
                          : '청년회 다과 나눔 참석 · 참가비 무료'}
                      </span>
                    </p>
                  </div>

                  {app.status === 'payment_pending' && (
                    <div className="flex items-center justify-end gap-gutter-sm pt-1 border-t border-light-outline-variant/30">
                      <button
                        type="button"
                        onClick={() => setCancelTargetApp(app)}
                        className="px-3 py-1.5 rounded-md text-light-on-surface-variant font-body text-label-md hover:text-light-error transition-colors duration-state-change ease-state-change"
                      >
                        신청 취소
                      </button>
                      {app.bankAccount && (
                        <button
                          type="button"
                          onClick={() => setBankModalApp(app)}
                          className="px-3 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant/60 text-light-primary font-body text-label-md hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
                        >
                          입금 계좌 보기
                        </button>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-5 text-center flex flex-col items-center gap-2">
              <p className="font-body text-body-sm text-light-on-surface-variant">예정된 신청 행사가 없습니다.</p>
              <button
                type="button"
                onClick={() => navigate('notice-detail', { noticeId: 'notice-1' })}
                className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary font-body text-label-sm hover:bg-light-primary-container transition-colors"
              >
                겨울 청년 피정 안내 보기
              </button>
            </div>
          )}
        </section>
      )}

      {/* Past Completed Applications */}
      {showPast && (
        <section aria-labelledby="past-events-heading" className="flex flex-col gap-gutter-sm pt-1">
          <div className="flex items-center justify-between">
            <h2 id="past-events-heading" className="font-headline text-title-md text-light-primary">
              지난 행사
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {pastApps.length}건
            </span>
          </div>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {pastApps.map((app) => (
              <article
                key={app.id}
                className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-3.5 flex items-center justify-between gap-gutter-sm"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-body text-label-sm">
                      참여 완료
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {app.appliedDate}
                    </span>
                  </div>
                  <h3 className="font-body text-title-md text-light-primary text-pretty">{app.eventTitle}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {app.dateLabel} · {app.locationLabel}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Bank Account Modal */}
      {bankModalApp && bankModalApp.bankAccount && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={() => setBankModalApp(null)}
          role="dialog"
          aria-modal="true"
          aria-label="입금 계좌 안내"
        >
          <div
            className="w-full max-w-sm rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-5 flex flex-col gap-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-primary">참가비 입금 계좌</h2>
              <button
                type="button"
                onClick={() => setBankModalApp(null)}
                aria-label="닫기"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-3.5 flex items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {bankModalApp.bankAccount.bankAndNumber}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  예금주: {bankModalApp.bankAccount.holder}
                </span>
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  입금액: {bankModalApp.feeLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(bankModalApp.bankAccount!.rawNumber)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-body text-label-sm shrink-0 hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? '복사됨' : '복사'}</span>
              </button>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              입금자명을 이름+세례명(예: 최명진미카엘)으로 적어주시면 빠르게 확인됩니다.
            </p>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {cancelTargetApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
          onClick={() => setCancelTargetApp(null)}
          role="dialog"
          aria-modal="true"
          aria-label="신청 취소 확인"
        >
          <div
            className="w-full max-w-sm rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-5 flex flex-col gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-title-lg text-light-primary">신청을 취소하시겠습니까?</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                '{cancelTargetApp.eventTitle}' 참가 신청 내역이 삭제됩니다.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCancelTargetApp(null)}
                className="py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-label-md hover:bg-light-surface-container"
              >
                돌아가기
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelApplication(cancelTargetApp.id);
                  setCancelTargetApp(null);
                }}
                className="py-2.5 rounded-lg bg-light-error text-light-on-error font-body text-label-md hover:opacity-90"
              >
                신청 취소하기
              </button>
            </div>
          </div>
        </div>
      )}
    </SubPageShell>
  );
};
