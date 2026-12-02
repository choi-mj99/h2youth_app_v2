import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { MemberRole, ParishGroupId } from '../types';

const SIGNUP_GROUPS: Array<Exclude<ParishGroupId, '전체'>> = [
  '임원진',
  '전례단',
  '성가대',
  '성서모임',
  '갓앤미',
  '교사회',
];

export const SignupScreen: React.FC = () => {
  const { goBack, registerMember } = useApp();
  const [name, setName] = useState('');
  const [baptismalName, setBaptismalName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<ParishGroupId[]>(['전례단']);
  const [role, setRole] = useState<MemberRole>('member');
  const [error, setError] = useState('');

  const toggleGroup = (group: ParishGroupId) => {
    setSelectedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('이름을 입력해 주세요.');
      return;
    }
    if (!phone.trim()) {
      setError('휴대폰번호를 입력해 주세요.');
      return;
    }
    if (password.length < 4) {
      setError('비밀번호를 입력해 주세요.');
      return;
    }
    setError('');
    registerMember({
      name: name.trim(),
      baptismalName: baptismalName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'member@hwagok2.or.kr',
      groups: selectedGroups.length ? selectedGroups : ['전례단'],
      role,
    });
  };

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="relative min-h-screen w-full max-w-md lg:max-w-lg mx-auto flex flex-col justify-between gap-gutter-md px-gutter-md lg:px-8 pt-3 lg:pt-8 pb-5 bg-light-background">
        <div className="flex flex-col gap-3">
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

          <div className="flex flex-col gap-0.5 px-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
              청년회 가입을 환영합니다
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              기본 정보를 입력하고 소속 단체를 선택해 주세요
            </p>
          </div>

          <main className="px-gutter-xs">
            <form id="signup-form" onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <div className="flex flex-col gap-1">
                <label htmlFor="signup-name" className="font-body text-label-md text-light-primary">
                  이름
                </label>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="이름을 입력해 주세요"
                  className="w-full px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="signup-baptismal" className="font-body text-label-md text-light-primary">
                  세례명 (선택)
                </label>
                <input
                  id="signup-baptismal"
                  name="baptismal_name"
                  type="text"
                  value={baptismalName}
                  onChange={(e) => setBaptismalName(e.target.value)}
                  placeholder="예) 미카엘, 세실리아"
                  className="w-full px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="signup-phone" className="font-body text-label-md text-light-primary">
                  휴대폰번호
                </label>
                <input
                  id="signup-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="signup-email" className="font-body text-label-md text-light-primary">
                  이메일 (선택)
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@hwagok2.or.kr"
                  className="w-full px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="signup-password" className="font-body text-label-md text-light-primary">
                  비밀번호
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="영문, 숫자 포함 8자 이상"
                    className="w-full pl-3.5 pr-11 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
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

              <fieldset className="flex flex-col gap-1.5 pt-0.5">
                <legend className="font-body text-label-md text-light-primary pb-1">소속 단체 선택</legend>
                <div className="flex flex-wrap gap-1.5">
                  {SIGNUP_GROUPS.map((grp) => {
                    const selected = selectedGroups.includes(grp);
                    return (
                      <button
                        key={grp}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleGroup(grp)}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                          selected
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        <span>{grp}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col gap-1">
                <label htmlFor="signup-role" className="font-body text-label-md text-light-primary">
                  직급
                </label>
                <select
                  id="signup-role"
                  name="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as MemberRole)}
                  className="w-full px-3.5 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
                >
                  <option value="member">회원</option>
                  <option value="officer">임원</option>
                  <option value="leader">단장/부단장</option>
                  <option value="treasurer">총무</option>
                </select>
              </div>

              {error && (
                <p className="font-body text-body-sm text-light-error pt-1" role="alert">
                  {error}
                </p>
              )}
            </form>
          </main>
        </div>

        <footer className="px-gutter-xs pt-2">
          <button
            type="submit"
            form="signup-form"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>가입 완료하기</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
