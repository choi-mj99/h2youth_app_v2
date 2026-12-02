import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BylawsScreen } from './screens/BylawsScreen';
import { GroupDetailScreen } from './screens/GroupDetailScreen';
import { GroupInquiryCompleteScreen } from './screens/GroupInquiryCompleteScreen';
import { GroupInquiryScreen } from './screens/GroupInquiryScreen';
import { GroupsScreen } from './screens/GroupsScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { MyApplicationsScreen } from './screens/MyApplicationsScreen';
import { NoticeDetailScreen } from './screens/NoticeDetailScreen';
import { NoticesScreen } from './screens/NoticesScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RetreatApplyScreen } from './screens/RetreatApplyScreen';
import { RetreatCompleteScreen } from './screens/RetreatCompleteScreen';
import { ScheduleAddScreen } from './screens/ScheduleAddScreen';
import { ScheduleDetailScreen } from './screens/ScheduleDetailScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { SignupScreen } from './screens/SignupScreen';
import { VoteCreateScreen } from './screens/VoteCreateScreen';
import { VoteDetailScreen } from './screens/VoteDetailScreen';
import { VoteScreen } from './screens/VoteScreen';

const ScreenRouter: React.FC = () => {
  const { state, toastMessage } = useApp();

  const renderScreen = () => {
    switch (state.currentScreen) {
      case 'onboarding':
        return <OnboardingScreen />;
      case 'login':
        return <LoginScreen />;
      case 'signup':
        return <SignupScreen />;
      case 'home':
        return <HomeScreen />;
      case 'schedule':
        return <ScheduleScreen />;
      case 'groups':
        return <GroupsScreen />;
      case 'vote':
        return <VoteScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'notices':
        return <NoticesScreen />;
      case 'notice-detail':
        return <NoticeDetailScreen />;
      case 'retreat-apply':
        return <RetreatApplyScreen />;
      case 'retreat-complete':
        return <RetreatCompleteScreen />;
      case 'my-applications':
        return <MyApplicationsScreen />;
      case 'schedule-detail':
        return <ScheduleDetailScreen />;
      case 'schedule-add':
        return <ScheduleAddScreen />;
      case 'group-detail':
        return <GroupDetailScreen />;
      case 'group-inquiry':
        return <GroupInquiryScreen />;
      case 'group-inquiry-complete':
        return <GroupInquiryCompleteScreen />;
      case 'vote-detail':
        return <VoteDetailScreen />;
      case 'vote-create':
        return <VoteCreateScreen />;
      case 'bylaws':
        return <BylawsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <>
      {renderScreen()}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-body text-label-md shadow-lg whitespace-nowrap pointer-events-none"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
