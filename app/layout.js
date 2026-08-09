import './styles/globals.css';

export const metadata = {
  title: 'Todo App',
  description: 'A modern todo list built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
