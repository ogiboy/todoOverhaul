import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/nav/Navbar';

export const metadata: Metadata = {
  title: 'AddTodo',
  description: 'Never forget a thing to do',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
