export type FooterLink = {
  href: string;
  label: string;
};

const CONTACT_PHONE_DISPLAY = "+225 05 02 76 20 70";
const CONTACT_PHONE_HREF = "tel:+2250502762070";

export function SiteFooter({
  variant = "public",
}: {
  variant?: "public" | "player" | "admin";
  tagline?: string;
  links?: FooterLink[];
}) {
  const isAdmin = variant === "admin";
  const muted = isAdmin ? "text-stone-500" : "text-stone-500";
  const link = isAdmin
    ? "text-stone-400 underline-offset-2 transition-colors hover:text-amber-200 hover:underline"
    : "text-stone-600 underline-offset-2 transition-colors hover:text-olive-800 hover:underline";

  return (
    <footer
      className={
        isAdmin
          ? "mt-auto border-t border-stone-800/90 bg-stone-950"
          : "mt-auto border-t border-olive-200/50 bg-[#f4efe6]/90"
      }
    >
      <div
        className={`mx-auto flex w-full max-w-6xl flex-col items-center gap-1 px-4 py-3.5 pb-[max(0.9rem,env(safe-area-inset-bottom))] text-center text-[11px] leading-5 tracking-[0.01em] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:text-left lg:px-8 ${muted}`}
      >
        <p className="sm:shrink-0">
          Pasteur DESSI KOFFI
          <span aria-hidden className="mx-1.5 text-stone-400">
            ·
          </span>
         
        </p>
        <p className="sm:shrink-0 sm:text-center flex flex-col items-center">
          <span aria-hidden className="mx-1.5 text-stone-400">
          © 2026 - 1000 Questions Bibliques pour Moi
            
          </span>
          <span>

          Contactez-nous :{" "}
          <a href={CONTACT_PHONE_HREF} className={link}>
            {CONTACT_PHONE_DISPLAY}
          </a>
          </span>
        </p>
        <p className="sm:shrink-0 sm:text-right">Dev : Guiro G.</p>
      </div>
    </footer>
  );
}
