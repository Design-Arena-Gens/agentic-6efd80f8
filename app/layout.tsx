import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ajuda | Portal de Suporte',
  description: 'Centro de ajuda em Portugu?s',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>
        <header className="container">
          <h1 className="brand">Portal de Ajuda</h1>
        </header>
        <main className="container">{children}</main>
        <footer className="container footer">? {new Date().getFullYear()} Ajuda</footer>
      </body>
    </html>
  );
}
