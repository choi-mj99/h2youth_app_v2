export type ScreenRoute =
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'home'
  | 'schedule'
  | 'groups'
  | 'vote'
  | 'profile'
  | 'notices'
  | 'notice-detail'
  | 'retreat-apply'
  | 'retreat-complete'
  | 'my-applications'
  | 'schedule-detail'
  | 'schedule-add'
  | 'group-detail'
  | 'group-inquiry'
  | 'group-inquiry-complete'
  | 'vote-detail'
  | 'vote-create'
  | 'bylaws';

export type TabRoute = 'home' | 'schedule' | 'groups' | 'vote' | 'profile';

export type ParishGroupId =
  | '전체'
  | '임원진'
  | '전례단'
  | '성가대'
  | '성서모임'
  | '갓앤미'
  | '교사회';

export type MemberRole = 'member' | 'officer' | 'leader' | 'treasurer';

export interface MemberProfile {
  id: string;
  name: string;
  baptismalName: string;
  phone: string;
  email: string;
  groups: ParishGroupId[];
  role: MemberRole;
  isGuest: boolean;
}

export interface NoticeItem {
  id: string;
  badge: '중요' | '모집' | '안내';
  date: string;
  fullDate: string;
  author: string;
  views: number;
  title: string;
  summary?: {
    dateLabel: string;
    location: string;
    fee: string;
  };
  paragraphs: string[];
  timetable?: Array<{
    dayBadge: string;
    primaryBadge?: boolean;
    schedule: string;
  }>;
  contact: string;
  ctaLabel?: string;
  ctaEventId?: string;
}

export type RsvpStatus = 'attending' | 'absent' | 'undecided';

export interface ScheduleEvent {
  id: string;
  date: string; // YYYY-MM-DD
  periodLabel: '오전' | '오후';
  timeLabel: string; // e.g. '6:00'
  fullTimeLabel: string; // e.g. '2026년 12월 12일(토) 오후 6:00 ~ 7:30'
  title: string;
  group: ParishGroupId;
  badgeLabel: string;
  location: string;
  locationDetail?: string;
  target: string;
  memo: string;
  attendeeCount: number;
  userRsvp: RsvpStatus;
  isHighlight?: boolean;
}

export interface EventApplication {
  id: string;
  eventId: string;
  eventTitle: string;
  applicantName: string;
  phone: string;
  dateLabel: string;
  locationLabel: string;
  transport: '성당 단체 버스' | '개별 이동';
  notes?: string;
  fee: number;
  feeLabel: string;
  appliedDate: string;
  status: 'payment_pending' | 'confirmed' | 'completed';
  category: 'active' | 'past';
  icon: string;
  bankAccount?: {
    bankAndNumber: string;
    rawNumber: string;
    holder: string;
  };
}

export interface ParishGroupInfo {
  id: Exclude<ParishGroupId, '전체'>;
  name: Exclude<ParishGroupId, '전체'>;
  shortDescription: string;
  tagline: string;
  description: string;
  meetingSchedule: string;
  location: string;
  target: string;
  activities: Array<{ icon: string; text: string }>;
  leader: string;
  leaderTitle: string;
  memberCount: number;
  icon: string;
  photoUrl?: string;
  photoCaption?: string;
}

export type InquiryType = '신규 가입 신청' | '활동 및 일정 문의' | '체험 방문 신청';

export interface GroupInquiry {
  id: string;
  groupId: Exclude<ParishGroupId, '전체'>;
  groupName: Exclude<ParishGroupId, '전체'>;
  applicantName: string;
  phone: string;
  inquiryType: InquiryType;
  message: string;
  createdAt: string;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollItem {
  id: string;
  title: string;
  description: string;
  deadlineLabel: string;
  deadlineDateLabel?: string;
  isClosed: boolean;
  allowMultiple?: boolean;
  isAnonymous?: boolean;
  targetGroup?: string;
  totalParticipants: number;
  selectedOptionId?: string;
  selectedOptionIds?: string[];
  options: PollOption[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  unread: boolean;
  targetRoute: ScreenRoute;
  targetId?: string;
}

export interface NotificationSettings {
  notices: boolean;
  scheduleReminders: boolean;
  pollAlerts: boolean;
}
