'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, Code2, Headset, Workflow } from 'lucide-react';

const roles = [
  { label: 'Build', title: 'Full Stack Development', quip: 'Frontend chemistry. Backend commitment.', Icon: Code2, lines: ['interface.render()', 'api.connect()', 'ideas.ship()'] },
  { label: 'Support', title: 'IT & Application Support', quip: 'Your systems deserve a little TLC.', Icon: Headset, lines: ['Users connected', 'Business apps supported', 'The printer? We’re talking.'] },
  { label: 'Deploy', title: 'Junior DevOps & Deployment', quip: 'I believe in long-term deployments.', Icon: Workflow, lines: ['commit → build', 'release → deploy', 'support → repeat'] },
];

export default function CareerStack() {
  const [active, setActive] = useState(0);
  const tilt = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const move = (step: number) => setActive(value => (value + step + roles.length) % roles.length);
  const resetTilt = () => {
    tilt.current?.style.setProperty('--pointer-x', '0deg');
    tilt.current?.style.setProperty('--pointer-y', '0deg');
  };
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || document.documentElement.classList.contains('reduce-motion')) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tilt.current?.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width - .5) * 12}deg`);
    tilt.current?.style.setProperty('--pointer-y', `${(.5 - (event.clientY - rect.top) / rect.height) * 10}deg`);
  };

  return <div className="role-carousel" role="region" aria-label="Explore my three career paths" aria-roledescription="carousel"
    onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>
    <div className="depth-stage" onPointerMove={follow} onPointerLeave={resetTilt}
      onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={event => { if (touchStart.current !== null) { const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1); } touchStart.current = null; }}>
      <div className="depth-floor" aria-hidden="true" />
      <div className="depth-tilt" ref={tilt}>
        {roles.map(({ label, title, Icon, lines }, index) => {
          const position = index === active ? 'front' : index === (active + 1) % roles.length ? 'right' : 'left';
          return <button type="button" key={label} className={`depth-window depth-${position}`} aria-label={`Explore ${title}`} aria-pressed={index === active} onClick={() => setActive(index)}>
            <span className="window-chrome" aria-hidden="true"><span><i /><i /><i /></span><small>NINSON / {label.toUpperCase()}</small><span className="window-status" /></span>
            <span className="window-content" aria-hidden="true"><span className="depth-symbol"><Icon size={56} strokeWidth={1.2} /></span><strong>{label}<span>.</span></strong><span className="depth-code">{lines.map((line, lineIndex) => <span key={line}><small>0{lineIndex + 1}</small>{line}</span>)}</span></span>
          </button>;
        })}
      </div>
    </div>
    <div className="depth-caption" aria-live="polite" aria-atomic="true"><p>{roles[active].quip}</p></div>
    <div className="depth-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous career path"><ArrowLeft size={17} /></button><div className="depth-selectors">{roles.map((role,index) => <button type="button" key={role.label} onClick={() => setActive(index)} aria-pressed={index === active}>{role.label}</button>)}</div><button type="button" onClick={() => move(1)} aria-label="Next career path"><ArrowRight size={17} /></button></div>
    <p className="depth-hint">Pick your type. I’ll come into focus.</p>
  </div>;
}
