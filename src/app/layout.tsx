import type { Metadata } from "next";
import Link from "next/link";
import { Store } from "lucide-react";
import { Toaster } from "sonner";

import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Shelf",
  description: "Seu catálogo digital",
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold"
            >
              <Store
                className="rounded bg-primary p-1 text-white"
                size={32}
              />

              Digital Shelf
            </Link>

            <Link
              href="/login"
              className="text-sm text-primary"
            >
              Área do lojista
            </Link>
          </div>
        </header>

        {children}

        <Toaster richColors />
      </body>
    </html>
  );
}