'use client';

import { useState } from 'react';
import { ArrowUpRight, ImageIcon, Play } from 'lucide-react';
import type { ProjectMedia } from '@/lib/projects';

export default function ProjectGallery({items}: {items:ProjectMedia[]}) {
  const [active,setActive] = useState(0);
  const media = items[active];
  return <section className="project-gallery" aria-label="Project screenshots and recording">
    <div className="gallery-stage" key={media.src}>
      {media.kind==='video'
        ? <video controls playsInline preload="metadata" poster={media.poster} aria-label={media.alt}><source src={media.src} type="video/mp4"/>Your browser cannot play this recording. <a href={media.src}>Open video</a></video>
        : <a href={media.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size: ${media.alt}`}><img src={media.src} alt={media.alt}/><span className="gallery-enlarge">View full size <ArrowUpRight size={14}/></span></a>}
    </div>
    <p className="gallery-caption" aria-live="polite">{media.alt}</p>
    <div className="gallery-thumbnails" role="group" aria-label="Choose project media">{items.map((item,index)=><button key={item.src} type="button" onClick={()=>setActive(index)} aria-label={item.kind==='video'?'Watch website walkthrough':item.alt} aria-pressed={index===active} className={index===active?'active':''}>
      <img src={item.kind==='video'?item.poster:item.src} alt="" loading="lazy"/>
      <span>{item.kind==='video'?<Play size={13}/>:<ImageIcon size={13}/>}<span>{item.kind==='video'?'Walkthrough':`Screenshot ${items.slice(0,index+1).filter(m=>m.kind==='image').length}`}</span></span>
    </button>)}</div>
  </section>;
}
