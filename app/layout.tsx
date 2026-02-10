import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Laurel Oaks Dental Care',
  description: 'Comprehensive, compassionate dental care for the whole family, delivered by experienced professionals in a comfortable, modern setting in Houston, TX.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
