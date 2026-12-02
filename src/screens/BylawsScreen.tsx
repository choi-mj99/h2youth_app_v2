import React, { useState } from 'react';
import { SubPageShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

interface BylawChapter {
  id: string;
  icon: string;
  title: string;
  primaryParagraph: string;
  secondaryParagraph: string;
}

const CHAPTERS: BylawChapter[] = [
  {
    id: 'chapter-1',
    icon: 'menu_book',
    title: '제1장 목적 및 회원 자격',
    primaryParagraph:
      '본 회는 천주교 서울대교구 화곡2동성당 청년들이 복음 정신을 바탕으로 신앙을 성숙시키고, 본당 전례와 지역 봉사에 함께 참여함을 목적으로 합니다.',
    secondaryParagraph:
      '회원은 본당 관할 구역 내 거주하거나 활동하는 만 19세 이상 39세 이하의 미혼 가톨릭 신자 및 예비신자로 합니다.',
  },
  {
    id: 'chapter-2',
    icon: 'groups',
    title: '제2장 소속 6개 단체 운영 안내',
    primaryParagraph:
      '청년연합회는 임원진, 전례단, 성가대, 성서모임, 갓앤미, 교사회 6개 분과 단체로 구성되며, 각 단체는 주일 청년미사 및 본당 사목 일정에 맞추어 자율적으로 모임을 운영합니다.',
    secondaryParagraph:
      '모든 청년 회원은 한 개 이상의 소속 단체에 참여하거나 연합회 전체 행사에 자유롭게 함께할 수 있습니다.',
  },
  {
    id: 'chapter-3',
    icon: 'account_balance_wallet',
    title: '제3장 정기 월례회의 및 회비 안내',
    primaryParagraph:
      '정기 월례회의는 매월 첫째 주 주일 오후 6시 청년미사 후 교육관에서 각 단체 단장·임원진과 함께 진행하며, 주요 행사와 예산을 공유합니다.',
    secondaryParagraph:
      '회비 및 피정·행사 지원금은 본당 청년 사목 지원과 투명한 회계 보고를 통해 운영됩니다.',
  },
];

export const BylawsScreen: React.FC = () => {
  const { goBack, navigate } = useApp();
  const [expandedIds, setExpandedIds] = useState<string[]>(['chapter-1']);

  const toggleChapter = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <SubPageShell
      title="회칙 및 안내"
      onBack={goBack}
      bottomBar={
        <button
          type="button"
          onClick={() => navigate('group-inquiry', { groupId: '임원진' })}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-title-md text-amber-gold" aria-hidden="true">
            chat_bubble
          </span>
          <span>임원진에게 문의하기</span>
        </button>
      }
    >
      {/* Title & Revision Badge */}
      <section aria-label="회칙 개요" className="flex flex-col gap-2">
        <div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm tabular-nums">
            2026년 개정 기준
          </span>
        </div>

        <h1 className="font-headline text-headline-lg-mobile text-light-primary text-balance break-keep">
          화곡2동성당 청년연합회 운영 안내
        </h1>

        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
          청년 공동체의 신앙 생활과 원활한 자치 활동을 위한 기본 운영 기준입니다.
        </p>
      </section>

      {/* Bylaws Accordion Cards (3 Chapters) */}
      <section aria-label="회칙 조항" className="flex flex-col gap-3">
        {CHAPTERS.map((chapter, idx) => {
          const isExpanded = expandedIds.includes(chapter.id);
          const isPrimaryHighlight = idx === 0;

          return (
            <article
              key={chapter.id}
              className={`rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 overflow-hidden ${
                isExpanded ? 'shadow-sm' : ''
              }`}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={`${chapter.id}-body`}
                onClick={() => toggleChapter(chapter.id)}
                className="w-full px-gutter-md py-3.5 flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                      isPrimaryHighlight || isExpanded
                        ? 'bg-light-secondary-container text-amber-gold'
                        : 'bg-light-surface-container text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">{chapter.icon}</span>
                  </span>
                  <span className="font-body text-title-md text-light-primary">{chapter.title}</span>
                </div>
                <span
                  className={`material-symbols-outlined text-title-lg text-light-on-surface-variant shrink-0 transition-transform duration-state-change ease-state-change ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {isExpanded && (
                <div
                  id={`${chapter.id}-body`}
                  className="px-gutter-md pb-gutter-md pt-1 border-t border-light-outline-variant/30 flex flex-col gap-2"
                >
                  <p className="font-body text-body-sm text-light-on-surface text-pretty">
                    {chapter.primaryParagraph}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {chapter.secondaryParagraph}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </SubPageShell>
  );
};
