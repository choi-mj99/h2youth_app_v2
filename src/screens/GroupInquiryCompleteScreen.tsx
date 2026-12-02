import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const GroupInquiryCompleteScreen: React.FC = () => {
  const { state, groups, navigateTab, showToast } = useApp();
  const [openChatModalOpen, setOpenChatModalOpen] = useState(false);

  const inquiry =
    state.groupInquiries.find((inq) => inq.id === state.latestInquiryId) ?? state.groupInquiries[0];
  const group = groups.find((g) => g.id === (inquiry?.groupId ?? state.selectedGroupId)) ?? groups[3];

  const groupName = inquiry?.groupName ?? group.name;
  const inquiryType = inquiry?.inquiryType ?? '신규 가입 신청';
  const applicantName = inquiry?.applicantName ?? '최명진 (미카엘)';
  const phone = inquiry?.phone ?? '010-1234-5678';

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText('hwagok2youth');
      showToast('참여 코드가 복사되었습니다.');
    } catch {
      showToast('참여 코드: hwagok2youth');
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-background text-light-on-background">
      <div className="relative min-h-screen w-full max-w-md lg:max-w-lg mx-auto flex flex-col justify-between gap-gutter-lg px-gutter-md lg:px-8 pt-12 pb-8 bg-light-background">
        {/* Main Confirmation Content */}
        <main className="flex flex-col gap-gutter-lg">
          {/* Confirmation Hero */}
          <section aria-label="접수 완료 안내" className="flex flex-col items-center text-center gap-gutter-sm pt-4">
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
              가입 문의가 접수되었습니다
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty max-w-xs">
              {groupName} 임원이 확인 후 연락드릴 예정입니다
            </p>
          </section>

          {/* Inquiry Summary Card & Secondary Action */}
          <section aria-label="접수 내용 요약" className="flex flex-col gap-gutter-md">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/50 p-gutter-md flex flex-col gap-3">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">대상 단체</span>
                <span className="font-body text-label-md text-light-primary">{groupName}</span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">문의 유형</span>
                <span className="font-body text-label-md text-light-primary">{inquiryType}</span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">신청자</span>
                <span className="font-body text-label-md text-light-primary">{applicantName}</span>
              </div>
              <div aria-hidden="true" className="h-px w-full bg-light-outline-variant/30" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-body text-label-md text-light-on-surface-variant">연락처</span>
                <span className="font-body text-label-md text-light-primary tabular-nums">{phone}</span>
              </div>
            </article>

            {/* Secondary Kakao Open Chat Action */}
            <button
              type="button"
              onClick={() => setOpenChatModalOpen(true)}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                chat_bubble
              </span>
              <span>단장 직통 카카오톡 오픈채팅 문의</span>
            </button>
          </section>
        </main>

        {/* Bottom Primary Action */}
        <footer className="flex flex-col items-center w-full pt-2">
          <button
            type="button"
            onClick={() => navigateTab('groups')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>단체소개로 돌아가기</span>
          </button>
        </footer>
      </div>

      {/* Kakao OpenChat Info Dialog */}
      {openChatModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="openchat-dialog-title"
        >
          <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-light-background border border-light-outline-variant/50 p-gutter-lg shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 id="openchat-dialog-title" className="font-headline text-title-lg text-light-primary">
                {groupName} 오픈채팅 안내
              </h2>
              <button
                type="button"
                onClick={() => setOpenChatModalOpen(false)}
                aria-label="닫기"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 flex flex-col gap-2">
              <p className="font-body text-label-md text-light-primary">
                채팅방명: 화곡2동성당 {groupName} 문의방
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                담당 임원: {group.leaderTitle}
              </p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/30">
                <span className="font-mono text-mono-sm text-light-primary">참여코드: hwagok2youth</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3 py-1 rounded-md bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm hover:bg-amber-gold/25 transition-colors"
                >
                  코드 복사
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpenChatModalOpen(false)}
              className="w-full py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
