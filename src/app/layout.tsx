import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/syne";
import "./globals.css";
import { Header } from "@/components/Header";
import { person, siteUrl } from "@/content/site";
import { ProfileLinks } from "@/components/Icons";
import { Motion } from "@/components/Motion";
import { personSchema } from "@/lib/schema";

const description = "Enterprise AI solutions for businesses: opportunity assessment, solution design, multi-agent systems and delivery. Client work with Indian and US-based companies.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: `${person.name} | ${person.role}`, template: `%s | ${person.name}` },
  description,
  openGraph: {
    type: "website",
    siteName: person.name,
    title: `${person.name} | ${person.role}`,
    description,
    ...(siteUrl ? { images: [{ url: "/og.jpg", width: 1200, height: 630 }] } : {}),
  },
  icons: { icon: "/favicon.svg" },
};

const theme = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <Motion />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <p className="footer-name">{person.name}</p>
            <p className="footer-role">{person.headline}</p>
            <nav aria-label="Footer">
              <Link href="/solutions/">Solutions</Link>
              <Link href="/work/">Work</Link>
              <Link href="/work/baagupadu/">Baagupadu</Link>
              <Link href="/work/ai-workspace/">AI Workspace</Link>
              <Link href="/research/">Research</Link>
              <Link href="/writing/">Writing</Link>
              <Link href="/about/">About</Link>
              <Link href="/contact/">Contact</Link>
            </nav>
            <ProfileLinks />
            <p>© 2026 {person.name}. Examples marked “sample data” are invented for explanation.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
