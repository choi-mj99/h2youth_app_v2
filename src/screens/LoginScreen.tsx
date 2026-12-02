import React, { useState } from 'react';
import { CrossBadgeIcon, KakaoIcon } from '../components/ParishEmblems';
import { useApp } from '../context/AppContext';

export const LoginScreen: React.FC = () => {
  const { goBack, loginWithEmail, loginWithKakao, navigate } = useApp();
  const [email, setEmail] = useState('michael@hwagok2.or.kr');
  const [password, setPassword] = useState('hwagok2026');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('아이디(이메일)와 비밀번호를 입력해 주세요.');
      return;
    }
    setError('');
    loginWithEmail(email);
  };

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="relative min-h-screen w-full max-w-md lg:max-w-lg mx-auto flex flex-col justify-start gap-gutter-lg px-gutter-md lg:px-8 pt-3.5 lg:pt-8 pb-6 bg-light-background">
        <div className="flex flex-col gap-gutter-md">
          <header className="flex items-center">
            <button
              type="button"
              onClick={goBack}
              aria-label="뒤로 가기"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant/50 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </header>

          <div className="flex flex-col gap-gutter-xs px-gutter-xs">
            <CrossBadgeIcon size="md" />
            <h1 className="font-headline text-display-lg-mobile text-light-primary text-balance break-keep mt-1">
              다시 오신 것을
              <br />
              환영합니다
            </h1>
          </div>

          <main className="px-gutter-xs">
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-col gap-1">
                  <label htmlFor="login-email" className="font-body text-label-md text-light-primary">
                    아이디 또는 이메일
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@hwagok2.or.kr"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="login-password" className="font-body text-label-md text-light-primary">
                    비밀번호
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="비밀번호를 입력해 주세요"
                      className="w-full pl-3.5 pr-11 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                      className="absolute inset-y-0 right-0 px-3 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary"
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {showPassword ? 'visibility' : 'visibility_off'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <p className="font-body text-body-sm text-light-error" role="alert">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between pt-0.5">
                <label htmlFor="keep-logged-in" className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    id="keep-logged-in"
                    name="remember"
                    type="checkbox"
                    checked={keepLoggedIn}
                    onChange={(e) => setKeepLoggedIn(e.target.checked)}
                    className="w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">로그인 상태 유지</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>로그인</span>
              </button>
            </form>
          </main>
        </div>

        <footer className="flex flex-col items-center gap-gutter-sm px-gutter-xs pt-1">
          <div className="w-full flex items-center gap-gutter-sm">
            <div className="h-px flex-1 bg-light-outline-variant/60" />
            <span className="font-body text-label-sm text-light-on-surface-variant">또는</span>
            <div className="h-px flex-1 bg-light-outline-variant/60" />
          </div>

          <button
            type="button"
            onClick={loginWithKakao}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-kakao-yellow text-kakao-ink font-body text-label-lg shadow-sm transition-opacity duration-state-change ease-state-change hover:opacity-90 active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <KakaoIcon />
            <span>카카오로 3초 만에 로그인</span>
          </button>

          <div className="flex items-center justify-center gap-1.5 pt-1">
            <span className="font-body text-body-sm text-light-on-surface-variant">처음이신가요?</span>
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-body text-label-md text-light-primary underline underline-offset-4 decoration-light-primary/40 hover:decoration-light-primary transition-colors duration-state-change ease-state-change"
            >
              회원가입
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
