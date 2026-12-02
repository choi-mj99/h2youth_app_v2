import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_MEMBER,
  INITIAL_APPLICATIONS,
  INITIAL_EVENTS,
  INITIAL_NOTICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_POLLS,
  PARISH_GROUPS,
} from '../data/seedData';
import type {
  EventApplication,
  GroupInquiry,
  InquiryType,
  MemberProfile,
  NoticeItem,
  NotificationItem,
  NotificationSettings,
  ParishGroupId,
  ParishGroupInfo,
  PollItem,
  RsvpStatus,
  ScheduleEvent,
  ScreenRoute,
  TabRoute,
} from '../types';

interface PersistedState {
  currentScreen: ScreenRoute;
  previousScreen: ScreenRoute;
  activeTab: TabRoute;
  selectedDate: string;
  calendarMonth: { year: number; month: number };
  selectedNoticeId: string;
  selectedEventId: string;
  selectedGroupId: Exclude<ParishGroupId, '전체'>;
  selectedPollId: string;
  latestApplicationId: string;
  latestInquiryId: string;
  member: MemberProfile;
  isAuthenticated: boolean;
  events: ScheduleEvent[];
  notices: NoticeItem[];
  applications: EventApplication[];
  groupInquiries: GroupInquiry[];
  polls: PollItem[];
  notifications: NotificationItem[];
  notificationSettings: NotificationSettings;
}

const STORAGE_KEY = 'hwagok2_youth_federation_v2';

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  notices: true,
  scheduleReminders: true,
  pollAlerts: true,
};

const DEFAULT_STATE: PersistedState = {
  currentScreen: 'onboarding',
  previousScreen: 'home',
  activeTab: 'home',
  selectedDate: '2026-12-12',
  calendarMonth: { year: 2026, month: 12 },
  selectedNoticeId: 'notice-1',
  selectedEventId: 'evt-dec-12-1',
  selectedGroupId: '성서모임',
  selectedPollId: 'poll-christmas-dinner',
  latestApplicationId: 'app-retreat-2026',
  latestInquiryId: '',
  member: DEFAULT_MEMBER,
  isAuthenticated: false,
  events: INITIAL_EVENTS,
  notices: INITIAL_NOTICES,
  applications: INITIAL_APPLICATIONS,
  groupInquiries: [],
  polls: INITIAL_POLLS,
  notifications: INITIAL_NOTIFICATIONS,
  notificationSettings: DEFAULT_NOTIFICATION_SETTINGS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      events: parsed.events?.length ? parsed.events : INITIAL_EVENTS,
      notices: parsed.notices?.length ? parsed.notices : INITIAL_NOTICES,
      applications: parsed.applications ?? INITIAL_APPLICATIONS,
      groupInquiries: parsed.groupInquiries ?? [],
      polls: parsed.polls?.length ? parsed.polls : INITIAL_POLLS,
      notifications: parsed.notifications?.length ? parsed.notifications : INITIAL_NOTIFICATIONS,
      notificationSettings: parsed.notificationSettings ?? DEFAULT_NOTIFICATION_SETTINGS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface NavigateOptions {
  noticeId?: string;
  eventId?: string;
  groupId?: Exclude<ParishGroupId, '전체'>;
  pollId?: string;
}

interface AppContextValue {
  state: PersistedState;
  groups: ParishGroupInfo[];
  toastMessage: string | null;
  showToast: (message: string) => void;
  navigate: (screen: ScreenRoute, options?: NavigateOptions) => void;
  navigateTab: (tab: TabRoute) => void;
  goBack: () => void;
  selectDate: (dateStr: string) => void;
  changeCalendarMonth: (delta: number) => void;
  loginWithEmail: (email: string) => void;
  loginWithKakao: () => void;
  browseAsGuest: () => void;
  registerMember: (profile: Omit<MemberProfile, 'id' | 'isGuest'>) => void;
  logout: () => void;
  updateMemberGroups: (groups: ParishGroupId[]) => void;
  updateProfile: (payload: {
    name: string;
    baptismalName: string;
    phone: string;
    groups: ParishGroupId[];
  }) => void;
  toggleEventRsvp: (eventId: string, status: RsvpStatus) => void;
  addScheduleEvent: (payload: {
    title: string;
    group: ParishGroupId;
    date: string;
    time: string; // HH:mm
    location: string;
    memo: string;
  }) => void;
  submitRetreatApplication: (payload: {
    applicantName: string;
    phone: string;
    transport: '성당 단체 버스' | '개별 이동';
    notes: string;
  }) => void;
  cancelApplication: (applicationId: string) => void;
  submitGroupInquiry: (payload: {
    groupId: Exclude<ParishGroupId, '전체'>;
    applicantName: string;
    phone: string;
    inquiryType: InquiryType;
    message: string;
  }) => void;
  castPollVote: (pollId: string, optionIds: string | string[]) => void;
  createPoll: (payload: {
    title: string;
    options: string[];
    deadlineLabel: string;
    deadlineDateLabel: string;
    targetGroup: string;
    allowMultiple: boolean;
    isAnonymous: boolean;
  }) => void;
  markNotificationsRead: () => void;
  toggleNotificationSetting: (key: keyof NotificationSettings) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const TAB_ROUTES: TabRoute[] = ['home', 'schedule', 'groups', 'vote', 'profile'];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const navigate = useCallback((screen: ScreenRoute, options?: NavigateOptions) => {
    setState((prev) => {
      const isTab = (TAB_ROUTES as string[]).includes(screen);
      const nextNotices =
        screen === 'notice-detail' && options?.noticeId
          ? prev.notices.map((n) => (n.id === options.noticeId ? { ...n, views: n.views + 1 } : n))
          : prev.notices;

      return {
        ...prev,
        previousScreen: prev.currentScreen === screen ? prev.previousScreen : prev.currentScreen,
        currentScreen: screen,
        activeTab: isTab ? (screen as TabRoute) : prev.activeTab,
        selectedNoticeId: options?.noticeId ?? prev.selectedNoticeId,
        selectedEventId: options?.eventId ?? prev.selectedEventId,
        selectedGroupId: options?.groupId ?? prev.selectedGroupId,
        selectedPollId: options?.pollId ?? prev.selectedPollId,
        notices: nextNotices,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateTab = useCallback((tab: TabRoute) => {
    setState((prev) => ({
      ...prev,
      previousScreen: prev.currentScreen,
      currentScreen: tab,
      activeTab: tab,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      let fallback: ScreenRoute = prev.activeTab;
      if (prev.currentScreen === 'login' || prev.currentScreen === 'signup') {
        fallback = 'onboarding';
      } else if (prev.currentScreen === 'retreat-apply') {
        fallback = 'notice-detail';
      } else if (prev.currentScreen === 'notice-detail') {
        fallback = prev.previousScreen === 'notices' ? 'notices' : 'home';
      } else if (prev.currentScreen === 'schedule-detail' || prev.currentScreen === 'schedule-add') {
        fallback = 'schedule';
      } else if (prev.currentScreen === 'group-detail') {
        fallback = 'groups';
      } else if (prev.currentScreen === 'group-inquiry') {
        fallback = prev.previousScreen === 'bylaws' ? 'bylaws' : 'group-detail';
      } else if (prev.currentScreen === 'group-inquiry-complete') {
        fallback = 'groups';
      } else if (prev.currentScreen === 'vote-detail' || prev.currentScreen === 'vote-create') {
        fallback = 'vote';
      } else if (prev.currentScreen === 'my-applications' || prev.currentScreen === 'bylaws') {
        fallback = 'profile';
      } else if (prev.currentScreen === 'notices') {
        fallback = 'home';
      }
      return {
        ...prev,
        currentScreen: fallback,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectDate = useCallback((dateStr: string) => {
    setState((prev) => ({ ...prev, selectedDate: dateStr }));
  }, []);

  const changeCalendarMonth = useCallback((delta: number) => {
    setState((prev) => {
      let nextMonth = prev.calendarMonth.month + delta;
      let nextYear = prev.calendarMonth.year;
      if (nextMonth < 1) {
        nextMonth = 12;
        nextYear -= 1;
      } else if (nextMonth > 12) {
        nextMonth = 1;
        nextYear += 1;
      }
      const paddedMonth = String(nextMonth).padStart(2, '0');
      return {
        ...prev,
        calendarMonth: { year: nextYear, month: nextMonth },
        selectedDate: `${nextYear}-${paddedMonth}-01`,
      };
    });
  }, []);

  const loginWithEmail = useCallback(
    (email: string) => {
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        member: {
          ...prev.member,
          email: email.trim() || prev.member.email,
          isGuest: false,
        },
        currentScreen: 'home',
        activeTab: 'home',
      }));
      showToast('로그인되었습니다. 평화를 빕니다!');
    },
    [showToast]
  );

  const loginWithKakao = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      member: {
        ...DEFAULT_MEMBER,
        isGuest: false,
      },
      currentScreen: 'home',
      activeTab: 'home',
    }));
    showToast('카카오 계정으로 로그인되었습니다.');
  }, [showToast]);

  const browseAsGuest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      member: {
        ...DEFAULT_MEMBER,
        name: '방문 청년',
        baptismalName: '',
        isGuest: true,
      },
      currentScreen: 'home',
      activeTab: 'home',
    }));
  }, []);

  const registerMember = useCallback(
    (profile: Omit<MemberProfile, 'id' | 'isGuest'>) => {
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        member: {
          ...profile,
          id: `member-${Date.now()}`,
          isGuest: false,
        },
        currentScreen: 'home',
        activeTab: 'home',
      }));
      showToast(`${profile.name}님, 청년연합회 가입을 환영합니다!`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      currentScreen: 'onboarding',
    }));
    showToast('로그아웃되었습니다.');
  }, [showToast]);

  const updateMemberGroups = useCallback(
    (groups: ParishGroupId[]) => {
      setState((prev) => ({
        ...prev,
        member: {
          ...prev.member,
          groups,
        },
      }));
      showToast('소속 단체 정보가 업데이트되었습니다.');
    },
    [showToast]
  );

  const updateProfile = useCallback(
    (payload: { name: string; baptismalName: string; phone: string; groups: ParishGroupId[] }) => {
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        member: {
          ...prev.member,
          name: payload.name.trim() || prev.member.name,
          baptismalName: payload.baptismalName.trim(),
          phone: payload.phone.trim() || prev.member.phone,
          groups: payload.groups,
          isGuest: false,
        },
      }));
      showToast('프로필이 저장되었습니다.');
    },
    [showToast]
  );

  const toggleEventRsvp = useCallback(
    (eventId: string, status: RsvpStatus) => {
      setState((prev) => ({
        ...prev,
        events: prev.events.map((evt) => {
          if (evt.id !== eventId) return evt;
          if (evt.userRsvp === status) return evt;
          let countDelta = 0;
          if (evt.userRsvp === 'attending' && status !== 'attending') countDelta = -1;
          if (evt.userRsvp !== 'attending' && status === 'attending') countDelta = 1;
          return {
            ...evt,
            userRsvp: status,
            attendeeCount: Math.max(0, evt.attendeeCount + countDelta),
          };
        }),
      }));
      const label = status === 'attending' ? '참석' : status === 'absent' ? '불참' : '미정';
      showToast(`참석 여부가 '${label}'으로 저장되었습니다.`);
    },
    [showToast]
  );

  const addScheduleEvent = useCallback(
    (payload: {
      title: string;
      group: ParishGroupId;
      date: string;
      time: string; // HH:mm
      location: string;
      memo: string;
    }) => {
      const [yearStr, monthStr, dayStr] = payload.date.split('-');
      const [hourRaw, minuteStr] = payload.time.split(':');
      const hourNum = Number(hourRaw);
      const periodLabel: '오전' | '오후' = hourNum >= 12 ? '오후' : '오전';
      const displayHour = hourNum === 0 ? 12 : hourNum > 12 ? hourNum - 12 : hourNum;
      const timeLabel = `${displayHour}:${minuteStr}`;
      const dateObj = new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr));
      const weekdayNames = ['일', '월', '화', '수', '목', '금', '토'];
      const weekday = weekdayNames[dateObj.getDay()];

      const newEvt: ScheduleEvent = {
        id: `evt-${Date.now()}`,
        date: payload.date,
        periodLabel,
        timeLabel,
        fullTimeLabel: `${yearStr}년 ${Number(monthStr)}월 ${Number(dayStr)}일(${weekday}) ${periodLabel} ${timeLabel}`,
        title: payload.title.trim(),
        group: payload.group,
        badgeLabel: `청년연합회 · ${payload.group}`,
        location: payload.location.trim() || '대성전',
        target: payload.group === '전체' ? '화곡2동성당 청년 전체' : `${payload.group} 단원`,
        memo: payload.memo.trim() || '자세한 안내는 담당 임원진에게 문의해 주세요.',
        attendeeCount: 1,
        userRsvp: 'attending',
      };

      setState((prev) => ({
        ...prev,
        events: [...prev.events, newEvt],
        selectedDate: payload.date,
        calendarMonth: { year: Number(yearStr), month: Number(monthStr) },
        currentScreen: 'schedule',
        activeTab: 'schedule',
      }));
      showToast('새 일정이 등록되었습니다.');
    },
    [showToast]
  );

  const submitRetreatApplication = useCallback(
    (payload: {
      applicantName: string;
      phone: string;
      transport: '성당 단체 버스' | '개별 이동';
      notes: string;
    }) => {
      const newId = `app-retreat-${Date.now()}`;
      const newApp: EventApplication = {
        id: newId,
        eventId: 'retreat-2026-winter',
        eventTitle: '2026 겨울 청년 피정',
        applicantName: payload.applicantName.trim() || '최명진 (미카엘)',
        phone: payload.phone.trim() || '010-4821-1934',
        dateLabel: '1월 16일(토) ~ 17일(일)',
        locationLabel: '의정부 한마음수련원',
        transport: payload.transport,
        notes: payload.notes.trim(),
        fee: 30000,
        feeLabel: '30,000원',
        appliedDate: '12.02',
        status: 'payment_pending',
        category: 'active',
        icon: 'church',
        bankAccount: {
          bankAndNumber: '국민 123401-04-567890',
          rawNumber: '123401-04-567890',
          holder: '화곡2동성당 청년연합회',
        },
      };

      setState((prev) => {
        const filtered = prev.applications.filter((a) => a.eventId !== 'retreat-2026-winter');
        return {
          ...prev,
          applications: [newApp, ...filtered],
          latestApplicationId: newId,
          currentScreen: 'retreat-complete',
        };
      });
    },
    []
  );

  const cancelApplication = useCallback(
    (applicationId: string) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.filter((a) => a.id !== applicationId),
      }));
      showToast('행사 신청이 취소되었습니다.');
    },
    [showToast]
  );

  const submitGroupInquiry = useCallback(
    (payload: {
      groupId: Exclude<ParishGroupId, '전체'>;
      applicantName: string;
      phone: string;
      inquiryType: InquiryType;
      message: string;
    }) => {
      const group = PARISH_GROUPS.find((g) => g.id === payload.groupId) ?? PARISH_GROUPS[3];
      const newId = `inquiry-${Date.now()}`;
      const inquiry: GroupInquiry = {
        id: newId,
        groupId: group.id,
        groupName: group.name,
        applicantName: payload.applicantName.trim() || '최명진 (미카엘)',
        phone: payload.phone.trim() || '010-1234-5678',
        inquiryType: payload.inquiryType,
        message: payload.message.trim(),
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        groupInquiries: [inquiry, ...prev.groupInquiries],
        latestInquiryId: newId,
        selectedGroupId: group.id,
        currentScreen: 'group-inquiry-complete',
      }));
    },
    []
  );

  const castPollVote = useCallback(
    (pollId: string, optionIdsInput: string | string[]) => {
      const nextIds = Array.isArray(optionIdsInput) ? optionIdsInput : [optionIdsInput];
      if (nextIds.length === 0) return;

      setState((prev) => ({
        ...prev,
        polls: prev.polls.map((poll) => {
          if (poll.id !== pollId || poll.isClosed) return poll;

          const prevIds = poll.selectedOptionIds?.length
            ? poll.selectedOptionIds
            : poll.selectedOptionId
              ? [poll.selectedOptionId]
              : [];

          const hadPrevious = prevIds.length > 0;
          const isSame =
            prevIds.length === nextIds.length && prevIds.every((id) => nextIds.includes(id));
          if (isSame) return poll;

          return {
            ...poll,
            selectedOptionId: nextIds[0],
            selectedOptionIds: nextIds,
            totalParticipants: hadPrevious ? poll.totalParticipants : poll.totalParticipants + 1,
            options: poll.options.map((opt) => {
              const wasSelected = prevIds.includes(opt.id);
              const isSelected = nextIds.includes(opt.id);
              if (wasSelected && !isSelected) {
                return { ...opt, votes: Math.max(0, opt.votes - 1) };
              }
              if (!wasSelected && isSelected) {
                return { ...opt, votes: opt.votes + 1 };
              }
              return opt;
            }),
          };
        }),
      }));
      showToast('소중한 한 표가 반영되었습니다.');
    },
    [showToast]
  );

  const createPoll = useCallback(
    (payload: {
      title: string;
      options: string[];
      deadlineLabel: string;
      deadlineDateLabel: string;
      targetGroup: string;
      allowMultiple: boolean;
      isAnonymous: boolean;
    }) => {
      const cleanOptions = payload.options.map((o) => o.trim()).filter(Boolean);
      const newPoll: PollItem = {
        id: `poll-${Date.now()}`,
        title: payload.title.trim(),
        description: `${payload.targetGroup} 대상 투표입니다.`,
        deadlineLabel: payload.deadlineLabel,
        deadlineDateLabel: payload.deadlineDateLabel,
        isClosed: false,
        allowMultiple: payload.allowMultiple,
        isAnonymous: payload.isAnonymous,
        targetGroup: payload.targetGroup,
        totalParticipants: 0,
        selectedOptionIds: [],
        options: cleanOptions.map((label, idx) => ({
          id: `opt-${Date.now()}-${idx}`,
          label,
          votes: 0,
        })),
      };

      setState((prev) => ({
        ...prev,
        polls: [newPoll, ...prev.polls],
        currentScreen: 'vote',
        activeTab: 'vote',
      }));
      showToast('새 투표가 등록되었습니다.');
    },
    [showToast]
  );

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  const toggleNotificationSetting = useCallback(
    (key: keyof NotificationSettings) => {
      setState((prev) => ({
        ...prev,
        notificationSettings: {
          ...prev.notificationSettings,
          [key]: !prev.notificationSettings[key],
        },
      }));
      showToast('알림 설정이 변경되었습니다.');
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        state,
        groups: PARISH_GROUPS,
        toastMessage,
        showToast,
        navigate,
        navigateTab,
        goBack,
        selectDate,
        changeCalendarMonth,
        loginWithEmail,
        loginWithKakao,
        browseAsGuest,
        registerMember,
        logout,
        updateMemberGroups,
        updateProfile,
        toggleEventRsvp,
        addScheduleEvent,
        submitRetreatApplication,
        cancelApplication,
        submitGroupInquiry,
        castPollVote,
        createPoll,
        markNotificationsRead,
        toggleNotificationSetting,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
