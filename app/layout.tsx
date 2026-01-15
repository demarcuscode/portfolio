import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/custom/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marcus Gideon Oware ",
  description:
    "I am a results-driven Software Engineer and Product Builder with over 5+ years of professional experience and 6+ years of hands-on practical experience designing, building, and scaling modern web applications. I specialize in full-stack development, system architecture, and product-focused engineering, with a strong emphasis on performance, security, and user experience.I have proven experience working with modern technologies such as Next.js, React, TypeScript, Supabase, PostgreSQL, and cloud-based deployments, delivering scalable solutions for real-world problems. Beyond coding, I bring a strong product mindset—translating business requirements into reliable technical solutions, collaborating effectively with stakeholders, and continuously improving systems through iteration and data-driven decisions.I am passionate about building impactful digital products, mentoring teams, and contributing to innovative projects that solve meaningful problems at scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        <main className="flex flex-col gap-4">
          <NavBar className="flex justify-between p-4" />
          <div>{children}</div>
        </main>
      </body>
    </html>
  );
}
