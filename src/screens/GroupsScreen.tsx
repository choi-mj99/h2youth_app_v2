import React from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const GroupsScreen: React.FC = () => {
  const { groups, navigate } = useApp();

  return (
    <AppShell>
      {/* Introduction Banner Card */}
      <section aria-labelledby="intro-banner-heading" className="flex flex-col gap-gutter-sm">
        <article className="relative overflow-hidden rounded-xl bg-light-primary text-light-on-primary p-gutter-md lg:p-6 flex flex-col gap-gutter-sm shadow-sm">
          {/* Subtle decorative arch accent */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-10 opacity-15">
            <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M25 140V65C25 40.1472 45.1472 20 70 20C94.8528 20 115 40.1472 115 65V140"
                stroke="#D99B26"
                strokeWidth="1.5"
              />
              <path d="M70 42V92" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M52 60H88" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="relative z-10 flex items-center">
            <span
              id="intro-banner-heading"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-primary-container text-amber-gold font-body text-label-sm border border-amber-gold/30"
            >
              <span
                className="material-symbols-outlined text-body-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                church
              </span>
              <span>화곡2동성당 청년연합회 소개</span>
            </span>
          </div>

          <p className="relative z-10 font-headline text-headline-md lg:text-headline-lg-mobile text-light-on-primary text-pretty break-keep max-w-2xl">
            신앙 안에서 서로의 빛이 되는 화곡2동 청년들의 공동체입니다
          </p>
        </article>
      </section>

      {/* Affiliated Groups 2-Column x 3-Row Grid */}
      <section aria-labelledby="groups-grid-heading" className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h1 id="groups-grid-heading" className="font-headline text-title-lg text-light-primary">
            소속 분과 · 단체
          </h1>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm tabular-nums">
            {groups.length}개 단체
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 items-stretch gap-gutter-sm lg:gap-4">
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => navigate('group-detail', { groupId: group.id })}
              className="h-full p-3 lg:p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex flex-col justify-between gap-2 text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:border-amber-gold/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <div className="w-full flex items-center justify-between">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 lg:w-8 lg:h-8 rounded-md bg-light-secondary-container text-light-on-secondary-container"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-body-lg">{group.icon}</span>
                </span>
                <span className="material-symbols-outlined text-body-lg text-light-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <h2 className="font-body text-title-md text-light-primary">{group.name}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty break-keep">
                  {group.shortDescription}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
};
