import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

type NoticeFilter = '전체' | '중요' | '모집' | '안내';

export const NoticesScreen: React.FC = () => {
  const { state, goBack, navigate } = useApp();
  const [filter, setFilter] = useState<NoticeFilter>('전체');

  const filteredNotices =
    filter === '전체' ? state.notices : state.notices.filter((n) => n.badge === filter);

  return (
    <SubPageShell title="전체 공지사항" onBack={goBack}>
      <div role="tablist" aria-label="공지 카테고리 필터" className="flex items-center gap-gutter-sm">
        {(['전체', '중요', '모집', '안내'] as NoticeFilter[]).map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`inline-flex items-center px-3.5 py-1.5 rounded-full font-body text-label-md transition-colors duration-state-change ease-state-change ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-gutter-sm">
        {filteredNotices.map((notice) => (
          <button
            key={notice.id}
            type="button"
            onClick={() => navigate('notice-detail', { noticeId: notice.id })}
            className="p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full font-body text-label-sm ${
                    notice.badge === '중요'
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : notice.badge === '모집'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-primary'
                  }`}
                >
                  {notice.badge}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {notice.fullDate}
                </span>
                <span className="font-body text-label-sm text-light-on-surface-variant">{notice.author}</span>
              </div>
              <h2 className="font-body text-title-md text-light-primary text-pretty">{notice.title}</h2>
            </div>
            <span
              className="material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </button>
        ))}
      </div>
    </SubPageShell>
  );
};
