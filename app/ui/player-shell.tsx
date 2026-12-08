import { SessionChrome } from "@/app/ui/session-chrome";
import { SiteFooter } from "@/app/ui/site-footer";
import { translateJoueur } from "@/lib/joueur-i18n";

export function PlayerShell({
  email,
  locale,
  children,
}: {
  email: string;
  locale?: string;
  children: React.ReactNode;
}) {
  const t = (key: Parameters<typeof translateJoueur>[0]) =>
    translateJoueur(key, locale ?? "fr");
  const links = [
    { href: "/joueur", label: t("navHome") },
    { href: "/joueur/stages", label: t("navStages") },
    { href: "/compte", label: t("navAccount") },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <SessionChrome
        brand="1000 QBM+"
        badge="Joueur"
        email={email}
        variant="player"
        links={links}
      />
      <div className="flex-1">{children}</div>
      <SiteFooter
        variant="player"
        tagline={t("footerTagline")}
        links={links}
      />
    </div>
  );
}
