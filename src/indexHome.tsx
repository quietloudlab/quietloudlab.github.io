import type { ReactNode } from 'react';
import { WorkLink, ProjectCard, cardSpan } from './work';
import { WORK_PROJECTS } from './workData';
import { SERVICES, ResearchExplorer } from './studioPages';
import { ServiceDrawing } from './glyphs';
import { Lines } from './signal';
import { AtlasSample } from './scenes';
import { OriginalHero } from './originalHero';

export function IndexHome({ navigate, contact }: { navigate: (to: string) => void; onEnquire: (intent: string) => void; contact: ReactNode }) {
  const selected = ['lore', 'otherside-journal', 'ai-interaction-atlas', 'postnl'].map(slug => WORK_PROJECTS.find(p => p.slug === slug)!);
  return <div className="studio-page studio-home">
    <OriginalHero navigate={navigate} />
    <div className="studio-home-content">
    <section className="studio-home-intro" aria-label="About the studio">
      <p><Lines text="We solve difficult human–AI interaction problems and invent products, tools and experiences that expand what people can do." /></p><div className="studio-links"><WorkLink href="/work" navigate={navigate} className="index-button index-button-solid">Explore our work</WorkLink><WorkLink href="/contact" navigate={navigate} className="arrow-link">Start a conversation</WorkLink></div>
    </section>

    {new Date() < new Date('2026-12-16T16:00:00Z') && <aside className="studio-event"><span>Upcoming Event / Dec 16</span><WorkLink href="/speaking/ai-as-design-material-online" navigate={navigate}>AI as a Design Material</WorkLink><WorkLink href="/speaking/ai-as-design-material-online" navigate={navigate}>View workshop & tickets</WorkLink></aside>}

    <section id="selected-work" className="studio-selected" aria-label="Selected work">
      <div className="studio-projects">{selected.map((project, i) => <ProjectCard key={project.slug} project={project} navigate={navigate} span={cardSpan(i, selected.length)} />)}</div>
    </section>
    <section id="working-together" className="studio-section studio-home-practice" aria-labelledby="together-heading">
      <div><h2 id="together-heading"><Lines text="We help teams discover what their technology could enable people to do that isn’t possible today." /></h2><WorkLink href="/practice" navigate={navigate} className="arrow-link">How we work together</WorkLink></div>
      <div className="studio-practice-paths">{SERVICES.map(service => <WorkLink key={service.id} href={`/practice#${service.id}`} navigate={navigate}><ServiceDrawing kind={service.id} /><h3>{service.name}</h3><p>{service.title}</p></WorkLink>)}</div>
    </section>
    <section id="practice" className="studio-section studio-band" aria-labelledby="questions-heading">
      <ResearchExplorer navigate={navigate} compact heading={<h2 id="questions-heading">Research tracks</h2>} introduction={
        <div className="research-note"><p>Our independent research investigates how technology can expand human capabilities. What we discover informs our commissioned work, experiments and the tools we share.</p><WorkLink href="/research" navigate={navigate} className="arrow-link">Explore our research</WorkLink></div>
      } />
    </section>
    <section className="studio-section home-tools" aria-labelledby="tools-heading">
      <div><h2 id="tools-heading"><Lines text="Tools to think with. Things to build upon." /></h2><p>A shared vocabulary for describing how people and AI work together. The Atlas helps you connect human actions, AI capabilities, data and constraints, and make the decisions behind an experience explicit.</p><WorkLink href="/tools" navigate={navigate} className="arrow-link">Use our tools</WorkLink></div>
      <AtlasSample />
    </section>
    {contact}
    </div>
  </div>;
}
