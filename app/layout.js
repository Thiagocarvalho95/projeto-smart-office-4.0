
export const metadata = {
  title: "Smart Office 4.0",
  description: "Dashboard central do projeto final",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
