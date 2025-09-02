import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TechFlow - Streamline Your Business Operations',
  description: 'Modern SaaS platform helping businesses optimize workflows, boost productivity, and scale efficiently with powerful automation tools.',
  keywords: 'SaaS, business automation, workflow management, productivity tools',
  authors: [{ name: 'TechFlow Team' }],
  openGraph: {
    title: 'TechFlow - Streamline Your Business Operations',
    description: 'Modern SaaS platform helping businesses optimize workflows and boost productivity.',
    type: 'website',
    url: 'https://techflow.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}