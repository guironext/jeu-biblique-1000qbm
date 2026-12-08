import { SiteFooter } from "@/app/ui/site-footer";
import { SlimSessionHeader } from "@/app/ui/slim-session-header";
import { requireUser } from "@/lib/dal";
import { redirect } from "next/navigation";

export default async function OnboardingLayout({
  children,
}: LayoutProps<"/onboarding">) {
  const { user } = await requireUser();

  if (user.role === "ADMIN") {
    redirect("/admin");
  }

  return (
    <div className="flex flex-1 flex-col">
      <SlimSessionHeader email={user.email} badge="Joueur" />
      <div className="flex-1">{children}</div>
      <SiteFooter
        variant="player"
        tagline="Un parcours de questions à choix unique, stage après stage."
        links={[
          { href: "/", label: "Accueil" },
          { href: "/onboarding", label: "Profil" },
        ]}
      />
    </div>
  );
}
