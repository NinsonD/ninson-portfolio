import type { Metadata } from 'next';
import './globals.css';
import PageTransitions from '@/components/PageTransitions';

export const metadata: Metadata = {
  title: 'Ninson Dobiyas — Full Stack Developer | FDE & IT Support',
  description: 'Dubai-based Full Stack Developer with IT/application support and deployment experience. React, Next.js, Node.js, Laravel, Linux, Docker and GitHub CI/CD. Open to associate FDE, Full Stack and IT Support roles.',
  openGraph: {
    title: 'Ninson Dobiyas — Full Stack Developer | FDE & IT Support',
    description: 'I build it, ship it and help keep it running. Forward Deployed Engineering, Full Stack Development and IT Support opportunities in Dubai.',
    type: 'website',
  },
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><PageTransitions>{children}</PageTransitions></body></html>;
}
