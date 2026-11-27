/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type PortfolioTab } from './components/Header';
import { HeroWindow } from './components/HeroWindow';
import { InfoPanel } from './components/InfoPanel';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS, type ProjectItem } from './data/portfolio';

export default function App() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('work');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleScrollToWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 md:px-8 py-6 max-w-6xl mx-auto gap-[72px]">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      {activeTab === 'work' ? (
        <main
          id="panel-work"
          role="tabpanel"
          aria-labelledby="tab-work"
          tabIndex={0}
          className="flex flex-col gap-[72px] focus:outline-none"
        >
          <HeroWindow onScrollToWork={handleScrollToWork} />

          <section id="selected-work" aria-label="Selected Work" className="flex flex-col gap-12">
            <div className="flex items-center justify-between">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] uppercase font-medium text-outline">
                SELECTED WORK
              </span>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline tabular-nums">
                0{PROJECTS.length} PROJECTS
              </span>
            </div>

            <div className="flex flex-col gap-12">
              {PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </section>
        </main>
      ) : (
        <main className="flex-1 flex flex-col justify-start">
          <InfoPanel />
        </main>
      )}

      <Footer onNavigateTab={setActiveTab} />

      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
