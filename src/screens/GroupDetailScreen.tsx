import React, { useEffect, useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const GroupDetailScreen: React.FC = () => {
  const { state, groups, goBack, navigate } = useApp();
  const group = groups.find((g) => g.id === state.selectedGroupId) ?? groups[3];
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [group.id]);

  return (
    <SubPageShell
      title="단체 상세"
      onBack={goBack}
      bottomBar={
        <button
          type="button"
          onClick={() => navigate('group-inquiry', { groupId: group.id })}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>가입 및 문의하기</span>
        </button>
      }
    >
      {/* Group Identity Header */}
      <section aria-labelledby="group-title-heading" className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">
            청년연합회 소속 단체
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            활동 인원 {group.memberCount}명
          </span>
        </div>

        <h1 id="group-title-heading" className="font-headline text-headline-lg-mobile text-light-primary mt-0.5">
          {group.name}
        </h1>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{group.tagline}</p>
      </section>

      {/* Group Activity Photo (16:9) with resilient fallback */}
      <figure className="relative overflow-hidden rounded-xl border border-light-outline-variant/40 bg-light-surface-container-low aspect-video">
        {group.photoUrl && !imgError ? (
          <img
            src={group.photoUrl}
            alt={`화곡2동성당 ${group.name} 활동 모습`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-light-primary via-light-primary-container to-light-primary flex flex-col items-center justify-center gap-2.5 p-6 text-center relative">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-15 flex items-center justify-center">
              <svg width="200" height="140" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M40 140V68C40 34.8629 66.8629 8 100 8C133.137 8 160 34.8629 160 68V140"
                  stroke="#D99B26"
                  strokeWidth="1.5"
                />
                <path d="M100 32V98" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M74 56H126" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-primary-container border border-amber-gold/40 text-amber-gold">
              <span className="material-symbols-outlined text-headline-md">{group.icon}</span>
            </span>
            <p className="relative z-10 font-headline text-title-md text-light-on-primary max-w-xs text-balance break-keep">
              {group.description}
            </p>
          </div>
        )}
        <figcaption className="absolute right-2.5 bottom-2.5 inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-primary/85 text-light-on-primary font-body text-label-sm">
          {group.photoCaption ?? '활동 사진'}
        </figcaption>
      </figure>

      {/* Meeting Guide Summary Box */}
      <section
        aria-labelledby="meeting-guide-heading"
        className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-3 flex flex-col gap-2"
      >
        <h2 id="meeting-guide-heading" className="font-headline text-title-md text-light-primary">
          모임 안내
        </h2>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              calendar_today
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">일시</span>
            <span className="font-body text-label-md text-light-primary tabular-nums">{group.meetingSchedule}</span>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />

          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">장소</span>
            <span className="font-body text-label-md text-light-primary">{group.location}</span>
          </div>

          <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />

          <div className="flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5" aria-hidden="true">
              group
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant w-10 shrink-0">대상</span>
            <span className="font-body text-label-md text-light-primary text-pretty">{group.target}</span>
          </div>
        </div>
      </section>

      {/* Key Activities (3 items) */}
      <section
        aria-labelledby="activities-heading"
        className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-3 flex flex-col gap-2"
      >
        <h2 id="activities-heading" className="font-headline text-title-md text-light-primary">
          주요 활동
        </h2>

        <ul className="flex flex-col gap-1.5">
          {group.activities.map((activity, idx) => (
            <li key={idx} className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-amber-gold shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {activity.icon}
              </span>
              <span className="font-body text-body-sm text-light-on-surface text-pretty">{activity.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Leader Card */}
      <section aria-label="임원 소개">
        <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-3 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary-container border border-amber-gold/30 text-light-primary shrink-0"
              aria-hidden="true"
            >
              <span className="material-symbols-outlined text-title-lg text-amber-gold">person</span>
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-body text-label-sm text-light-on-surface-variant">임원 소개</span>
              <p className="font-body text-title-md text-light-primary">{group.leaderTitle}</p>
            </div>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-body text-label-sm shrink-0">
            {group.name}
          </span>
        </article>
      </section>
    </SubPageShell>
  );
};
