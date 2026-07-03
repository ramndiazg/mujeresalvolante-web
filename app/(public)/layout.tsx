"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

const enlaces = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
  { href: "/programa", label: "Programa" },
  { href: "/noticias", label: "Noticias" },
];

function LineaCarril() {
  return (
    <div
      aria-hidden="true"
      className="h-[3px] w-full bg-[repeating-linear-gradient(90deg,#E8A93C_0px,#E8A93C_24px,transparent_24px,transparent_48px)]"
    />
  );
}

function IconoMenu({ abierto }: { abierto: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="h-6 w-6"
    >
      {abierto ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function PublicLayout({ children }: { children: ReactNode }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF6EE]">
      <header className="sticky top-0 z-40 bg-[#FBF6EE]/95 backdrop-blur border-b border-[#7A2048]/10">
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-semibold text-[#7A2048] tracking-tight"
            onClick={() => setMenuAbierto(false)}
          >
            Mujeres al Volante RD
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-sm text-neutral-700">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link href={enlace.href} className="hover:text-[#7A2048] transition">
                  {enlace.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/registro"
              className="hidden md:inline-block rounded-full bg-[#7A2048] px-4 py-2 text-sm font-medium text-white hover:bg-[#671b3d] transition"
            >
              Inscríbete
            </Link>

            <button
              type="button"
              onClick={() => setMenuAbierto((abierto) => !abierto)}
              aria-expanded={menuAbierto}
              aria-controls="menu-movil"
              aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-[#7A2048] hover:bg-[#7A2048]/5 transition"
            >
              <IconoMenu abierto={menuAbierto} />
            </button>
          </div>
        </nav>
        <LineaCarril />

        {menuAbierto && (
          <div id="menu-movil" className="md:hidden bg-white border-b border-[#7A2048]/10">
            <ul className="mx-auto max-w-6xl px-6 py-4 space-y-1">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <Link
                    href={enlace.href}
                    onClick={() => setMenuAbierto(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm text-neutral-700 hover:bg-[#7A2048]/5 hover:text-[#7A2048] transition"
                  >
                    {enlace.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/registro"
                  onClick={() => setMenuAbierto(false)}
                  className="block rounded-full bg-[#7A2048] px-4 py-2.5 text-sm font-medium text-white text-center hover:bg-[#671b3d] transition"
                >
                  Inscríbete
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#7A2048]/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-[#7A2048]">Mujeres al Volante RD</p>
            <p className="text-sm text-neutral-500 mt-1">
              Enseñando a conducir desde 2017 · Alcance nacional
            </p>
          </div>
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Mujeres al Volante RD. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}