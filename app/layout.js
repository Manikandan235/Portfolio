import './globals.css';

export const metadata = {
  title: 'Manikandan R - Portfolio',
  description: 'Portfolio of Manikandan R, a Computer Science student and developer',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
