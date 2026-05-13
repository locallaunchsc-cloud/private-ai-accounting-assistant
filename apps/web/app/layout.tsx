import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Private Accounting AI',
  description: 'Private document assistant for accounting firms'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
