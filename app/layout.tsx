import type {Metadata} from 'next';
import {ThemeProvider, themeScript} from '@/components/theme';
import './globals.css';

export const metadata: Metadata = {
  title: 'JS Visual | Learn JavaScript visually',
  description: 'Independent interactive study notes for JavaScript fundamentals, with execution simulations and quizzes.',
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
      </head>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
