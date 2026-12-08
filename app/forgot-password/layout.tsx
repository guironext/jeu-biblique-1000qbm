import { PublicShell } from "@/app/ui/public-shell";

export default function ForgotPasswordLayout({
  children,
}: LayoutProps<"/forgot-password">) {
  return <PublicShell>{children}</PublicShell>;
}
