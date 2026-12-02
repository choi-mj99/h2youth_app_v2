import React, { useState } from 'react';
import { CrossBadgeIcon, KakaoIcon, SanctuaryArchMotif } from '../components/ParishEmblems';
import { useApp } from '../context/AppContext';

const SLIDES = [
  {
    headline: ['함께 걷는 신앙,', '이어지는 우리'],
    body: ['공지부터 미사·행사 일정, 청년회 투표까지', '한곳에서 확인하세요'],
    tags: ['공지사항', '미사·행사 일정', '청년회 투표'],
  },
  {
    headline: ['한눈에 보는', '본당 청년 일정'],
    body: ['청년미사, 성가대 연습, 피정 일정을', '캘린더로 편하게 확인하고 참석을 알려주세요'],
    tags: ['월간 캘린더', '참석 여부 확인', '일정 알림'],
  },
  {
    headline: ['6개 단체가 함께', '만들어가는 공동체'],
    body: ['전례단, 성가대, 성서모임, 갓앤미, 교사회까지', '내 소속 단체의 소식을 빠르게 받아보세요'],
    tags: ['전례단 · 성가대', '성서모임 · 갓앤미', '교사회 · 임원진'],
  },
];

export const OnboardingScreen: React.FC = () => {
  const { loginWithKakao, browseAsGuest, navigate } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);
  const current = SLIDES[slideIdx];

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background flex flex-col justify-center">
      <div className="relative min-h-screen lg:min-h-[680px] w-full max-w-md lg:max-w-4xl mx-auto flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 justify-center gap-section px-page-margin lg:px-10 pt-10 pb-16 lg:py-12 bg-light-background overflow-hidden">
        {/* Subtle warm sanctuary arch motif in background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 lg:inset-x-auto lg:left-6 top-12 lg:top-1/2 lg:-translate-y-1/2 flex justify-center opacity-50"
        >
          <SanctuaryArchMotif />
        </div>

        {/* Left / Center Brand & Welcome Hero */}
        <div className="relative z-10 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-md">
          <header className="flex items-center justify-center lg:justify-start gap-gutter-sm">
            <CrossBadgeIcon size="sm" />
            <span className="font-body text-label-md text-light-primary tracking-tight">
              화곡2동성당 청년연합회
            </span>
          </header>

          <div className="flex flex-col items-center lg:items-start gap-gutter-md py-gutter-sm">
            {/* Warm Amber Gold Focal Emblem */}
            <div
              aria-hidden="true"
              className="flex items-center justify-center w-14 h-14 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-sm"
            >
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 3.5V24.5" stroke="#002046" strokeWidth="2" strokeLinecap="round" />
                <path d="M7.5 10.5H20.5" stroke="#002046" strokeWidth="2" strokeLinecap="round" />
                <circle cx="14" cy="10.5" r="2.25" fill="#D99B26" />
              </svg>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-gutter-md">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                {current.headline[0]}
                <br />
                {current.headline[1]}
              </h1>

              <div aria-hidden="true" className="w-8 h-0.5 rounded-full bg-amber-gold/70" />

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xs lg:max-w-md">
                {current.body[0]}
                <br />
                {current.body[1]}
              </p>
            </div>

            {/* Concise Keyword Tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-gutter-sm pt-gutter-xs">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-primary font-body text-label-sm shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Interactive 3-Dot Page Indicator */}
            <div className="flex items-center justify-center gap-1.5 pt-gutter-xs" role="tablist" aria-label="소개 슬라이드">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.headline[0]}
                  type="button"
                  role="tab"
                  aria-selected={slideIdx === idx}
                  aria-label={`${idx + 1}번째 소개 보기`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-state-change ease-state-change ${
                    slideIdx === idx ? 'w-5 bg-amber-gold' : 'w-2.5 bg-light-outline-variant hover:bg-amber-gold/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right / Bottom Action Card */}
        <footer className="relative z-10 lg:col-span-5 flex flex-col items-center gap-gutter-sm w-full lg:p-6 lg:rounded-xl lg:bg-light-surface-container-lowest lg:border lg:border-light-outline-variant/40 lg:shadow-sm">
          <div className="hidden lg:flex flex-col gap-1 w-full pb-2 text-left">
            <h2 className="font-headline text-title-lg text-light-primary">청년회 시작하기</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              간편 로그인 후 행사 신청과 투표에 바로 참여해 보세요.
            </p>
          </div>

          <button
            type="button"
            onClick={loginWithKakao}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-lg bg-kakao-yellow text-kakao-ink font-body text-label-lg shadow-sm transition-opacity duration-state-change ease-state-change hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <KakaoIcon />
            <span>카카오로 시작하기</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('login')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-body text-label-md hover:bg-light-surface-container-low transition-colors"
          >
            <span>이메일로 로그인</span>
          </button>

          <button
            type="button"
            onClick={browseAsGuest}
            className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md text-light-on-surface-variant font-body text-label-md transition-colors duration-state-change ease-state-change hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="underline underline-offset-4 decoration-light-outline-variant">둘러보기</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
