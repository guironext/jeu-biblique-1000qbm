"use client";

import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { BrandLogo } from "@/app/ui/brand-logo";

export function SlimSessionHeader({
  email,
  badge,
}: {
  email: string;
  badge: string;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-olive-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2.5 pt-[max(0.65rem,env(safe-area-inset-top))] sm:px-6 sm:py-3 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-olive-700/50"
          >
            <BrandLogo size="header" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight text-stone-900">
                1000 QBM+
              </span>
              <span className="hidden text-[11px] font-medium tracking-[0.16em] text-olive-800 uppercase sm:block">
                Jeu biblique
              </span>
            </span>
          </Link>
          <span className="rounded-full bg-olive-50 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-olive-800 uppercase">
            {badge}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <p className="hidden max-w-44 truncate text-sm text-stone-600 sm:block">
            {email}
          </p>
          <form action={logout}>
            <button
              type="submit"
              className="text-sm font-medium text-stone-700 underline-offset-4 hover:underline"
            >
              Déconnexion
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
