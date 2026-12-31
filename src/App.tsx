/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { WhoAreWeSection } from './components/WhoAreWeSection';
import { ProgramsSection } from './components/ProgramsSection';
import { Projects2027Section } from './components/Projects2027Section';
import { AnnualProposal2027Section } from './components/AnnualProposal2027Section';
import { StoriesSection } from './components/StoriesSection';
import { ImpactSection } from './components/ImpactSection';
import { TransparencySection } from './components/TransparencySection';
import { PartnersSection } from './components/PartnersSection';
import { FindUsOnGoogleSection } from './components/FindUsOnGoogleSection';
import { FooterSection } from './components/FooterSection';
import {
  DonateModal,
  CertificateModal,
  ProgramModal,
  StoryModal,
  ContactModal,
  InfoModal,
} from './components/SiteModals';
import { MemorandumPdfModal } from './components/MemorandumPdfModal';
import type { ProgramItem, StoryItem } from './data/siteContent';
import { getRouteByPath, normalizePathname } from './data/seoRoutes';
import { LanguageProvider } from './i18n/LanguageContext';
import { SeoHead } from './components/SeoHead';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(window.location.pathname),
  );
  const [donateOpen, setDonateOpen] = useState(false);
  const [donateProgram, setDonateProgram] = useState<string | undefined>(undefined);
  const [contactOpen, setContactOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [memorandumOpen, setMemorandumOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);

  const scrollToRouteSection = useCallback((path: string, behavior: ScrollBehavior = 'smooth') => {
    const route = getRouteByPath(path);
    if (route.path === '/') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(route.sectionId);
    if (target) {
      target.scrollIntoView({ behavior });
    }
  }, []);

  const navigateToPath = useCallback(
    (path: string) => {
      const normalized = normalizePathname(path);
      const search = window.location.search || '';
      const targetUrl = `${normalized}${search}`;
      const currentUrl = `${normalizePathname(window.location.pathname)}${search}`;
      if (currentUrl !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setCurrentPath(normalized);
      scrollToRouteSection(normalized, 'smooth');
    },
    [scrollToRouteSection],
  );

  // When a visitor lands directly on a clean URL like /programs or /projects-2027,
  // scroll directly to that section after initial paint.
  useEffect(() => {
    const initialPath = normalizePathname(window.location.pathname);
    if (initialPath !== '/') {
      const timer = window.setTimeout(() => {
        scrollToRouteSection(initialPath, 'smooth');
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [scrollToRouteSection]);

  // Keep section position and SEO metadata synced on browser Back/Forward
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setCurrentPath(nextPath);
      scrollToRouteSection(nextPath, 'smooth');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToRouteSection]);

  const openDonate = (programTitle?: string) => {
    setDonateProgram(programTitle);
    setDonateOpen(true);
  };

  return (
    <LanguageProvider>
      <SeoHead currentPath={currentPath} />
      <div className="min-h-screen w-full bg-white text-[#111111] overflow-x-clip">
        <main>
        <HeroSection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
          onNavigatePath={navigateToPath}
        />
        <WhoAreWeSection
          onLearnAboutClick={() => setInfoTopic('Our Mission')}
          onDonateClick={openDonate}
        />
        <ProgramsSection onSelectProgram={setSelectedProgram} />
        <Projects2027Section
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
        />
        <AnnualProposal2027Section />
        <StoriesSection onSelectStory={setSelectedStory} />
        <ImpactSection
          onDiscoverImpactClick={() => setInfoTopic('Verified Stewardship')}
          onDonateClick={openDonate}
        />
        <TransparencySection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
          onViewCertificate={() => setCertificateOpen(true)}
          onViewMemorandum={() => setMemorandumOpen(true)}
        />
        <PartnersSection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
        />
        <FindUsOnGoogleSection />
      </main>

      <FooterSection
        onDonateClick={openDonate}
        onContactClick={() => setContactOpen(true)}
        onInfoLinkClick={(label) => setInfoTopic(label)}
        onNavigatePath={navigateToPath}
      />

      <DonateModal
        open={donateOpen}
        initialProgram={donateProgram}
        onClose={() => setDonateOpen(false)}
      />

      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
      />

      <MemorandumPdfModal
        open={memorandumOpen}
        onClose={() => setMemorandumOpen(false)}
      />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onDonateForProgram={(programTitle) => openDonate(programTitle)}
      />

      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onDonateForProgram={(programTitle) => openDonate(programTitle)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onDonateClick={() => openDonate()}
      />

        <InfoModal
          topic={infoTopic}
          onClose={() => setInfoTopic(null)}
          onDonateClick={() => openDonate()}
        />

        <WhatsAppWidget />
      </div>
    </LanguageProvider>
  );
}
