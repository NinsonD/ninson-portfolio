'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk, CornerDownRight, Check, ChevronDown, Code2, Copy, Download, Github, Linkedin, Mail, Menu, MoveUpRight, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, featuredProjects, galleryProjects } from '@/lib/projects';
import ProjectVisual from './ProjectVisual';
import SkillIcon from './SkillIcon';
import CareerStack from './CareerStack';
import { TransitionLink } from './PageTransitions';

gsap.registerPlugin(ScrollTrigger);
const email = 'ninsond69@gmail.com';
const linkedin = 'https://ae.linkedin.com/in/ninson-dobiyas-0a5744356';
const cv = '#careers';
const careerPaths = [
  { title: 'Forward Deployed Engineering (FDE)', line: 'Less handoff. More hands-on.', description: 'Targeting associate-level FDE and technical solutions roles: understand customer workflows, build practical integrations, deploy software and support users.', evidence: 'In practice: HR-controlled SupplyDesk, customer ERP integration, internal quotation tools, workflow QA and client POS deployments.', href: '/assets/Ninson-Dobiyas-FDE-CV.pdf', action: 'FDE CV' },
  { title: 'Full Stack Development', line: 'Your next app? I could be your type.', description: 'React and Next.js interfaces, Node.js and Laravel backends, APIs, e-commerce and internal business tools.', evidence: 'In practice: four corporate website streams, e-commerce workflows, document-safe quotation changes and PHP/MySQL estimation tools.', href: '/assets/Ninson-Dobiyas-Full-Stack-CV.pdf', action: 'Full Stack CV' },
  { title: 'IT & Application Support', line: 'Good with people. Patient with printers.', description: 'End-user troubleshooting, Microsoft 365 support, ERP/POS setup, staff onboarding and business application support.', evidence: 'In practice: POS setup and training, cloud-hosted Frappe, local Focus server support, PHP troubleshooting and backup restoration.', href: '/assets/Ninson-Dobiyas-IT-Support-CV.pdf', action: 'IT Support CV' },
];

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);
  const revealed = useRef(new WeakSet<Element>());
  const [menuOpen,setMenuOpen] = useState(false);
  const [motion,setMotion] = useState(true);
  const [reduced,setReduced] = useState(false);
  const [filter,setFilter] = useState('All');
  const [copyState,setCopyState] = useState('');
  const [time,setTime] = useState('');
  const shouldAnimate = motion && !reduced;

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion',!shouldAnimate);
    return () => document.documentElement.classList.remove('reduce-motion');
  },[shouldAnimate]);

  useEffect(() => { ScrollTrigger.refresh(true); },[filter]);

  useEffect(() => {
    const header = root.current?.querySelector('.site-header');
    const updateHeader = () => header?.classList.toggle('is-scrolled',window.scrollY > 70);
    updateHeader();
    window.addEventListener('scroll',updateHeader,{passive:true});
    return () => window.removeEventListener('scroll',updateHeader);
  },[]);

  useEffect(() => {
    setMotion(localStorage.getItem('portfolio-motion') !== 'off');
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update(); preference.addEventListener('change',update);
    const updateTime = () => setTime(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()));
    updateTime(); const timer = setInterval(updateTime,60000);
    return () => {preference.removeEventListener('change',update);clearInterval(timer);};
  },[]);

  useLayoutEffect(() => {
    if (!shouldAnimate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    const desktop = gsap.matchMedia();
    const context = gsap.context(() => {
      gsap.set('.hero-portrait',{xPercent:-50,x:0});
      if (!introPlayed.current && window.scrollY < 100) {
        introPlayed.current = true;
        const intro = gsap.timeline({delay:.65,defaults:{ease:'power3.out'}});
        intro.from('.hero-name .name-inner',{yPercent:115,duration:1.1,stagger:.1},.05)
          .fromTo('.hero-portrait img',{y:50,opacity:0},{y:0,opacity:1,duration:1.1},.2)
          .fromTo('.hero-meta, .hero-caption, .hero-actions, .hero-location',{y:14,opacity:0},{y:0,opacity:1,duration:.7,stagger:.1},.5);
      }
      gsap.to('.page-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.documentElement,start:'top top',end:'bottom bottom',scrub:true}});
      const heroTimeline = gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.35}});
      heroTimeline.to('.name-first',{xPercent:-12,ease:'none'},0)
        .to('.name-last',{xPercent:12,ease:'none'},0)
        .to('.hero-portrait',{yPercent:12,scale:1.08,ease:'none'},0)
        .to('.hero-orbit',{rotation:70,ease:'none'},0);
      gsap.to('.intro-word',{color:'#f2f5fa',stagger:.12,ease:'none',scrollTrigger:{trigger:'.intro-statement',start:'top 80%',end:'bottom 50%',scrub:.5}});
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
        if (revealed.current.has(element) || element.getBoundingClientRect().top < window.innerHeight * .9) {
          gsap.set(element,{y:0,opacity:1});
          revealed.current.add(element);
        } else {
          gsap.fromTo(element,{y:24,opacity:0},{y:0,opacity:1,duration:.7,ease:'power3.out',onComplete:()=>{revealed.current.add(element);},scrollTrigger:{trigger:element,start:'top 92%',once:true}});
        }
      });
      gsap.fromTo('.depth-stage', {y:35, rotateX:8}, {y:0, rotateX:0, ease:'none', scrollTrigger:{trigger:'.role-carousel',start:'top bottom',end:'center center',scrub:.6}});
      gsap.to('.marquee-inner',{xPercent:-18,ease:'none',scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:.35}});
      desktop.add('(min-width: 901px) and (min-height: 780px)',() => {
        const cards = gsap.utils.toArray<HTMLElement>('.featured-card');
        const markers = gsap.utils.toArray<HTMLElement>('.project-scroll-marker');
        cards.slice(0,-1).forEach((card,index) => {
          // Measure a normal-flow marker, never the sticky/transformed card itself.
          gsap.timeline({scrollTrigger:{trigger:markers[index+1],start:'top 85%',end:'top 110px',scrub:.25,invalidateOnRefresh:true}})
            .fromTo(card,{scale:1},{scale:.98,ease:'none',force3D:true},0)
            .fromTo(card.querySelector('.card-shade'),{opacity:0},{opacity:.12,ease:'none'},0);
        });
        gsap.to('.about-photo img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.about-photo',start:'top bottom',end:'bottom top',scrub:1}});
      });
      document.fonts.ready.then(() => {if(!disposed) ScrollTrigger.refresh(true);});
    },root);
    return () => {disposed = true;desktop.revert();context.revert();};
  },[shouldAnimate]);

  useEffect(() => {
    const escape = (event:KeyboardEvent) => { if(event.key==='Escape') setMenuOpen(false); };
    const desktopMenu = window.matchMedia('(min-width: 901px)');
    const closeDesktopMenu = () => {if(desktopMenu.matches) setMenuOpen(false);};
    document.addEventListener('keydown',escape);
    desktopMenu.addEventListener('change',closeDesktopMenu);
    return () => {document.removeEventListener('keydown',escape);desktopMenu.removeEventListener('change',closeDesktopMenu);};
  },[]);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {await navigator.clipboard.writeText(email);setCopyState('Email copied');}
    catch {setCopyState('Use the email link to get in touch.');}
    setTimeout(() => setCopyState(''),3000);
  };
  const visibleProjects = galleryProjects.filter(project => filter==='All' || project.category===filter);

  return <div ref={root} className={`portfolio${!shouldAnimate?' motion-off':''}`}>
    <a className="skip-link" href="#main">Skip to content</a><div className="page-progress" aria-hidden="true"/>
    <header className="site-header"><a className="wordmark" href="#home" aria-label="Ninson Dobiyas home">n<span className="brand-arrow"><ArrowUpRight size="1em" strokeWidth={2.5} aria-hidden="true"/></span><span className="wordmark-label">NINSON DOBIYAS</span></a><nav className="desktop-nav" aria-label="Main navigation"><a href="#work">Work <sup>{projects.length}</sup></a><a href="#about">About</a><a href="#experience">Experience</a><a href="#careers">CVs</a></nav><div className="nav-end"><a className="nav-contact" href="mailto:ninsond69@gmail.com">Let’s connect <ArrowUpRight size={15}/></a><button className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?'Close navigation':'Open navigation'}>{menuOpen?<X size={22}/>:<Menu size={22}/>}</button></div></header>
    <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}><a href="#work" onClick={closeMenu}>Work <ArrowUpRight/></a><a href="#about" onClick={closeMenu}>About <ArrowUpRight/></a><a href="#experience" onClick={closeMenu}>Experience <ArrowUpRight/></a><a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight/></a></nav>
    <main id="main">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true"/><div className="hero-glow" aria-hidden="true"/><div className="hero-depth-field" aria-hidden="true"><span/><span/><span/></div>
        <div className="hero-meta"><span className="hero-professions"><span>FULL STACK DEVELOPER</span><span>OPEN TO FDE · IT SUPPORT</span></span><span className="availability"><i/> OPEN TO FULL-TIME OPPORTUNITIES</span></div>
        <h1 className="hero-name" id="hero-title" tabIndex={-1}><span className="name-line name-first"><span className="name-inner">NINSON</span></span><span className="name-line name-last"><span className="name-inner">DOBIYAS<span className="name-period">.</span></span></span></h1>
        <div className="hero-orbit" aria-hidden="true"><span className="orbit-point"/></div>
        <div className="hero-portrait"><img src="/assets/ninson-cutout.webp" alt="Ninson Dobiyas wearing a dark shirt and sunglasses" fetchPriority="high" onLoad={()=>ScrollTrigger.refresh(true)}/></div>
        <div className="hero-caption"><span className="eyebrow">FULL STACK. FULL OF POSSIBILITIES.</span><p>I build it. I ship it.<br/><span>I help keep it running.</span></p><span className="hero-aside">A good catch. A better troubleshooter.</span></div>
        <div className="hero-actions"><a href="#work" className="hero-work-link">Explore my work <ArrowDownRight size={21}/></a><a href={cv} className="hero-cv-link">Choose your CV <ArrowUpRight size={14}/></a></div>
        <div className="hero-location"><span>DUBAI, UAE</span><span>25.2048° N · 55.2708° E</span></div>
        <a className="scroll-cue" href="#intro"><span>SCROLL TO GET TO KNOW ME</span><ArrowDown size={16}/></a>
        <div className="hero-bottom-note"><Code2 size={13}/><span>CODE. DEPLOYMENTS. PEOPLE.</span></div>
      </section>

      <section className="intro section-shell" id="intro"><div className="section-eyebrow"><span>GOOD DESIGN MEETS GOOD LOGIC.</span><span><ArrowDownRight size={18} aria-hidden="true"/></span></div><div className="intro-layout"><span className="section-index">THE SHORT VERSION</span><div><h2 className="intro-statement" aria-label="I build the app, help ship it, and stay for the troubleshooting.">{'I build the app, help ship it, and stay for the troubleshooting.'.split(' ').map((word,index)=><span key={index} className="intro-word" aria-hidden="true">{word} </span>)}</h2><div className="intro-bottom"><p>Full stack development, IT support and deployment work. I connect the interface, the systems behind it and the people using it. You could say I like seeing the whole thing through.</p><a href="#about" className="underlined-link">More about me <ArrowUpRight size={16}/></a></div></div></div></section>

      <section className="careers section-shell" id="careers" aria-labelledby="careers-title">
        <div className="section-eyebrow"><span>ONE HUMAN. A FEW USEFUL TALENTS.</span><span>OPEN TO FULL-TIME ROLES</span></div>
        <div className="section-heading"><h2 id="careers-title">I do a bit of everything.<br/><span>What’s your type?</span></h2><CareerStack /></div>
        <div className="career-grid">{careerPaths.map(path => <article className="career-card" key={path.action}>
          <h3>{path.title}</h3><p className="career-line">{path.line}</p><p>{path.description}</p><p className="career-evidence">{path.evidence}</p>
          <a className="underlined-link" href={path.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${path.action} PDF`}>{path.action} <Download size={16}/></a>
        </article>)}</div>
      </section>

      <section className="featured section-shell" id="work" aria-labelledby="work-title"><div className="section-eyebrow"><span>SELECTED WORK</span><span>FOUR PROJECTS. DIFFERENT CHALLENGES.</span></div><div className="section-heading" data-reveal><h2 id="work-title">Less talk.<br/><span>More things built.</span></h2><p>A mix of client work, practical tools<br/>and a little creative curiosity.</p></div>
        <div className="featured-stack">{featuredProjects.map((project,index)=><Fragment key={project.id}><div className="project-scroll-marker" aria-hidden="true"/><article className={`featured-card card-${project.slug}`} key={project.id}><span className="card-shade" aria-hidden="true"/><div className="featured-card-top"><span>0{index+1} / 04</span><span>{project.category.toUpperCase()} <i/></span></div><div className="featured-card-body"><div className="featured-copy"><span className="eyebrow">{project.label}</span><h3>{project.title}</h3><p>{project.description}</p><div className="stack-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-actions"><TransitionLink className="project-detail-button" href={`/work/${project.slug}`} label={project.title}>Explore project <ArrowUpRight size={17}/></TransitionLink><a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel || 'Visit'} ${project.title}`} className="project-live-link"><ArrowUpRight size={22}/></a></div></div><TransitionLink href={`/work/${project.slug}`} label={project.title} className="project-preview-link" aria-label={`Explore ${project.title}`}><ProjectVisual slug={project.slug} media={project.media}/><span className="project-preview-caption" aria-hidden="true">View project <ArrowUpRight size={17}/></span></TransitionLink></div><div className="featured-card-footer"><span>{project.category==='Explorations'?'DEVELOPMENT EXPLORATION':project.slug==='knauf'?'APPLICATION IN DEVELOPMENT':'DESIGN-AWARE DEVELOPMENT'}</span><a href={project.url} target="_blank" rel="noopener noreferrer">View live <ArrowUpRight size={11}/></a></div></article></Fragment>)}</div>
      </section>

      <section className="archive section-shell" aria-labelledby="archive-title"><div className="archive-top" data-reveal><div><span className="eyebrow">THERE’S MORE WHERE THAT CAME FROM.</span><h2 id="archive-title">A few more tabs.</h2></div><div className="project-filters" aria-label="Filter more projects">{['All','Applications','Websites','Explorations'].map(item=><button key={item} onClick={()=>setFilter(item)} className={filter===item?'active':''} aria-pressed={filter===item}>{item}{item==='All'&&<sup>{galleryProjects.length}</sup>}</button>)}</div></div><div className="archive-list" aria-live="polite">{visibleProjects.map(project=><article className="archive-row" key={project.id}><span className={`archive-mark mark-${project.slug}`} aria-hidden="true">{project.title.split(' ').map(word=>word[0]).slice(0,2).join('')}</span><TransitionLink className="archive-project-title" href={`/work/${project.slug}`} label={project.title}><h3>{project.title}</h3><span>{project.label}</span></TransitionLink><span className="archive-category">{project.category}</span><a href={project.url} className="archive-link" target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel || 'Visit'} ${project.title}`}><ArrowUpRight size={22}/></a></article>)}</div><a className="github-note" href="https://github.com/NinsonD" target="_blank" rel="noopener noreferrer"><Github size={15}/> More code, experiments & works in progress <ArrowUpRight size={13}/></a></section>

      <div className="marquee" aria-hidden="true"><div className="marquee-inner">FRONTEND <span><Asterisk size="1em" strokeWidth={1.6}/></span> BACKEND <span><Asterisk size="1em" strokeWidth={1.6}/></span> EVERYTHING BETWEEN <span><Asterisk size="1em" strokeWidth={1.6}/></span> FRONTEND <span><Asterisk size="1em" strokeWidth={1.6}/></span> BACKEND <span><Asterisk size="1em" strokeWidth={1.6}/></span> EVERYTHING BETWEEN <span><Asterisk size="1em" strokeWidth={1.6}/></span></div></div>

      <section className="about section-shell" id="about" aria-labelledby="about-title"><div className="section-eyebrow"><span>THE PERSON BEHIND THE PIXELS</span><span>BASED IN DUBAI. BUILDING FOR THE WEB.</span></div><div className="about-layout"><div className="about-visual" data-reveal><div className="about-photo"><img src="/assets/ninson-about.jpeg" alt="Ninson in a blue-lit gym wearing headphones" loading="lazy"/></div><span className="photo-note"><span>OFFLINE, OCCASIONALLY.</span><ArrowDownRight size={16}/></span><div className="photo-sticker"><Code2 size={21}/><span>BUILT WITH<br/>CURIOSITY.</span></div></div><div className="about-content" data-reveal><span className="eyebrow">HEY, I’M NINSON.</span><h2 id="about-title">Your developer.<br/>Your IT person.<br/><span>Quite the catch.</span></h2><p className="about-lead">I like clean interfaces, smooth releases and making someone’s “it stopped working” day a little less dramatic.</p><p>I build responsive websites, e-commerce experiences and workflow applications with React, Next.js, Node.js and Laravel. I also work on deployments and IT support. Frontend chemistry, backend logic and a little patience with the office printer.</p><p>My work spans multi-branch IT and application support, websites and e-commerce, social media and content, and in-house and client software delivery. I’ve built tools for material requests, quotation workflows and customer data integration, alongside local AI chatbot and automation prototypes.</p><div className="human-note"><span><CornerDownRight size={18} aria-hidden="true"/></span> I do a bit of everything. Yes, even button spacing.</div><a href={cv} className="button button-outline">Three CVs. Same charming human. <Download size={15}/></a></div></div></section>

      <section className="experience section-shell" id="experience" aria-labelledby="experience-title"><div className="experience-intro" data-reveal><span className="eyebrow">THE EXPERIENCE BEHIND THE WORK</span><h2 id="experience-title">Learning.<br/> Building.<br/> <span>Doing it again.</span></h2><a href={cv} className="underlined-link">Find your kind of CV <ArrowUpRight size={16}/></a></div><div className="timeline"><article data-reveal><span className="timeline-date"><i/> MAR 2025 — PRESENT</span><h3>Full Stack Developer</h3><span className="timeline-company">Al Namariq Group · Dubai, UAE</span><p>Developed and maintained corporate websites and e-commerce platforms, supported IT and business applications across branches, and handled social media and digital content. Built SupplyDesk for HR-managed material requests, a separate Knauf Ceiling Solutions product showcase, quotation tools, and a bilingual e-invoicing intake portal with Accounts-approved customer-only ERP API sync. Supported client POS deployments, workflow testing, hosting and production troubleshooting; experimented with local AI chatbot and automation prototypes.</p><div className="stack-tags"><span>React / Next.js</span><span>Business applications</span><span>Cloud / DevOps support</span></div></article><article data-reveal><span className="timeline-date"><i/> APR 2024 — MAR 2025</span><h3>Web Developer Trainee</h3><span className="timeline-company">Edure</span><p>MERN applications, REST APIs, JWT authentication and the everyday work of connecting a frontend to a backend.</p><div className="stack-tags"><span>MERN stack</span><span>REST APIs</span></div></article><article className="education-entry" data-reveal><span className="timeline-date"><i/> THE FOUNDATIONS</span><h3>BCA & MERN</h3><p>Bachelor of Computer Applications · Sree Narayana Guru University, 2021–2024 batch<br/>Certified MERN Stack Developer · Edure, 2025</p></article></div></section>

      <section className="toolkit section-shell" aria-labelledby="toolkit-title"><div className="toolkit-heading" data-reveal><span className="eyebrow">TOOLS CHANGE. CURIOSITY STAYS.</span><h2 id="toolkit-title">Across the stack.</h2></div><div className="toolkit-rows">{[{title:'The part you interact with.',label:'FRONTEND & MOTION',tags:['React','Next.js','TypeScript','JavaScript','GSAP','Tailwind CSS'],description:'Responsive layouts, reusable components and animation that supports the experience.'},{title:'The part that makes it work.',label:'BACKEND & DATA',tags:['Node.js','Express','PHP','Laravel','REST APIs','MongoDB','MySQL'],description:'APIs, authentication and database workflows that connect the interface to the application.'},{title:'The part that keeps it running.',label:'DEVOPS & DEPLOYMENT SUPPORT',tags:['Linux','Docker','GitHub CI/CD','Cloud hosting','DNS / SSL','Server support'],description:'Hands-on deployment and operations support: GitHub CI/CD, Linux, Docker, Oracle cloud-hosted Frappe and local server workflows.'},{title:'The part that brings it together.',label:'IT & APPLICATION SUPPORT',tags:['Microsoft 365','Windows','ERP','POS','User support','Server support'],description:'End-user troubleshooting, ERP/POS configuration, staff onboarding and support for business applications. The people behind the screens matter too.'}].map((item,index)=><details className="toolkit-row" key={item.label} open={index===0} onToggle={()=>ScrollTrigger.refresh(true)}><summary><span className="toolkit-number">0{index+1}</span><span><small>{item.label}</small><h3>{item.title}</h3></span><ChevronDown size={22}/></summary><div className="toolkit-detail"><p>{item.description}</p><ul className="skill-grid" aria-label={`${item.label.toLowerCase()} skills`}>{item.tags.map(tag=><SkillIcon key={tag} name={tag}/>)}</ul></div></details>)}</div></section>

      <section className="contact section-shell" id="contact" aria-labelledby="contact-title"><div className="contact-top"><span className="availability"><i/> OPEN TO FULL-TIME OPPORTUNITIES</span><span className="eyebrow">YOUR NEXT TECH CRUSH?</span></div><a href={`mailto:${email}`} className="contact-heading"><h2 id="contact-title">Good work starts<br/>with a <span>hello.</span></h2><MoveUpRight aria-hidden="true"/></a><div className="contact-bottom"><div><a href={`mailto:${email}`} className="email-link">{email}</a><button className="copy-email" aria-label="Copy email address" onClick={copyEmail}>{copyState==='Email copied'?<Check size={16}/>:<Copy size={16}/>}</button><span className="copy-status" role="status">{copyState}</span><p>Hiring for FDE, Full Stack or IT Support? We might click. Dubai, UAE · 30-day notice.</p></div><a className="button button-light" href={cv}>Choose a CV <ArrowUpRight size={17}/></a></div><footer><a href="#home" className="footer-signature">n<span className="brand-arrow"><ArrowUpRight size="1em" strokeWidth={2.5} aria-hidden="true"/></span></a><span>© {new Date().getFullYear()} NINSON DOBIYAS</span><span className="footer-time">DUBAI <i/> {time||'—'} GST</span><div className="footer-socials"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={11}/></a><a href="https://github.com/NinsonD" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={11}/></a><button className="motion-switch" onClick={()=>{localStorage.setItem('portfolio-motion',motion?'off':'on');setMotion(!motion);}} aria-pressed={!shouldAnimate}>Motion {shouldAnimate?'on':'off'}</button></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={17}/></a></footer></section>
    </main>

  </div>;
}
