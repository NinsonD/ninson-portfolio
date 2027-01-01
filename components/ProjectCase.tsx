'use client';
import { useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/lib/projects';
import ProjectVisual from './ProjectVisual';
import ProjectVideo from './ProjectVideo';
import { TransitionLink } from './PageTransitions';

gsap.registerPlugin(ScrollTrigger);
export default function ProjectCase({ project, next }: { project: Project; next: Project }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || localStorage.getItem('portfolio-motion') === 'off') return;
    const context = gsap.context(() => {
      gsap.from('.case-heading-inner', { yPercent: 105, duration: 1.1, delay: .45, ease: 'power3.out' });
      gsap.utils.toArray<HTMLElement>('.case-reveal').forEach(element => {
        gsap.from(element, { y: 45, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 95%', once: true } });
      });
      // Measure sections in normal flow; animate their children so transforms never change trigger positions.
      gsap.fromTo('.case-cover-inner', { y: 45, scale: .96 }, { y: -35, scale: 1, ease: 'none', scrollTrigger: { trigger: '.case-cover', start: 'top bottom', end: 'bottom top', scrub: .65 } });
      if (root.current?.querySelector('.case-film')) gsap.fromTo('.case-film .case-video-stage', { scale: .94 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.case-film', start: 'top 95%', end: 'top 20%', scrub: .6 } });
      gsap.utils.toArray<HTMLElement>('.case-images figure').forEach(figure => {
        gsap.fromTo(figure.querySelector('a'), { scale: .95 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: figure, start: 'top bottom', end: 'top 25%', scrub: .65 } });
      });
      const responsive = gsap.matchMedia();
      responsive.add({ desktop: '(min-width: 801px)', mobile: '(max-width: 800px)' }, match => {
        const distance = match.conditions?.desktop ? 65 : 20;
        gsap.utils.toArray<HTMLElement>('.case-mobile-frames figure').forEach((figure, index) => {
          gsap.fromTo(figure, { y: index % 2 ? -distance : distance }, { y: index % 2 ? distance : -distance, ease: 'none', scrollTrigger: { trigger: '.case-mobile', start: 'top bottom', end: 'bottom top', scrub: .7 } });
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('portfolio:entered', refresh, { once: true });
      return () => { responsive.revert(); window.removeEventListener('portfolio:entered', refresh); };
    }, root);
    return () => context.revert();
  }, [project.slug]);
  const recording = project.gallery?.find(item => item.kind === 'video');
  const images = project.gallery?.filter(item => item.kind === 'image') ?? [];
  return <main ref={root} className={`case-page case-${project.slug}`}>
    <a className="skip-link" href="#case-content">Skip to project</a>
    <header className="case-nav"><TransitionLink href="/" label="Back home" className="wordmark" aria-label="Ninson Dobiyas home">n<span className="brand-arrow"><ArrowUpRight size="1em" strokeWidth={2.5} aria-hidden="true"/></span></TransitionLink><TransitionLink href="/#work" label="Selected work" className="case-back"><ArrowLeft size={17}/> All work</TransitionLink><a href="mailto:ninsond69@gmail.com">Let’s connect <ArrowUpRight size={17}/></a></header>
    <section className="case-hero section-shell" id="case-content"><div className="case-eyebrow"><span>{project.category} / {project.category === 'Explorations' ? 'Development exploration' : 'Selected project'}</span><span className="case-signature">NINSON DOBIYAS <ArrowUpRight size={14} aria-hidden="true"/></span></div><h1 tabIndex={-1}><span className="case-heading-inner">{project.title}<span className="case-period">.</span></span></h1><div className="case-intro"><p>{project.label}</p><a href="#project-preview" className="case-scroll" aria-label="Scroll to project preview"><ArrowDown size={25}/></a></div><div className="case-facts"><div><span>THE PROJECT</span><p>{project.description}</p></div><div><span>BUILT AROUND</span><p>{project.stack.join(' / ')}</p></div><div><span>TAKE A LOOK</span><a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel || 'Visit live website'} <ArrowUpRight size={18}/></a><a href={`https://github.com/NinsonD/${project.repository}`} target="_blank" rel="noopener noreferrer">View repository <Github size={16}/></a></div></div></section>
    <section id="project-preview" className="case-cover case-reveal" aria-label={`${project.title} preview`}><div className="case-cover-inner"><ProjectVisual slug={project.slug} media={project.media}/></div><a className="case-live-circle" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel ? 'View project' : 'Explore live'} <ArrowUpRight size={23}/></a></section>
    <section className="case-story section-shell case-reveal"><span className="eyebrow">A CLOSER LOOK</span><div><h2>{project.slug === 'skyline' ? 'Spaces worth seeing.\nA website to match.' : project.category === 'Applications' ? 'An interface with\na job to do.' : project.category === 'Explorations' ? 'Room to play.\nPlenty to learn.' : 'From first impression\nto the finer details.'}</h2><p>{project.overview || (project.slug === 'skyline' ? 'An interior business has a visual story to tell. The website brings Skyline’s services and completed spaces together, giving visitors a way to explore the business and its work.' : project.description)}</p>{project.highlights && <ul className="case-highlights">{project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}{project.note && <p className="case-note">{project.note}</p>}</div></section>
    {recording && <section className="case-film section-shell case-reveal"><div className="case-media-label"><span>THE WEBSITE, IN MOTION</span><span>TAKE A LOOK AROUND.</span></div><ProjectVideo key={recording.src} media={recording}/></section>}
    {images.length > 0 ? <section className="case-images section-shell" aria-label="Project screenshots">{images.map((image, index) => <figure key={image.src} className={`case-reveal case-shot-${index}`}><a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${image.alt}`}><img src={image.src} alt={image.alt} loading="lazy" width={image.width || 1920} height={image.height || 1080}/></a><figcaption><span>{image.alt}</span><ArrowUpRight size={16}/></figcaption></figure>)}</section> : <section className="case-pending section-shell"><span className="eyebrow">MORE OF THE PICTURE, SOON.</span><p>Screenshots are on their way.<br/>You can explore the project link below.</p><a className="underlined-link" href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel || 'Open live project'} <ArrowUpRight size={18}/></a></section>}
    {project.mobileGallery?.length ? <section className="case-mobile section-shell" aria-labelledby="mobile-showcase-title"><div className="case-mobile-intro case-reveal"><span className="eyebrow">THE SMALL-SCREEN EDITION</span><h2 id="mobile-showcase-title">Same story.<br/>Smaller screen.</h2><p>A closer look at {project.title} on a smaller screen.</p></div><div className="case-mobile-frames">{project.mobileGallery.map(image => <figure key={image.src}><a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${image.alt}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy"/></a><figcaption>{image.alt}</figcaption></figure>)}</div></section> : null}
    <section className="case-next section-shell"><span className="eyebrow">NEXT PROJECT</span><TransitionLink href={`/work/${next.slug}`} label={next.title} className="case-next-link"><h2>{next.title}</h2><span className="case-next-arrow"><ArrowUpRight/></span></TransitionLink><div className="case-footer"><TransitionLink href="/#work" label="Selected work"><ArrowLeft size={16}/> Back to all work</TransitionLink><a href="mailto:ninsond69@gmail.com">Let’s connect <ArrowUpRight size={16}/></a><span>© {new Date().getFullYear()} NINSON DOBIYAS</span></div></section>
  </main>;
}
