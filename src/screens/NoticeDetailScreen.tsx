import React from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const NoticeDetailScreen: React.FC = () => {
  const { state, goBack, navigate, showToast } = useApp();
  const notice = state.notices.find((n) => n.id === state.selectedNoticeId) ?? state.notices[0];

  return (
    <SubPageShell
      title="공지사항"
      onBack={goBack}
      bottomBar={
        notice.ctaLabel ? (
          <button
            type="button"
            onClick={() => navigate('retreat-apply')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>{notice.ctaLabel}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              showToast('담당자에게 문의 안내를 확인했습니다.');
              goBack();
            }}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>확인했습니다</span>
          </button>
        )
      }
    >
      <article className="flex flex-col gap-gutter-md pt-2">
        <header className="flex flex-col gap-gutter-sm">
          <div className="flex items-center">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-body text-label-sm ${
                notice.badge === '중요'
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : notice.badge === '모집'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-primary'
              }`}
            >
              {notice.badge}
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
            {notice.title}
          </h1>

          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {notice.author} · {notice.fullDate} · 조회 {notice.views}
          </p>
        </header>

        <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/50" />

        {notice.summary && (
          <section
            aria-label="핵심 정보 요약"
            className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0" aria-hidden="true">
                calendar_today
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant w-12 shrink-0">일시</span>
              <span className="font-body text-label-md text-light-primary tabular-nums">{notice.summary.dateLabel}</span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0" aria-hidden="true">
                location_on
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant w-12 shrink-0">장소</span>
              <span className="font-body text-label-md text-light-primary">{notice.summary.location}</span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0" aria-hidden="true">
                payments
              </span>
              <span className="font-body text-label-md text-light-on-surface-variant w-12 shrink-0">참가비</span>
              <span className="font-body text-label-md text-light-primary tabular-nums">{notice.summary.fee}</span>
            </div>
          </section>
        )}

        <section aria-label="공지 본문" className="flex flex-col gap-gutter-sm pt-gutter-xs">
          {notice.paragraphs.map((p, idx) => (
            <p key={idx} className="font-body text-body-md text-light-on-surface text-pretty">
              {p}
            </p>
          ))}
        </section>

        {notice.timetable && (
          <section
            aria-label="피정 세부 일정"
            className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md flex flex-col gap-2.5"
          >
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-title-md text-amber-gold" aria-hidden="true">
                schedule
              </span>
              <h2 className="font-body text-title-md text-light-primary">피정 세부 일정</h2>
            </div>

            <div className="flex flex-col gap-2">
              {notice.timetable.map((row, idx) => (
                <React.Fragment key={row.dayBadge}>
                  {idx > 0 && <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />}
                  <div className="flex items-start gap-gutter-sm">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full font-body text-label-sm shrink-0 ${
                        row.primaryBadge
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-secondary-container text-light-on-secondary-container'
                      }`}
                    >
                      {row.dayBadge}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface tabular-nums text-pretty">
                      {row.schedule}
                    </p>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </section>
        )}

        <div className="flex items-center gap-1.5 px-gutter-xs">
          <span className="material-symbols-outlined text-body-md text-amber-gold shrink-0" aria-hidden="true">
            call
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{notice.contact}</p>
        </div>
      </article>
    </SubPageShell>
  );
};
