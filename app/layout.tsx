import type { Metadata } from 'next';
import './globals.css';
import PageTransitions from '@/components/PageTransitions';

export const metadata: Metadata = {
  title: 'Ninson Dobiyas — Full Stack Developer | IT Support & Deployment',
  description: 'Dubai-based Full Stack Developer with IT/application support and deployment experience. React, Next.js, Node.js, Laravel, Linux, Docker and GitHub CI/CD. Open to Full Stack, IT Support and Junior DevOps roles.',
  openGraph: {
    title: 'Ninson Dobiyas — Full Stack Developer | IT Support & Deployment',
    description: 'I build it, ship it and help keep it running. Full Stack Development, IT Support and Junior DevOps opportunities in Dubai.',
    type: 'website',
  },
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><PageTransitions>{children}</PageTransitions></body></html>;
}
