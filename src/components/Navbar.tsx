"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const itensNav = [
  { href: "/", label: "Visão Geral" },
  { href: "/demandas", label: "Demandas" },
  { href: "/demandas/novo", label: "Nova Reclamação" },
  { href: "/projetos", label: "Projetos" },
  { href: "/vereadores", label: "Vereadores" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-blur]:bg-background/80"
      aria-label="Navegação principal"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight"
            aria-label="Councilman Management — página inicial"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-semibold">
              CM
            </span>
            <span className="font-semibold">Councilman Management</span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {itensNav.map((item) => {
              const ativo = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    ativo
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary dark:hover:bg-secondary dark:text-secondary-foreground"
                  }`}
                  aria-current={ativo ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="md:hidden rounded-md px-3 py-2 text-muted-foreground hover:bg-secondary dark:hover:bg-secondary"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menu"
            >
              {menuOpen ? <span className="h-5 w-5">✕</span> : <span className="h-5 w-5">☰</span>}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background py-4">
            {itensNav.map((item) => {
              const ativo = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    ativo
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary dark:hover:bg-secondary dark:text-secondary-foreground"
                  }`}
                  aria-current={ativo ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
