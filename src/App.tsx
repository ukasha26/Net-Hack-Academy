import React, { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ModulePage } from './pages/ModulePage';
import { TerminalSimulatorPage } from './pages/TerminalSimulatorPage';
import { PacketInspectorPage } from './pages/PacketInspectorPage';
import { RevisionDeckPage } from './pages/RevisionDeckPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { CapstoneCtfPage } from './pages/CapstoneCtfPage';
import { CertificatePage } from './pages/CertificatePage';
import { CareerRoadmapPage } from './pages/CareerRoadmapPage';
import { LegalEthicsPage } from './pages/LegalEthicsPage';

// Lazy-load heavier React Flow network playground canvas with a skeleton fallback
const NetworkPlaygroundPage = lazy(() =>
  import('./pages/NetworkPlaygroundPage').then((m) => ({ default: m.NetworkPlaygroundPage }))
);

const SceneSkeleton: React.FC = () => (
  <div className="rounded-2xl bg-[#11182E] border border-white/10 p-8 space-y-4 animate-pulse">
    <div className="h-6 w-56 rounded bg-white/10" />
    <div className="h-80 w-full rounded-xl bg-white/5" />
  </div>
);

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        <Route
          path="/dashboard"
          element={
            <AppShell>
              <DashboardPage />
            </AppShell>
          }
        />
        <Route
          path="/module/:moduleId"
          element={
            <AppShell>
              <ModulePage />
            </AppShell>
          }
        />
        <Route
          path="/playground"
          element={
            <AppShell>
              <Suspense fallback={<SceneSkeleton />}>
                <NetworkPlaygroundPage />
              </Suspense>
            </AppShell>
          }
        />
        <Route
          path="/terminal"
          element={
            <AppShell>
              <TerminalSimulatorPage />
            </AppShell>
          }
        />
        <Route
          path="/inspector"
          element={
            <AppShell>
              <PacketInspectorPage />
            </AppShell>
          }
        />
        <Route
          path="/revision"
          element={
            <AppShell>
              <RevisionDeckPage />
            </AppShell>
          }
        />
        <Route
          path="/glossary"
          element={
            <AppShell>
              <GlossaryPage />
            </AppShell>
          }
        />
        <Route
          path="/ctf"
          element={
            <AppShell>
              <CapstoneCtfPage />
            </AppShell>
          }
        />
        <Route
          path="/certificate"
          element={
            <AppShell>
              <CertificatePage />
            </AppShell>
          }
        />
        <Route
          path="/roadmap"
          element={
            <AppShell>
              <CareerRoadmapPage />
            </AppShell>
          }
        />
        <Route
          path="/ethics"
          element={
            <AppShell>
              <LegalEthicsPage />
            </AppShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
