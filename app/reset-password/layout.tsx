import { PublicShell } from "@/app/ui/public-shell";

export default function ResetPasswordLayout({
  children,
}: LayoutProps<"/reset-password">) {
  return <PublicShell>{children}</PublicShell>;
}
