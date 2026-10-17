import { ArrowUpRight, Layers3, Plus, ShoppingBag } from 'lucide-react';
import type { ProjectMedia } from '@/lib/projects';

export default function ProjectVisual({slug, compact=false, media}: {slug:string; compact?:boolean; media?:ProjectMedia}) {
  if (media) return <div className="project-visual real-media">{media.kind==='video'
    ? <video controls playsInline preload="metadata" poster={media.poster} aria-label={media.alt}><source src={media.src}/><a href={media.src}>Watch project recording</a></video>
    : <img src={media.src} alt={media.alt} loading="lazy"/>}</div>;
  return <div className={`project-visual visual-${slug}${compact?' compact':''}`} aria-hidden="true">
    <div className="visual-grid" />
    {slug==='skyline' ? <div className="skyline-preview">
      <div className="preview-nav"><b>skyline<span>decor.</span></b><span>Spaces &nbsp; Studio &nbsp; Contact <ArrowUpRight size={10}/></span></div>
      <div className="interior-scene"><div className="window-light"/><div className="interior-wall"/><div className="archway"/><div className="interior-plinth"/><div className="interior-chair"><i/><i/></div><div className="interior-orb"/><span className="interior-caption">SPACES WITH A POINT OF VIEW.</span><h4>Room for<br/><em>extraordinary.</em></h4></div>
      <div className="preview-foot"><span>INTERIORS / ARCHITECTURE / DETAIL</span><ArrowUpRight size={15}/></div>
    </div> : slug==='zentry' ? <div className="zentry-preview">
      <div className="preview-nav"><b>Z /</b><span>PLAY BEYOND THE EXPECTED</span><Plus size={15}/></div>
      <div className="portal portal-one"/><div className="portal portal-two"/><div className="portal portal-three"/>
      <div className="zentry-type"><span>AN INTERACTIVE EXPLORATION</span><h4>BEYOND<br/><em>THE FRAME.</em></h4><span className="preview-pill">ENTER THE EXPERIENCE <ArrowUpRight size={10}/></span></div>
      <div className="zentry-coordinate">REACT × GSAP<br/>BUILT TO MOVE.</div>
    </div> : slug==='namariq-commerce' ? <div className="commerce-preview">
      <div className="preview-nav"><b>AL NAMARIQ<span>BUILDING POSSIBILITIES</span></b><span>Shop &nbsp; Collections &nbsp; <ShoppingBag size={12}/></span></div>
      <div className="commerce-hero"><span>THE RIGHT MATERIALS. THE RIGHT START.</span><h4>Good projects<br/>start <em>here.</em></h4><div className="material-sculpture"><i/><i/><i/><i/><i/></div><div className="commerce-cta">Explore the collection <ArrowUpRight size={12}/></div></div>
      <div className="commerce-products"><span>Building materials <b><ArrowUpRight size={12}/></b></span><span>Tools & accessories <b><ArrowUpRight size={12}/></b></span><span>Finishing touches <b><ArrowUpRight size={12}/></b></span></div>
    </div> : <div className="knauf-preview">
      <div className="preview-nav"><b><Layers3 size={15}/> Quotation workspace</b><span>Project / New quotation</span></div>
      <div className="quotation-app"><aside><i/><i/><i/><i/><i/></aside><div className="quotation-main"><span className="tiny-label">LET’S GET THE DETAILS RIGHT.</span><h4>A solid start.<br/><em>Down to the last m².</em></h4><div className="quotation-fields"><div>System type<b>Partition wall <span>⌄</span></b></div><div>Surface area<b>120.00 <span>m²</span></b></div></div><div className="wall-diagram"><i/><i/><i/><i/><i/><span>ASSEMBLY / SECTION A</span></div><div className="quotation-bottom"><span>SPECIFY. CALCULATE. QUOTE.</span><span>Build quotation <ArrowUpRight size={10}/></span></div></div></div>
    </div>}
    <div className="media-placeholder"><span className="placeholder-dot"/> PREVIEW CONCEPT <span>SCREENSHOTS COMING NEXT</span></div>
  </div>;
}
