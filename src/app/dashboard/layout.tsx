import Link from "next/link";

import { requireSession } from "@/lib/session";
import { Logout } from "@/components/logout";

interface LayoutProps {
  children: React.ReactNode;
}

export default async function Layout({ children }: LayoutProps) {
  const session = await requireSession();

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[220px_1fr]">
      <aside className="rounded-xl border border-border bg-white p-4">
        <p className="mb-4 font-semibold">
          {session.user.name}
        </p>

        <nav className="mb-6 flex flex-wrap gap-3 md:flex-col">
          {[
            ["", "Visão geral"],
            ["/produtos", "Produtos"],
            ["/categorias", "Categorias"],
            ["/configuracoes", "Configurações"],
          ].map(([path, label]) => (
            <Link
              key={path}
              href={"/dashboard" + path}
              className="rounded p-2 text-sm hover:bg-muted"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Logout />
      </aside>

      <main>
        {children}
      </main>
    </div>
  );
}