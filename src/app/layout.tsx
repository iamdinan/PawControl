import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { PawPrint, Plus } from "lucide-react";

import { NavbarAuth } from "@/components/navbar-auth";
import { Button } from "@/components/ui/button";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PawFinder — Missing Pets Community",
  description: "Help reunite missing cats and dogs with their families.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <header className="border-b bg-card">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold tracking-tight"
            >
              <PawPrint className="size-5 text-primary" />
              <span>PawFinder</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href="/posts/new" />}
              >
                <Plus className="size-4" />
                <span className="hidden sm:inline">Report Missing Pet</span>
                <span className="sm:hidden">Report</span>
              </Button>
              <Suspense
                fallback={
                  <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
                }
              >
                <NavbarAuth />
              </Suspense>
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
