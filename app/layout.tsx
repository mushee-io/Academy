import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "./providers";
import { SiteNav } from "./components/site-nav";
import { Footer } from "./components/footer";

export const metadata: Metadata = {
  title: "Mushee",
  description: "Private intel. Clean execution.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen">
            <SiteNav />
            <div className="mx-auto max-w-6xl px-6">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
