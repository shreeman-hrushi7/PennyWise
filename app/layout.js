import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const inter = Inter({ subsets : ["latin"] });
export const metadata = {
  title: "Pennywise",
  description: "AI powered personal finance tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        {/* Header */}
        <Header />
        <main className="min-h-screen">{children}</main>
        {/* Footer */}
        <footer className="bg-blue-50 py-12">
          <div className="container max-auto px-4 text-center text-gray-600">
            <p>Made with Love by Guddu</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
