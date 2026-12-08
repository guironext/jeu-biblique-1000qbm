import { HomeHero } from "@/app/ui/home-hero";
import { PublicShell } from "@/app/ui/public-shell";
import { getCurrentSession } from "@/lib/dal";
import { Source_Serif_4 } from "next/font/google";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default async function Home() {
  const session = await getCurrentSession();
  const href = !session?.userId
    ? "/register"
    : session.role === "ADMIN"
      ? "/admin"
      : session.onboarded
        ? "/joueur"
        : "/onboarding";

  return (
    <PublicShell>
      <HomeHero
        href={href}
        signedIn={Boolean(session?.userId)}
        headingClassName={sourceSerif.className}
      />
    </PublicShell>
  );
}
