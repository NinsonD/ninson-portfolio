import { Network, PanelsTopLeft, ShoppingBag, Monitor } from 'lucide-react';

const brands: Record<string, string> = {
  React:'react', 'Next.js':'nextdotjs', TypeScript:'typescript', JavaScript:'javascript', GSAP:'gsap', 'Tailwind CSS':'tailwindcss',
  'Node.js':'nodedotjs', Express:'express', PHP:'php', Laravel:'laravel', MongoDB:'mongodb', MySQL:'mysql', Git:'git', GitHub:'github', Vercel:'vercel', cPanel:'cpanel',
};
const concepts = { 'REST APIs':Network, ERP:PanelsTopLeft, POS:Monitor, 'E-commerce':ShoppingBag };
export default function SkillIcon({ name }: { name: string }) {
  const brand = brands[name];
  const Icon = concepts[name as keyof typeof concepts];
  return <li className="skill-tile"><span className="skill-logo" aria-hidden="true">{brand ? <img src={`/skills/${brand}.svg`} alt="" width={32} height={32} loading="lazy"/> : Icon ? <Icon size={30} strokeWidth={1.5}/> : null}</span><span>{name}</span></li>;
}
