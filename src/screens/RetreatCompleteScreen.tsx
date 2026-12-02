import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const RetreatCompleteScreen: React.FC = () => {
  const { state, navigate, navigateTab, showToast } = useApp();
  const [copied, setCopied] = useState(false);

  const application =
    state.applications.find((a) => a.id === state.latestApplicationId) ?? state.applications[0];

  const handleCopyAccount = () => {
    const raw = application?.bankAccount?.rawNumber ?? '123401-04-567890';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(raw).catch(() => {});
    }
    setCopied(true);
    showToast('계좌번호가 복사되었습니다.');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="relative min-h-screen w-full max-w-md lg:max-w-lg mx-auto flex flex-col justify-between gap-gutter-lg px-gutter-md lg:px-8 pt-10 pb-8 bg-light-background">
        <main className="flex flex-col gap-gutter-md">
          {/* Confirmation Hero */}
          <section aria-label="신청 완료 안내" className="flex flex-col items-center text-center gap-gutter-sm pt-2">
            <span
              className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-secondary-container border border-amber-gold/40"
              aria-hidden="true"
            >
              <span
                className="material-symbols-outlined text-headline-lg text-amber-gold"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
              피정 신청이 완료되었습니다
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty max-w-xs">
              참가비 입금이 확인되면 최종 확정 알림을 보내드릴게요
            </p>
          </section>

          {/* Application Summary Card */}
          <section aria-label="신청 내역 요약">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">행사명</span>
                <span className="font-body text-label-md text-light-primary">
                  {application?.eventTitle ?? '2026 겨울 청년 피정'}
                </span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">신청자</span>
                <span className="font-body text-label-md text-light-primary">
                  {application?.applicantName ?? '최명진 (미카엘)'}
                </span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">일시</span>
                <span className="font-body text-label-md text-light-primary tabular-nums">
                  {application?.dateLabel ?? '1월 16일(토) ~ 17일(일)'}
                </span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">이동 수단</span>
                <span className="font-body text-label-md text-light-primary">
                  {application?.transport ?? '성당 단체 버스'}
                </span>
              </div>
            </article>
          </section>

          {/* Bank Transfer Guide Card */}
          <section aria-label="참가비 입금 안내">
            <article className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-body text-title-md text-light-primary">참가비 입금 안내</h2>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  {application?.feeLabel ?? '30,000원'}
                </span>
              </div>

              <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/40 p-3 flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {application?.bankAccount?.bankAndNumber ?? '국민 123401-04-567890'}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    예금주: {application?.bankAccount?.holder ?? '화곡2동성당 청년연합회'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-label-sm shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? '복사됨' : '계좌 복사'}</span>
                </button>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                입금자명을 이름+세례명(예: 최명진미카엘)으로 적어주시면 빠르게 확인됩니다.
              </p>
            </article>
          </section>
        </main>

        {/* Bottom Action Buttons */}
        <footer className="flex flex-col items-center gap-gutter-sm w-full pt-2">
          <button
            type="button"
            onClick={() => navigateTab('home')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>홈으로 돌아가기</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('my-applications')}
            className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md text-light-on-surface-variant font-body text-label-md transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>신청 내역 확인하기</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
