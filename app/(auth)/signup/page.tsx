import type { Metadata } from "next";
import { AuthShell, SignupForm } from "@/src/features/auth";

export const metadata: Metadata = {
  title: "Create account | Cashier POS",
  description: "Create a Cashier POS account for daily counter operations.",
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      switchPrompt="Already have an account?"
      switchLabel="Sign in"
      switchHref="/login"
    >
      <SignupForm />
    </AuthShell>
  );
}
