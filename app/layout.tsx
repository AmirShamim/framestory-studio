import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'FrameStory Studio | Premium Photography & Videography',
  description: 'A premium photography and videography studio in Connaught Place, New Delhi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <body className="font-inter bg-[#050510] text-zinc-400 antialiased selection:bg-violet-500/30 selection:text-violet-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
