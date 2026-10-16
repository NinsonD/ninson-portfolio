export type ProjectCategory = 'Websites' | 'Applications' | 'Explorations';
export type ProjectMedia = { kind: 'image' | 'video'; src: string; alt: string; poster?: string };
export type Project = {
  id: number; slug: string; title: string; category: ProjectCategory;
  label: string; description: string; stack: string[]; url: string;
  repository: string; featured: boolean; note?: string; media?: ProjectMedia;
};

export const projects: Project[] = [
  {id:26,slug:'skyline',title:'Skyline Decor',category:'Websites',label:'INTERIORS, MEET INTERFACE.',description:'A digital home for an interior design business. A corporate website bringing its spaces and services into focus.',stack:['Corporate website','Responsive UI'],url:'https://skylinedecor.ae/',repository:'skyline-decor-website',featured:true},
  {id:20,slug:'zentry',title:'Zentry Gaming',category:'Explorations',label:'A LITTLE LESS ORDINARY.',description:'An educational gaming website exploration, built around cinematic presentation, animated titles and playful interactions.',stack:['React','GSAP','Tailwind CSS'],url:'https://zentry-gaming-website-nu.vercel.app/',repository:'Zentry-Gaming-Website',featured:true,note:'Educational recreation and development exploration. Zentry branding and original game assets belong to their respective owners.'},
  {id:40,slug:'namariq-commerce',title:'Al Namariq E-commerce',category:'Applications',label:'BUILT FOR THE BUSINESS OF BUILDING.',description:'An e-commerce experience for Al Namariq, connecting its product offering with online shopping workflows.',stack:['Laravel','E-commerce','PHP'],url:'https://namariqgroup.ae/',repository:'al_namariq_ecommerce',featured:true},
  {id:43,slug:'knauf',title:'Knauf Quotation System',category:'Applications',label:'COMPLEX INPUTS. CLEAR ESTIMATES.',description:'A quotation application for gypsum and partition systems. Bringing technical inputs, calculations and sales documentation into one workflow.',stack:['Next.js','TypeScript','Prisma'],url:'https://knauf-quotation-system.vercel.app/',repository:'KNAUF-QUOTATION-SYSTEM',featured:true,note:'A business application in development, focused on quotation and estimation workflows.'},
  {id:35,slug:'nktechs',title:'NK Techs',category:'Websites',label:'BUSINESS WEBSITE',description:'A client website and digital presence for NK Techs.',stack:['Website'],url:'https://nktechs.com/',repository:'nktechs',featured:false,note:'The GitHub repository is currently empty; use the live website to view this work.'},
  {id:33,slug:'namariq-group',title:'Al Namariq Group',category:'Websites',label:'CORPORATE EXPERIENCE',description:'A corporate website for Al Namariq Group.',stack:['Corporate website','Responsive UI'],url:'https://namariqgroup.com/',repository:'al_namariq_group_website_2.0',featured:false},
  {id:32,slug:'carewell',title:'Carewell Clinics',category:'Websites',label:'HEALTHCARE WEBSITE',description:'A website introducing the clinic and its healthcare services.',stack:['Healthcare','Website'],url:'https://carewellclinics.ae/',repository:'carewell-landing-page-master',featured:false},
  {id:30,slug:'hitace',title:'Hit-Ace',category:'Websites',label:'INDUSTRIAL & ENGINEERING',description:'A corporate website for an industrial fabrication and contracting business.',stack:['Corporate website','Client work'],url:'https://hitace.ae/',repository:'hit-ace-website',featured:false},
  {id:29,slug:'altawasul',title:'Al Tawasul Al Thaki',category:'Websites',label:'AUTOMOTIVE & SPARE PARTS',description:'A business website for the automotive spare-parts sector.',stack:['Business website'],url:'https://altawasulalthaki.com/',repository:'Spare-Parts-website1',featured:false},
  {id:25,slug:'ark',title:'ARK Packaging Industries',category:'Websites',label:'MANUFACTURING WEBSITE',description:'A responsive corporate presence for a UAE packaging manufacturer.',stack:['Corporate website','Client work'],url:'https://arkpackindustries.com/',repository:'AKG',featured:false},
  {id:21,slug:'mojito',title:'Mojito Cocktails',category:'Explorations',label:'CREATIVE DEVELOPMENT',description:'A cocktail website exploration with a focus on visual presentation.',stack:['Creative development'],url:'https://mojito-cocktails-zv8p.vercel.app/',repository:'Mojito-Cocktails',featured:false},
];
export const featuredProjects = projects.filter(project => project.featured);
export const galleryProjects = projects.filter(project => !project.featured);
