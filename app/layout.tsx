import type { Metadata } from 'next';
import './globals.css';
import PageTransitions from '@/components/PageTransitions';

export const metadata: Metadata = {
  title: 'Ninson Dobiyas — Full Stack Developer & Cloud/DevOps Engineer',
  description: 'Full stack developer and cloud/DevOps engineer based in Dubai. Web applications, Linux, Docker, GitHub CI/CD, cloud-hosted ERP and production support.',
  openGraph: {
    title: 'Ninson Dobiyas — Full Stack Developer & Cloud/DevOps Engineer',
    description: 'From thoughtful interfaces to cloud deployments. Full stack development, DevOps and production support.',
    type: 'website',
  },
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><PageTransitions>{children}</PageTransitions></body></html>;
}
