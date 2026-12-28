import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { NavLinks } from "@/components/NavLinks";
import { SourceTracker } from "@/components/SourceTracker";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#c5dcea", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="masthead wrap">
          <Link href="/" className="wordmark">
            {site.name}
          </Link>
          <NavLinks />
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          <div className="wrap footer-inner">
            <div>
              <h2>Have a product problem worth solving?</h2>
              <p>
                Tell me what you’re building and where it’s stuck. I’m exploring
                technical product manager roles.
              </p>
              <div className="actions">
                <a className="button button-light" href={site.calendar}>
                  Book a 30-minute call
                </a>
                <Link className="button button-outline" href="/contact">
                  Send a message
                </Link>
              </div>
            </div>
            <ul className="footer-links">
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li>
                <a href={site.linkedin}>LinkedIn</a>
              </li>
              <li>
                <a href={site.github}>GitHub</a>
              </li>
              <li>
                <a href={site.blog}>Hashnode</a>
              </li>
            </ul>
          </div>
        </footer>
        <SourceTracker />
      </body>
    </html>
  );
}
