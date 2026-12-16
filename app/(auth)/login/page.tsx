import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/src/features/auth";

export const metadata: Metadata = {
  title: "Sign in | Cashier POS",
  description: "Sign in to access your Cashier POS workspace.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Sign in to Cashier"
      switchPrompt="Don't have an account?"
      switchLabel="Sign up"
      switchHref="/signup"
    >
      <LoginForm />
    </AuthShell>
  );
}
