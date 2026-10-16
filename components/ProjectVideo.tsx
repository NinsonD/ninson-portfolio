'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { ProjectMedia } from '@/lib/projects';

export default function ProjectVideo({ media }: { media: ProjectMedia }) {
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [automatic, setAutomatic] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    const update = () => {
      const enabled = !preference.matches && localStorage.getItem('portfolio-motion') !== 'off';
      setAutomatic(enabled);
      if (!enabled || !visible.current || document.hidden) element.pause();
      else if (!manuallyPaused.current) void element.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && entry.intersectionRatio >= .15;
      update();
    }, { threshold: [0, .15, .5] });
    observer.observe(element);
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    element.addEventListener('loadedmetadata', update);
    const refresh = () => { if (!disposed) update(); };
    window.addEventListener('portfolio:entered', refresh);
    update();
    return () => {
      disposed = true;
      visible.current = false;
      observer.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      element.removeEventListener('loadedmetadata', update);
      window.removeEventListener('portfolio:entered', refresh);
      element.pause();
    };
  }, [media.src]);

  const togglePlayback = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) { manuallyPaused.current = false; void element.play().catch(() => {}); }
    else { manuallyPaused.current = true; element.pause(); }
  };
  return <><div className="case-video-stage"><video ref={video} controls muted loop playsInline preload="metadata" poster={media.poster} aria-label={media.alt}
    onPlay={() => { setPlaying(true); manuallyPaused.current = false; }}
    onPause={() => { setPlaying(false); if (visible.current && !document.hidden) manuallyPaused.current = true; }}>
    <source src={media.src} type="video/mp4"/><a href={media.src}>Watch project recording</a>
  </video></div><div className="case-video-toolbar"><span>{automatic ? 'MUTED · LOOPS WHILE IN VIEW' : 'PLAY AT YOUR OWN PACE'}</span><button type="button" onClick={togglePlayback} aria-label={playing ? 'Pause project video' : 'Play project video'}>{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? 'Pause' : 'Play'}</button></div></>;
}
