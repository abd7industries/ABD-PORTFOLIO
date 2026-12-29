import { useState } from 'react';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { ImageLightbox, LightboxImage } from './components/ImageLightbox';
import { IntroVideoSection } from './components/IntroVideoSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[#0A1120] text-[#CBD5E1]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A1120]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <IntroVideoSection />
        <AboutExperienceSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onOpenImage={setLightboxImage}
        />
        <SkillsSection />
        <ContactFooter />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenImage={setLightboxImage}
      />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
