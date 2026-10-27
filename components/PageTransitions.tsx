'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

const Navigation = createContext<(href: string, label: string) => void>(() => {});
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || localStorage.getItem('portfolio-motion') === 'off';

export function TransitionLink({ href, label, children, className, ...props }: { href: string; label: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  const navigate = useContext(Navigation);
  const pathname = usePathname();
  return <Link href={href} className={className} {...props} onNavigate={event => {
    if (href.split('#')[0] === pathname) return;
    event.preventDefault(); navigate(href, label);
  }}>{children}</Link>;
}

export default function PageTransitions({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const pending = useRef<string | null>(null);
  const busy = useRef(false);
  const fallback = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const unlock = () => {
    busy.current = false;
    if (content.current) content.current.inert = false;
    if (fallback.current) clearTimeout(fallback.current);
  };
  useLayoutEffect(() => {
    const initial = first.current;
    first.current = false;
    if (!initial && !pending.current) { gsap.set(curtain.current, { autoAlpha: 0 }); unlock(); return; }
    const destination = pending.current;
    const resetScroll = () => {
      if (!destination) return;
      const hash = destination.split('#')[1];
      const target = hash ? document.getElementById(hash) : null;
      window.scrollTo({ top: target ? target.getBoundingClientRect().top + window.scrollY - 100 : 0, behavior: 'instant' });
    };
    if (pending.current) {
      const hash = pending.current.split('#')[1];
      const target = hash ? document.getElementById(hash) : null;
      window.scrollTo({ top: target ? target.getBoundingClientRect().top + window.scrollY - 100 : 0, behavior: 'instant' });
      pending.current = null;
    }
    animation.current?.kill();
    if (reducedMotion()) { gsap.set(curtain.current, { autoAlpha: 0 }); unlock(); return; }
    busy.current = true;
    if (content.current) content.current.inert = true;
    if (initial && title.current) title.current.textContent = pathname === '/' ? 'Hello. I’m Ninson.' : 'A closer look.';
    gsap.set(curtain.current, { autoAlpha: 1, yPercent: 0, borderRadius: 0 });
    animation.current = gsap.timeline({ delay: initial ? .45 : .12, onComplete: () => {
      resetScroll(); gsap.set(curtain.current, { autoAlpha: 0 }); unlock();
      if (!initial) document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
      window.dispatchEvent(new Event('portfolio:entered'));
      resetScroll();
    } }).call(resetScroll).to(title.current, { y: -25, opacity: 0, duration: .3 })
      .to(curtain.current, { yPercent: -110, borderRadius: '0 0 45% 45%', duration: .85, ease: 'power3.inOut' }, .08);
    return () => { animation.current?.kill(); unlock(); };
  }, [pathname]);

  const navigate = (href: string, label: string) => {
    if (busy.current) return;
    if (reducedMotion()) { pending.current = href; router.push(href, { scroll: true }); return; }
    busy.current = true;
    if (content.current) content.current.inert = true;
    if (title.current) title.current.textContent = label;
    gsap.set(curtain.current, { autoAlpha: 1, yPercent: 110, borderRadius: '45% 45% 0 0' });
    gsap.set(title.current, { y: 30, opacity: 0 });
    animation.current = gsap.timeline({ onComplete: () => {
      pending.current = href;
      router.push(href, { scroll: true });
      // A failed or interrupted navigation must never leave a curtain over the site.
      fallback.current = setTimeout(() => { pending.current = null; gsap.set(curtain.current, { autoAlpha: 0 }); unlock(); }, 6000);
    } }).to(curtain.current, { yPercent: 0, borderRadius: 0, duration: .65, ease: 'power3.inOut' })
      .to(title.current, { y: 0, opacity: 1, duration: .35 }, .25);
  };
  return <Navigation.Provider value={navigate}><div ref={content}>{children}</div><div className="route-curtain" ref={curtain} aria-hidden="true"><span className="curtain-brand">NINSON DOBIYAS <span><ArrowUpRight size={30} aria-hidden="true"/></span></span><span className="curtain-title" ref={title}>Hello. I’m Ninson.</span><span className="curtain-footer">FULL STACK DEVELOPMENT · CLOUD / DEVOPS · DUBAI, UAE</span></div><noscript><style>{'.route-curtain{display:none!important}'}</style></noscript></Navigation.Provider>;
}
