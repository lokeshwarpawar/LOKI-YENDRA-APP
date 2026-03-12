import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOKI | YENDRA COMMAND CENTER",
  description: "Next-gen infrastructure monitoring and management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-charcoal text-white font-mono antialiased selection:bg-cyber-blue selection:text-black">
        <div className="min-h-screen border-[12px] border-warning-orange">
          <nav className="border-b-4 border-white p-6 flex justify-between items-center bg-black">
            <h1 className="text-3xl font-black italic tracking-tighter">
              LOKI<span className="text-cyber-blue">//</span>YENDRA
            </h1>
            <div className="flex gap-8 font-bold uppercase">
              <a href="#" className="hover:text-cyber-blue transition-colors underline decoration-4 underline-offset-4">Dashboard</a>
              <a href="#" className="hover:text-warning-orange transition-colors">Infrastructure</a>
              <a href="#" className="hover:text-cyber-blue transition-colors">Alerts</a>
            </div>
          </nav>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
