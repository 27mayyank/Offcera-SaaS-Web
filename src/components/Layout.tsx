import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CookieBanner } from './CookieBanner';
import { EnquiryModal } from './EnquiryModal';
import { ScrollToTop } from './ScrollToTop';
import { ReadingProgressBar } from './ReadingProgressBar';
import { BackToTopButton } from './BackToTopButton';

export const Layout: React.FC = () => {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedModuleForModal, setSelectedModuleForModal] = useState<string | undefined>();
  const navigate = useNavigate();

  const handleOpenDemoModal = (moduleName?: string) => {
    setSelectedModuleForModal(moduleName);
    setDemoModalOpen(true);
  };

  const handleCookieNavigate = (route: string) => {
    navigate(`/${route}`);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white flex flex-col justify-between relative">
      {/* Scroll restoration helper */}
      <ScrollToTop />

      {/* Top progress bar for reading depth */}
      <ReadingProgressBar />

      {/* Persistent Navbar */}
      <Navbar onRequestDemo={() => handleOpenDemoModal()} />

      {/* Main Page Outlet with smooth page transition */}
      <main className="flex-1 w-full">
        <Outlet context={{ onRequestDemo: handleOpenDemoModal }} />
      </main>

      {/* Footer */}
      <Footer onRequestDemo={() => handleOpenDemoModal()} />

      {/* Cookie consent banner */}
      <CookieBanner onNavigate={(r) => handleCookieNavigate(r)} />

      {/* Floating Back to Top button */}
      <BackToTopButton />

      {/* Global Quick Demo Popup Modal */}
      <EnquiryModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        preselectedModule={selectedModuleForModal}
      />
    </div>
  );
};
