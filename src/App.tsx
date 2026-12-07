/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { WhoAreWeSection } from './components/WhoAreWeSection';
import { ProgramsSection } from './components/ProgramsSection';
import { Projects2027Section } from './components/Projects2027Section';
import { StoriesSection } from './components/StoriesSection';
import { ImpactSection } from './components/ImpactSection';
import { TransparencySection } from './components/TransparencySection';
import { PartnersSection } from './components/PartnersSection';
import { FooterSection } from './components/FooterSection';
import {
  DonateModal,
  CertificateModal,
  ProgramModal,
  StoryModal,
  ContactModal,
  InfoModal,
} from './components/SiteModals';
import type { ProgramItem, StoryItem } from './data/siteContent';
import { LanguageProvider } from './i18n/LanguageContext';
import { SeoHead } from './components/SeoHead';

export default function App() {
  const [donateOpen, setDonateOpen] = useState(false);
  const [donateProgram, setDonateProgram] = useState<string | undefined>(undefined);
  const [contactOpen, setContactOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [infoTopic, setInfoTopic] = useState<string | null>(null);

  const openDonate = (programTitle?: string) => {
    setDonateProgram(programTitle);
    setDonateOpen(true);
  };

  return (
    <LanguageProvider>
      <SeoHead />
      <div className="min-h-screen w-full bg-white text-[#111111] overflow-x-clip">
        <main>
        <HeroSection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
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
        <StoriesSection onSelectStory={setSelectedStory} />
        <ImpactSection
          onDiscoverImpactClick={() => setInfoTopic('Verified Stewardship')}
          onDonateClick={openDonate}
        />
        <TransparencySection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
          onViewCertificate={() => setCertificateOpen(true)}
        />
        <PartnersSection
          onDonateClick={openDonate}
          onContactClick={() => setContactOpen(true)}
        />
      </main>

      <FooterSection
        onDonateClick={openDonate}
        onContactClick={() => setContactOpen(true)}
        onInfoLinkClick={(label) => setInfoTopic(label)}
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
      </div>
    </LanguageProvider>
  );
}
