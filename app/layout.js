// app/layout.js
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Smart Office 4.0",
  description: "Dashboard e documentação do projeto",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.className} bg-bg text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
