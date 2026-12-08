"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/app/ui/brand-logo";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicHeader({
  signedIn,
  continueHref,
}: {
  signedIn: boolean;
  continueHref: string;
}) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-olive-200/70 bg-white/90 text-stone-900 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2.5 pt-[max(0.65rem,env(safe-area-inset-top))] sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-olive-700/50"
        >
          <BrandLogo size="header" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-stone-900 sm:text-base">
              1000 QBM+
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.16em] text-olive-800 uppercase sm:block">
              Jeu biblique
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="ml-auto flex items-center gap-1 sm:gap-2"
        >
          <Link
            href="/"
            className={`hidden h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors sm:inline-flex ${
              isActive(pathname, "/")
                ? "bg-olive-50 text-olive-900"
                : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
            }`}
          >
            Accueil
          </Link>
          {signedIn ? (
            <Link
              href={continueHref}
              className="inline-flex h-10 items-center rounded-lg bg-olive-800 px-3.5 text-sm font-semibold text-white hover:bg-olive-900 sm:px-4"
            >
              Continuer
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className={`inline-flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive(pathname, "/login")
                    ? "bg-olive-50 text-olive-900"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                }`}
              >
                Connexion
              </Link>
              <Link
                href="/register"
                className="inline-flex h-10 items-center rounded-lg bg-olive-800 px-3.5 text-sm font-semibold text-white hover:bg-olive-900 sm:px-4"
              >
                S&apos;inscrire
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
