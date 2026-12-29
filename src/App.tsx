import React, { useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MODULE_1_CHAPTERS, MODULE_2_CHAPTERS } from './data/chapters';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { IntroPaperPlane, type IntroStage } from './components/IntroPaperPlane';
import { HomePage } from './pages/HomePage';
import { ModuleOverviewPage } from './pages/ModuleOverviewPage';
import { ChapterPage } from './pages/ChapterPage';
import { QuizPage } from './pages/QuizPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { CertificatePage } from './pages/CertificatePage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [introStage, setIntroStage] = useState<IntroStage>('fly-in');
  const [logoColored, setLogoColored] = useState(false);

  const handleStageChange = useCallback((st: IntroStage) => {
    setIntroStage(st);
    if (st === 'done') setLogoColored(true);
  }, []);

  const handleLogoColorize = useCallback(() => {
    setLogoColored(true);
  }, []);
  const { progress, recordQuiz, resetProgress } = useProgress(
    MODULE_1_CHAPTERS.length
  );

  const m1Passed = MODULE_1_CHAPTERS.filter((c) => progress[c.slug]?.passed).length;
  const m1Pct = Math.round((m1Passed / MODULE_1_CHAPTERS.length) * 100);
  const m2Passed = MODULE_2_CHAPTERS.filter((c) => progress[c.slug]?.passed).length;
  const m2Pct = Math.round((m2Passed / MODULE_2_CHAPTERS.length) * 100);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScrollProvider>
          <IntroPaperPlane
            onStageChange={handleStageChange}
            onLogoColorize={handleLogoColorize}
          />
          <div className="app-shell">
            <Navbar
              theme={theme}
              onToggleTheme={toggleTheme}
              passedCount={m1Passed + m2Passed}
              totalChapters={MODULE_1_CHAPTERS.length + MODULE_2_CHAPTERS.length}
              introStage={introStage}
              logoColored={logoColored}
            />

            <div className="app-content">
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      m1Passed={m1Passed}
                      m1Total={MODULE_1_CHAPTERS.length}
                      m1Pct={m1Pct}
                      m2Passed={m2Passed}
                      m2Total={MODULE_2_CHAPTERS.length}
                      m2Pct={m2Pct}
                    />
                  }
                />
                <Route
                  path="/module-1"
                  element={
                    <ModuleOverviewPage
                      moduleId="module-1"
                      progress={progress}
                      onResetProgress={resetProgress}
                    />
                  }
                />
                <Route
                  path="/module-2"
                  element={
                    <ModuleOverviewPage
                      moduleId="module-2"
                      progress={progress}
                      onResetProgress={resetProgress}
                    />
                  }
                />
                <Route
                  path="/modules/intro-to-stock-markets"
                  element={<Navigate to="/module-1" replace />}
                />
                <Route
                  path="/modules/stocks-and-mutual-funds"
                  element={<Navigate to="/module-2" replace />}
                />
                <Route
                  path="/chapters/:slug"
                  element={<ChapterPage progress={progress} />}
                />
                <Route
                  path="/chapters/:slug/quiz"
                  element={
                    <QuizPage progress={progress} onRecordQuiz={recordQuiz} />
                  }
                />
                <Route
                  path="/book-appointment"
                  element={<BookAppointmentPage />}
                />
                <Route
                  path="/certificate"
                  element={<CertificatePage progress={progress} />}
                />
                <Route
                  path="/services"
                  element={
                    <ServicesPage
                      m1Passed={m1Passed}
                      m1Total={MODULE_1_CHAPTERS.length}
                      m2Passed={m2Passed}
                      m2Total={MODULE_2_CHAPTERS.length}
                    />
                  }
                />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>

            <Footer />
          </div>
        </SmoothScrollProvider>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
