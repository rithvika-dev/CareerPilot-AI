import React, { useState } from 'react';
import LandingPage from './pages/LandingPage/LandingPage';
import DashboardLayout from './layouts/DashboardLayout/DashboardLayout';
import Overview from './pages/Overview/Overview';
import CareerAdvisor from './pages/CareerAdvisor/CareerAdvisor';
import SkillGap from './pages/SkillGap/SkillGap';
import Roadmap from './pages/Roadmap/Roadmap';
import ProjectGen from './pages/ProjectGen/ProjectGen';
import InterviewCoach from './pages/InterviewCoach/InterviewCoach';

export default function App() {
  const [page, setPage] = useState('landing'); // 'landing' or 'dashboard'
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'advisor', 'skillgap', 'roadmap', 'projects', 'coach'
  const [selectedRoleId, setSelectedRoleId] = useState('frontend-developer');

  const handleNavigateToTab = (tab, roleId) => {
    setActiveTab(tab);
    if (roleId) {
      setSelectedRoleId(roleId);
    }
  };

  const handleGetStarted = () => {
    setPage('dashboard');
    setActiveTab('overview');
  };

  const handleLogout = () => {
    setPage('landing');
  };

  if (page === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  return (
    <DashboardLayout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
    >
      {activeTab === 'overview' && (
        <Overview onNavigateToTab={handleNavigateToTab} />
      )}
      {activeTab === 'advisor' && (
        <CareerAdvisor onNavigateToTab={handleNavigateToTab} />
      )}
      {activeTab === 'skillgap' && (
        <SkillGap 
          targetRoleId={selectedRoleId} 
          onNavigateToTab={handleNavigateToTab} 
        />
      )}
      {activeTab === 'roadmap' && (
        <Roadmap targetRoleId={selectedRoleId} />
      )}
      {activeTab === 'projects' && (
        <ProjectGen />
      )}
      {activeTab === 'coach' && (
        <InterviewCoach />
      )}
    </DashboardLayout>
  );
}
