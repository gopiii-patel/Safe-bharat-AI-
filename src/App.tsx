import React, { useState } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { FloatingAIAssistant } from './components/common/FloatingAIAssistant';
import { LandingPage } from './components/common/LandingPage';
import { CitizenDashboard } from './components/dashboard/CitizenDashboard';
import { PoliceDashboard } from './components/dashboard/PoliceDashboard';
import { BankDashboard } from './components/dashboard/BankDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { EmergencyDashboard } from './components/dashboard/EmergencyDashboard';
import { AnalyticsDashboard } from './components/dashboard/AnalyticsDashboard';
import { CrimeHeatMap } from './components/features/CrimeHeatMap';
import { EvidenceVault } from './components/features/EvidenceVault';
import { FraudNetworkGraph } from './components/features/FraudNetworkGraph';
import { DigitalTwinSimulator } from './components/features/DigitalTwinSimulator';
import { FraudShieldChatbot } from './components/features/FraudShieldChatbot';
import { AuthModal } from './components/common/AuthModal';
import { DemoModeWalkthrough } from './components/features/DemoModeWalkthrough';
import { PresentationMode } from './components/features/PresentationMode';
import { NationalCommandCenter } from './components/features/NationalCommandCenter';
import { MultiAgentHub } from './components/features/MultiAgentHub';
import { DecisionIntelligenceEngine } from './components/features/DecisionIntelligenceEngine';
import { MeasurableImpact } from './components/features/MeasurableImpact';
import { SystemArchitecture } from './components/features/SystemArchitecture';
import { TestingSuite } from './components/features/TestingSuite';
import { JuryScorecardModal } from './components/features/JuryScorecardModal';
import { EnterpriseDeploymentCenter } from './components/features/EnterpriseDeploymentCenter';
import { DataFlowExplorer } from './components/features/DataFlowExplorer';
import { TrustDashboard } from './components/features/TrustDashboard';
import { ExecutiveModeModal } from './components/features/ExecutiveModeModal';
import { TechnicalModeView } from './components/features/TechnicalModeView';
import { JudgeQuickDemoModal } from './components/features/JudgeQuickDemoModal';
import { DisasterRecoveryMode } from './components/features/DisasterRecoveryMode';
import { ResponsibleAIPanel } from './components/features/ResponsibleAIPanel';
import { FutureRoadmap } from './components/features/FutureRoadmap';
import { UserRole } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('command_center');
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [selectedLang, setSelectedLang] = useState<string>('Hindi');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showDemoModal, setShowDemoModal] = useState<boolean>(false);
  const [showPresentation, setShowPresentation] = useState<boolean>(false);
  const [showScorecard, setShowScorecard] = useState<boolean>(false);
  const [showExecutiveModal, setShowExecutiveModal] = useState<boolean>(false);
  const [showJudgeDemoModal, setShowJudgeDemoModal] = useState<boolean>(false);

  const [currentUser, setCurrentUser] = useState<any>({
    name: 'Director Officer',
    email: 'command@safebharat.gov.in',
    role: 'admin'
  });

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    if (role === 'citizen') setActiveTab('citizen_dash');
    else if (role === 'police') setActiveTab('police_dash');
    else if (role === 'bank') setActiveTab('bank_dash');
    else if (role === 'admin') setActiveTab('command_center');
  };

  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user);
    setUserRole(user.role);
    setShowAuthModal(false);
    if (user.role === 'citizen') setActiveTab('citizen_dash');
    else if (user.role === 'police') setActiveTab('police_dash');
    else if (user.role === 'bank') setActiveTab('bank_dash');
    else if (user.role === 'admin') setActiveTab('command_center');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Fixed Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={handleRoleChange}
        selectedLang={selectedLang}
        setSelectedLang={setSelectedLang}
        onTriggerSOS={() => setActiveTab('emergency_dash')}
        onOpenDemo={() => setShowDemoModal(true)}
        onOpenPresentation={() => setShowPresentation(true)}
        onOpenScorecard={() => setShowScorecard(true)}
        onOpenExecutiveModal={() => setShowExecutiveModal(true)}
        onOpenJudgeDemoModal={() => setShowJudgeDemoModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'command_center' && <NationalCommandCenter />}

        {activeTab === 'deploy_center' && <EnterpriseDeploymentCenter />}

        {activeTab === 'data_flow' && <DataFlowExplorer />}

        {activeTab === 'trust_dash' && <TrustDashboard />}

        {activeTab === 'tech_mode' && <TechnicalModeView />}

        {activeTab === 'responsible_ai' && <ResponsibleAIPanel />}

        {activeTab === 'disaster_recovery' && <DisasterRecoveryMode />}

        {activeTab === 'roadmap' && <FutureRoadmap />}

        {activeTab === 'multi_agent' && <MultiAgentHub />}

        {activeTab === 'decision_engine' && <DecisionIntelligenceEngine />}

        {activeTab === 'impact' && <MeasurableImpact />}

        {activeTab === 'architecture' && <SystemArchitecture />}

        {activeTab === 'testing_suite' && <TestingSuite />}

        {activeTab === 'landing' && (
          <LandingPage
            onNavigateTab={setActiveTab}
            onOpenDemo={() => setShowDemoModal(true)}
            onOpenPresentation={() => setShowPresentation(true)}
            onTriggerSOS={() => setActiveTab('emergency_dash')}
          />
        )}

        {activeTab === 'citizen_dash' && (
          <CitizenDashboard
            selectedLang={selectedLang}
            setSelectedLang={setSelectedLang}
            onTriggerSOS={() => setActiveTab('emergency_dash')}
          />
        )}

        {activeTab === 'police_dash' && <PoliceDashboard />}

        {activeTab === 'bank_dash' && <BankDashboard />}

        {activeTab === 'admin_dash' && <AdminDashboard />}

        {activeTab === 'emergency_dash' && <EmergencyDashboard />}

        {activeTab === 'analytics_dash' && <AnalyticsDashboard />}

        {activeTab === 'crime_map' && <CrimeHeatMap />}

        {activeTab === 'network_graph' && <FraudNetworkGraph />}

        {activeTab === 'evidence_vault' && <EvidenceVault />}

        {activeTab === 'digital_twin' && <DigitalTwinSimulator />}

        {activeTab === 'ai_assistant' && (
          <FraudShieldChatbot selectedLang={selectedLang} setSelectedLang={setSelectedLang} />
        )}
      </main>

      {/* Global Government Footer */}
      <Footer />

      {/* Floating Multi-Agent AI Assistant Widget */}
      <FloatingAIAssistant selectedLang={selectedLang} />

      {/* Modals */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showDemoModal && (
        <DemoModeWalkthrough onClose={() => setShowDemoModal(false)} />
      )}

      {showPresentation && (
        <PresentationMode
          onClose={() => setShowPresentation(false)}
          onOpenDemo={() => {
            setShowPresentation(false);
            setShowDemoModal(true);
          }}
        />
      )}

      {showScorecard && (
        <JuryScorecardModal onClose={() => setShowScorecard(false)} />
      )}

      {showExecutiveModal && (
        <ExecutiveModeModal onClose={() => setShowExecutiveModal(false)} />
      )}

      {showJudgeDemoModal && (
        <JudgeQuickDemoModal
          onClose={() => setShowJudgeDemoModal(false)}
          onNavigateTab={setActiveTab}
        />
      )}
    </div>
  );
}

export default App;
