import { Network, PanelsTopLeft, ShoppingBag, Monitor, Cloud, Server, Workflow, ShieldCheck } from 'lucide-react';

const brands: Record<string, string> = {
  React:'react', 'Next.js':'nextdotjs', TypeScript:'typescript', JavaScript:'javascript', GSAP:'gsap', 'Tailwind CSS':'tailwindcss',
  'Node.js':'nodedotjs', Express:'express', PHP:'php', Laravel:'laravel', MongoDB:'mongodb', MySQL:'mysql', Git:'git', GitHub:'github', Vercel:'vercel', cPanel:'cpanel', Linux:'linux', Docker:'docker',
};
const concepts = { 'GitHub CI/CD':Workflow, 'Cloud hosting':Cloud, 'DNS / SSL':ShieldCheck, 'Server support':Server, 'REST APIs':Network, ERP:PanelsTopLeft, POS:Monitor, 'E-commerce':ShoppingBag, 'Microsoft 365':PanelsTopLeft, Windows:Monitor, 'User support':Monitor };
export default function SkillIcon({ name }: { name: string }) {
  const brand = brands[name];
  const Icon = concepts[name as keyof typeof concepts];
  return <li className="skill-tile"><span className="skill-logo" aria-hidden="true">{brand ? <img src={`/skills/${brand}.svg`} alt="" width={32} height={32} loading="lazy"/> : Icon ? <Icon size={30} strokeWidth={1.5}/> : null}</span><span>{name}</span></li>;
}
