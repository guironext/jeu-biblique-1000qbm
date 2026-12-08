import { PublicHeader } from "@/app/ui/public-header";
import { SiteFooter } from "@/app/ui/site-footer";
import { getCurrentSession } from "@/lib/dal";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const session = await getCurrentSession();
  const continueHref = !session?.userId
    ? "/register"
    : session.role === "ADMIN"
      ? "/admin"
      : session.onboarded
        ? "/joueur"
        : "/onboarding";

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <PublicHeader
        signedIn={Boolean(session?.userId)}
        continueHref={continueHref}
      />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter
        variant="public"
        tagline="Un parcours de questions à choix unique, stage après stage."
        links={[
          { href: "/", label: "Accueil" },
          { href: "/register", label: "S'inscrire" },
          { href: "/login", label: "Connexion" },
        ]}
      />
    </div>
  );
}
