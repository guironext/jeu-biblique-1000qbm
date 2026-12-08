import { Suspense } from "react";
import { LoginForm } from "@/app/ui/login-form";
import { PublicShell } from "@/app/ui/public-shell";

export default function LoginPage() {
  return (
    <PublicShell>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </PublicShell>
  );
}
