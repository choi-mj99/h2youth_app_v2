import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export const RetreatApplyScreen: React.FC = () => {
  const { state, goBack, submitRetreatApplication } = useApp();
  const defaultApplicant = state.member.baptismalName
    ? `${state.member.name} (${state.member.baptismalName})`
    : state.member.isGuest
      ? '최명진 (미카엘)'
      : state.member.name;

  const [applicantName, setApplicantName] = useState(defaultApplicant);
  const [phone, setPhone] = useState(state.member.phone || '010-4821-1934');
  const [transport, setTransport] = useState<'성당 단체 버스' | '개별 이동'>('성당 단체 버스');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !phone.trim()) {
      setError('이름/세례명과 연락처를 입력해 주세요.');
      return;
    }
    if (!consent) {
      setError('개인정보 수집 및 피정 안내 수신에 동의해 주세요.');
      return;
    }
    setError('');
    submitRetreatApplication({
      applicantName,
      phone,
      transport,
      notes,
    });
  };

  return (
    <SubPageShell
      title="참가 신청"
      onBack={goBack}
      bottomBar={
        <button
          type="submit"
          form="retreat-apply-form"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>신청 완료하기</span>
        </button>
      }
    >
      {/* Selected Event Summary Card */}
      <section aria-label="신청 행사 정보">
        <article className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-3.5 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-md text-light-primary text-balance">2026 겨울 청년 피정</h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm shrink-0">
              모집중
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            1월 16일(토) ~ 17일(일) · 의정부 한마음수련원 · 30,000원
          </p>
        </article>
      </section>

      {/* Retreat Registration Form */}
      <form id="retreat-apply-form" onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <label htmlFor="applicant-name" className="font-body text-label-md text-light-primary">
            이름 / 세례명
          </label>
          <input
            id="applicant-name"
            name="applicant_name"
            type="text"
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="applicant-phone" className="font-body text-label-md text-light-primary">
            연락처
          </label>
          <input
            id="applicant-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-0000-0000"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        <fieldset className="flex flex-col gap-gutter-sm">
          <legend className="font-body text-label-md text-light-primary pb-1">이동 수단</legend>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {(['성당 단체 버스', '개별 이동'] as const).map((option) => {
              const selected = transport === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTransport(option)}
                  className={`inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{option}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1">
          <label htmlFor="applicant-notes" className="font-body text-label-md text-light-primary">
            식사 및 특이사항 (선택)
          </label>
          <textarea
            id="applicant-notes"
            name="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="알레르기, 채식 등 참고할 사항을 적어주세요"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change resize-none"
          />
        </div>

        <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-3 flex flex-col gap-2">
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            참가비 30,000원은 신청 완료 후 안내되는 청년회 계좌로 입금해 주세요.
          </p>
          <label htmlFor="apply-consent" className="inline-flex items-center gap-2 cursor-pointer">
            <input
              id="apply-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
            />
            <span className="font-body text-body-sm text-light-primary">
              개인정보 수집 및 피정 안내 수신에 동의합니다
            </span>
          </label>
        </div>

        {error && (
          <p className="font-body text-body-sm text-light-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </SubPageShell>
  );
};
