import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { InquiryType } from '../types';

const INQUIRY_TYPES: InquiryType[] = [
  '신규 가입 신청',
  '활동 및 일정 문의',
  '체험 방문 신청',
];

export const GroupInquiryScreen: React.FC = () => {
  const { state, groups, goBack, submitGroupInquiry, showToast } = useApp();
  const group = groups.find((g) => g.id === state.selectedGroupId) ?? groups[3];

  const defaultName =
    state.member.isGuest
      ? ''
      : state.member.baptismalName
        ? `${state.member.name} (${state.member.baptismalName})`
        : state.member.name;

  const [name, setName] = useState(defaultName);
  const [phone, setPhone] = useState(state.member.isGuest ? '' : state.member.phone);
  const [inquiryType, setInquiryType] = useState<InquiryType>('신규 가입 신청');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('이름 / 세례명을 입력해 주세요.');
      return;
    }
    if (!phone.trim()) {
      showToast('연락처를 입력해 주세요.');
      return;
    }
    submitGroupInquiry({
      groupId: group.id,
      applicantName: name,
      phone,
      inquiryType,
      message,
    });
  };

  return (
    <SubPageShell
      title="가입 및 문의하기"
      onBack={goBack}
      bottomBar={
        <div className="flex flex-col items-center gap-2">
          <p className="font-body text-body-sm text-light-on-surface-variant text-center">
            신청해 주시면 해당 단체 임원이 1~2일 내로 연락드립니다
          </p>
          <button
            type="submit"
            form="group-inquiry-form"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>신청 및 문의 보내기</span>
          </button>
        </div>
      }
    >
      {/* Selected Group Summary Card */}
      <section aria-label="선택한 단체 정보">
        <article className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-3.5 flex items-center gap-gutter-sm">
          <span
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-secondary-container border border-amber-gold/30 shrink-0"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined text-title-lg text-amber-gold">{group.icon}</span>
          </span>
          <div className="flex flex-col gap-0.5 min-w-0">
            <h2 className="font-headline text-headline-md text-light-primary">{group.name}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {group.meetingSchedule} · {group.leaderTitle}
            </p>
          </div>
        </article>
      </section>

      {/* Inquiry Form */}
      <form id="group-inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* Name / Baptismal Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="inquiry-name" className="font-body text-label-md text-light-primary">
            이름 / 세례명
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="예: 최명진 (미카엘)"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1">
          <label htmlFor="inquiry-phone" className="font-body text-label-md text-light-primary">
            연락처
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="예: 010-1234-5678"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change"
          />
        </div>

        {/* Inquiry Type Chips (3 options) */}
        <fieldset className="flex flex-col gap-1.5 pt-0.5">
          <legend className="font-body text-label-md text-light-primary pb-1">문의 유형</legend>
          <div className="flex flex-wrap gap-1.5">
            {INQUIRY_TYPES.map((typeOption) => {
              const selected = inquiryType === typeOption;
              return (
                <button
                  key={typeOption}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setInquiryType(typeOption)}
                  className={`inline-flex items-center px-3 py-2 rounded-full border font-body text-label-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    selected
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span>{typeOption}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Message (Optional, 3 rows) */}
        <div className="flex flex-col gap-1">
          <label htmlFor="inquiry-message" className="font-body text-label-md text-light-primary">
            남기실 말씀 (선택)
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="궁금한 점이나 방문 희망 날짜 등을 자유롭게 적어주세요"
            className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change resize-none"
          />
        </div>
      </form>
    </SubPageShell>
  );
};
