import type { Metadata } from "next";
import { Anton, JetBrains_Mono, Oswald, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const productionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    productionHost ? `https://${productionHost}` : "http://localhost:3000",
  ),
  title: "Mohammed Imraan H | Full-Stack & AI Developer",
  description:
    "Computer Science undergraduate at IIIT Tiruchirappalli building full-stack applications, REST APIs, and AI-powered systems.",
  keywords: [
    "Mohammed Imraan H",
    "Full-Stack Developer",
    "AI Developer",
    "IIIT Tiruchirappalli",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "AWS",
  ],
  authors: [{ name: "Mohammed Imraan H" }],
  openGraph: {
    title: "Mohammed Imraan H | Full-Stack & AI Developer",
    description:
      "Computer Science undergraduate at IIIT Tiruchirappalli building full-stack applications, REST APIs, and AI-powered systems.",
    type: "website",
    images: [
      {
        url: "/images/profile.jpg",
        width: 784,
        height: 1024,
        alt: "Mohammed Imraan H — Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Imraan H | Full-Stack & AI Developer",
    description:
      "Computer Science undergraduate at IIIT Tiruchirappalli building full-stack applications, REST APIs, and AI-powered systems.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${anton.variable} ${oswald.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#060506] text-[#F4EDE4] selection:bg-[#F97316]/30 selection:text-[#FFF3E8]">
        {children}
      </body>
    </html>
  );
}
