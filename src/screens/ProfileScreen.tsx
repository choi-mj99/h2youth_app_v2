import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { NotificationSettings, ParishGroupId } from '../types';

export const ProfileScreen: React.FC = () => {
  const {
    state,
    groups,
    navigate,
    logout,
    updateProfile,
    toggleNotificationSetting,
  } = useApp();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);

  const [editName, setEditName] = useState(state.member.name);
  const [editBaptismal, setEditBaptismal] = useState(state.member.baptismalName);
  const [editPhone, setEditPhone] = useState(state.member.phone);
  const [editGroups, setEditGroups] = useState<ParishGroupId[]>(state.member.groups);

  const openEditModal = () => {
    setEditName(state.member.name);
    setEditBaptismal(state.member.baptismalName);
    setEditPhone(state.member.phone);
    setEditGroups(state.member.groups);
    setEditModalOpen(true);
  };

  const toggleGroupSelection = (groupId: ParishGroupId) => {
    setEditGroups((prev) =>
      prev.includes(groupId) ? prev.filter((g) => g !== groupId) : [...prev, groupId]
    );
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      baptismalName: editBaptismal,
      phone: editPhone,
      groups: editGroups,
    });
    setEditModalOpen(false);
  };

  const userVotedCount = state.polls.filter(
    (p) => (p.selectedOptionIds && p.selectedOptionIds.length > 0) || Boolean(p.selectedOptionId)
  ).length;
  const totalParticipatedPolls = Math.max(5, userVotedCount + 2);
  const activeApplicationCount = state.applications.filter((a) => a.category === 'active').length;
  const writtenPostsCount = 3 + state.groupInquiries.length;

  const notificationToggleItems: Array<{
    key: keyof NotificationSettings;
    title: string;
    desc: string;
  }> = [
    {
      key: 'notices',
      title: '공지사항 새 글 알림',
      desc: '피정·모집 등 중요 공지가 올라오면 알려드려요',
    },
    {
      key: 'scheduleReminders',
      title: '일정 리마인더',
      desc: '참석 예정인 미사와 모임 1일 전 안내를 받아요',
    },
    {
      key: 'pollAlerts',
      title: '투표 등록 및 마감 알림',
      desc: '새로운 투표가 열리거나 마감이 임박하면 알려드려요',
    },
  ];

  return (
    <AppShell>
      <div className="flex-1 flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-lg lg:grid lg:grid-cols-12 lg:gap-6 items-start">
          {/* Left column: Profile Card + Summary */}
          <div className="w-full lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Profile Card */}
            <section aria-labelledby="profile-name-heading">
              <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 p-gutter-md flex flex-col gap-gutter-sm shadow-sm">
                <div className="flex items-center gap-gutter-md">
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-primary text-light-on-primary shrink-0"
                    aria-hidden="true"
                  >
                    <span
                      className="material-symbols-outlined text-headline-md"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      person
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h1 id="profile-name-heading" className="font-headline text-headline-md text-light-primary">
                      {state.member.name}
                      {state.member.baptismalName ? ` · ${state.member.baptismalName}` : ''}
                    </h1>
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm">
                        {state.member.isGuest
                          ? '둘러보기 중'
                          : state.member.groups.length > 0
                            ? state.member.groups.join(' · ')
                            : '화곡2동 청년연합회'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openEditModal}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-lg bg-light-surface-container-low text-light-primary border border-light-outline-variant/60 font-body text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    edit
                  </span>
                  <span>프로필 수정</span>
                </button>
              </article>
            </section>

            {/* Participation Summary 3-Column Box */}
            <section aria-labelledby="participation-heading" className="flex flex-col gap-gutter-xs">
              <h2 id="participation-heading" className="font-headline text-title-lg text-light-primary">
                내 참여 현황
              </h2>

              <div className="grid grid-cols-3 items-stretch rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 divide-x divide-light-outline-variant/30 py-3">
                <button
                  type="button"
                  onClick={() => navigate('vote')}
                  className="flex flex-col items-center justify-center gap-0.5 px-gutter-xs text-center hover:bg-light-surface-container-low/60 transition-colors"
                >
                  <span className="font-body text-label-sm text-light-on-surface-variant">참여 투표</span>
                  <span className="font-body text-title-lg text-light-primary tabular-nums">
                    {totalParticipatedPolls}회
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('my-applications')}
                  className="flex flex-col items-center justify-center gap-0.5 px-gutter-xs text-center hover:bg-light-surface-container-low/60 transition-colors"
                >
                  <span className="font-body text-label-sm text-light-on-surface-variant">신청 행사</span>
                  <span className="font-body text-title-lg text-light-primary tabular-nums">
                    {activeApplicationCount}건
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('notices')}
                  className="flex flex-col items-center justify-center gap-0.5 px-gutter-xs text-center hover:bg-light-surface-container-low/60 transition-colors"
                >
                  <span className="font-body text-label-sm text-light-on-surface-variant">작성 글</span>
                  <span className="font-body text-title-lg text-light-primary tabular-nums">
                    {writtenPostsCount}건
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Right column: Menu List */}
          <section aria-label="계정 및 안내 메뉴" className="w-full lg:col-span-7">
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 divide-y divide-light-outline-variant/30 overflow-hidden">
              <button
                type="button"
                onClick={() => navigate('my-applications')}
                className="w-full flex items-center justify-between px-gutter-md py-3.5 text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    event_available
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">내가 신청한 행사 내역</span>
                </div>
                <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => setNotifModalOpen(true)}
                className="w-full flex items-center justify-between px-gutter-md py-3.5 text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    notifications_active
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">알림 설정</span>
                </div>
                <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('bylaws')}
                className="w-full flex items-center justify-between px-gutter-md py-3.5 text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    description
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">청년연합회 회칙 및 안내</span>
                </div>
                <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={state.member.isGuest ? () => navigate('login') : logout}
                className="w-full flex items-center justify-between px-gutter-md py-3.5 text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      state.member.isGuest ? 'text-light-primary' : 'text-light-error'
                    }`}
                    aria-hidden="true"
                  >
                    {state.member.isGuest ? 'login' : 'logout'}
                  </span>
                  <span
                    className={`font-body text-body-md ${
                      state.member.isGuest ? 'text-light-primary' : 'text-light-error'
                    }`}
                  >
                    {state.member.isGuest ? '로그인 / 회원가입' : '로그아웃'}
                  </span>
                </div>
                <span className="material-symbols-outlined text-title-lg text-light-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </section>
        </div>

        <p className="font-body text-label-sm text-light-on-surface-variant text-center tabular-nums pt-2">
          화곡2동성당 청년연합회 앱 v1.0 · 문의: 임원진
        </p>
      </div>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
        >
          <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-light-background border border-light-outline-variant/50 p-gutter-lg shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 id="edit-profile-title" className="font-headline text-title-lg text-light-primary">
                프로필 수정
              </h2>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                aria-label="닫기"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-1">
                  <label htmlFor="edit-name" className="font-body text-label-md text-light-primary">
                    이름
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="edit-baptismal" className="font-body text-label-md text-light-primary">
                    세례명
                  </label>
                  <input
                    id="edit-baptismal"
                    type="text"
                    value={editBaptismal}
                    onChange={(e) => setEditBaptismal(e.target.value)}
                    placeholder="예: 미카엘"
                    className="w-full px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="edit-phone" className="font-body text-label-md text-light-primary">
                  연락처
                </label>
                <input
                  id="edit-phone"
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>

              <fieldset className="flex flex-col gap-1.5">
                <legend className="font-body text-label-md text-light-primary pb-1">소속 단체</legend>
                <div className="flex flex-wrap gap-1.5">
                  {groups.map((g) => {
                    const selected = editGroups.includes(g.id);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleGroupSelection(g.id)}
                        className={`px-3 py-1.5 rounded-full border font-body text-label-md transition-colors ${
                          selected
                            ? 'bg-light-primary border-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        {g.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="flex-1 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-label-md hover:bg-light-surface-container"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notification Settings Modal */}
      {notifModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notif-settings-title"
        >
          <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-light-background border border-light-outline-variant/50 p-gutter-lg shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 id="notif-settings-title" className="font-headline text-title-lg text-light-primary">
                알림 설정
              </h2>
              <button
                type="button"
                onClick={() => setNotifModalOpen(false)}
                aria-label="닫기"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 divide-y divide-light-outline-variant/30 px-4">
              {notificationToggleItems.map((item) => {
                const enabled = state.notificationSettings[item.key];
                return (
                  <div key={item.key} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-body-md text-light-primary">{item.title}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">{item.desc}</span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={item.title}
                      onClick={() => toggleNotificationSetting(item.key)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                        enabled ? 'bg-light-primary' : 'bg-light-outline-variant'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-light-surface-container-lowest shadow transition-transform duration-state-change ease-state-change ${
                          enabled ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setNotifModalOpen(false)}
              className="w-full py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
