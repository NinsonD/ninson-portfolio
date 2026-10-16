import type { Metadata } from 'next';
import './globals.css';
import PageTransitions from '@/components/PageTransitions';

export const metadata: Metadata = {
  title: 'Ninson Dobiyas — Full Stack Developer',
  description: 'Full stack developer based in Dubai. Building animated websites, e-commerce experiences and thoughtful business applications with React, Next.js, Node.js and Laravel.',
  openGraph: {
    title: 'Ninson Dobiyas — Full Stack Developer',
    description: 'Thoughtful interfaces. Solid engineering. A little extra on the details.',
    type: 'website',
  },
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><PageTransitions>{children}</PageTransitions></body></html>;
}
