import type { ReactNode } from 'react';
import { WorkLink, ProjectCard } from './work';
import { WORK_PROJECTS } from './workData';
import { SERVICES, ResearchExplorer } from './studioPages';
import { OriginalHero } from './originalHero';

export function IndexHome({ navigate, contact }: { navigate: (to: string) => void; onEnquire: (intent: string) => void; contact: ReactNode }) {
  const selected = ['lore', 'postnl', 'ai-interaction-atlas', 'sugar-creek'].map(slug => WORK_PROJECTS.find(p => p.slug === slug)!);
  return <div className="studio-page studio-home">
    <OriginalHero navigate={navigate} />
    <div className="studio-home-content">
    <section className="studio-home-intro" aria-label="About the studio">
      <p>quietloudlab is an applied R&amp;D studio.<br /><br />We work independently and alongside existing teams to invent new products, tools and experiences that shape how we think, create and make sense of the world.</p><div className="studio-links"><WorkLink href="/work" navigate={navigate}>Explore our work</WorkLink><WorkLink href="/contact" navigate={navigate} className="original-hero-cta studio-intro-cta">Start a conversation</WorkLink></div>
    </section>

    {new Date() < new Date('2026-12-16T16:00:00Z') && <aside className="studio-event"><span>Upcoming Event / Dec 16</span><WorkLink href="/speaking/ai-as-design-material-online" navigate={navigate}>AI as a Design Material</WorkLink><WorkLink href="/speaking/ai-as-design-material-online" navigate={navigate}>View workshop & tickets</WorkLink></aside>}

    <section id="selected-work" className="studio-selected" aria-label="Selected work">
      <div className="studio-projects">{selected.map(project => <ProjectCard key={project.slug} project={project} navigate={navigate} />)}</div>
    </section>
    <section id="working-together" className="studio-section studio-home-practice" aria-labelledby="together-heading">
      <div><h2 id="together-heading">We take on commissioned projects, collaborate with studios and stay involved as products evolve.</h2><WorkLink href="/practice" navigate={navigate} className="studio-text-link">How we work together</WorkLink></div>
      <div className="studio-practice-paths">{SERVICES.map(service => <WorkLink key={service.id} href={`/practice#${service.id}`} navigate={navigate}><h3>{service.name}</h3><p>{service.title}</p></WorkLink>)}</div>
    </section>
    <section id="practice" className="studio-section studio-band" aria-labelledby="questions-heading">
      <ResearchExplorer navigate={navigate} compact heading={<h2 id="questions-heading">Research tracks</h2>} introduction={
        <div className="studio-research-footer">
          <WorkLink href="/research" navigate={navigate} className="studio-text-link">Explore our research</WorkLink>
          <div className="studio-research-intro"><p>Our research asks what technology could become. We explore these questions through experiments, commissioned work and tools others can use.</p></div>
        </div>
      } />
    </section>
    {contact}
    </div>
  </div>;
}
