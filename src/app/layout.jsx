import '../../styles/globals.css';

export default async function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
<h1>Alpha</h1>
        {children}
      </body>
    </html>
  );
}
