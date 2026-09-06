import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
import { profile } from "@/data/content";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://sheshakanth.vercel.app"),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Sheshakanth RA builds AI systems and ships them to production — multi-agent RAG pipelines, on-device computer vision, and full-stack products. Open to internships.",
  keywords: [
    "Sheshakanth RA",
    "AI Developer",
    "RAG",
    "AI Agents",
    "Next.js",
    "Python",
    "Chennai",
    "Software Engineer",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  },
  other: {
    // Tell Dark Reader (and similar) to leave the page alone. The palette is
    // a deliberate warm light theme, and its DOM injection otherwise causes
    // hydration mismatches.
    // NOTE: the content must be non-empty or Next.js drops the tag entirely;
    // Dark Reader only checks for the tag's presence, not its value.
    "darkreader-lock": "true",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%23B4501F'/><text x='6' y='23' font-family='monospace' font-size='18' font-weight='700' fill='%23FCFAF7'>sr</text><rect x='6' y='25' width='13' height='2' fill='%23F0E7DA'/></svg>",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FCFAF7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-base text-text antialiased">
        {/* Ambient orange wash (z-0) and paper grain (z-100). Both are
            pointer-events:none, so neither intercepts interaction. */}
        <div aria-hidden className="ambient-wash" />
        <div aria-hidden className="grain" />
        <Providers>
          <Nav />
          <main className="relative z-[1]">{children}</main>
          <Footer />
          <CommandPalette />
        </Providers>
      </body>
    </html>
  );
}
