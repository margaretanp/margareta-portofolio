'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { CatCompanion } from '../components/CatCompanion';
import { CvDeckSection } from '../components/CvDeckSection';
import { DocumentViewerModal } from '../components/DocumentViewerModal';
import { ExperienceSection } from '../components/ExperienceSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { LetsWorkTogetherSection } from '../components/LetsWorkTogetherSection';
import { Navbar } from '../components/Navbar';
import { PersonalCorner } from '../components/PersonalCorner';
import { RainbowFluidCanvas } from '../components/RainbowFluidCanvas';
import { ServicesSection } from '../components/ServicesSection';
import { Toast } from '../components/Toast';
import { WorkAndStackSection } from '../components/WorkAndStackSection';
import { PROFILE_INFO } from '../data/portfolioData';
import type { ProjectItem } from '../utils/portfolioLogic';

export default function Home() {
  // Light Mode (#FAFAFA) is default; Custom Cat Cursor is ON by default
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [catEnabled, setCatEnabled] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const handleCopyWhatsapp = useCallback(() => {
    const text = PROFILE_INFO.whatsappDisplay;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
        } catch {
          // Ignore clipboard fallback errors
        }
        document.body.removeChild(textarea);
      });
    }
    showToast('Nomor WhatsApp tersalin!');
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={isDarkMode ? 'dark' : 'light'}
        className="relative min-h-screen overflow-x-clip bg-[#FAFAFA] dark:bg-[#0A0A0B] text-[#111111] dark:text-[#FAFAFA] transition-colors duration-300"
      >
        {/* Interactive Pastel Rainbow Fluid Cursor Trail */}
        <RainbowFluidCanvas isDarkMode={isDarkMode} />

        {/* True Custom Cat Cursor (1:1 hotspot, hides OS cursor on desktop when ON) */}
        <CatCompanion enabled={catEnabled} isDarkMode={isDarkMode} />

        {/* Swiss-Framer Editorial Foreground */}
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode((prev) => !prev)}
            catEnabled={catEnabled}
            onToggleCat={() => setCatEnabled((prev) => !prev)}
          />

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 pb-8 space-y-20 sm:space-y-24">
            <HeroSection
              onCopyWhatsapp={handleCopyWhatsapp}
              onNotify={showToast}
            />
            <ExperienceSection />
            <ServicesSection />
            <WorkAndStackSection onSelectProject={setSelectedProject} />
            <CvDeckSection onPreviewCv={() => setIsCvPreviewOpen(true)} />
            <PersonalCorner />
            <LetsWorkTogetherSection
              onCopyWhatsapp={handleCopyWhatsapp}
              onNotify={showToast}
            />
          </main>

          <Footer onCopyWhatsapp={handleCopyWhatsapp} />
        </div>

        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <DocumentViewerModal isOpen={isCvPreviewOpen} onClose={() => setIsCvPreviewOpen(false)} />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
