import { AuthShell } from "@/components/sections/auth-shell";
import { SignupForm } from "@/components/sections/signup-form";

export const metadata = { title: "Sign Up" };

export default function SignupPage() {
  return (
    <AuthShell title="Create your account" subtitle="Join as a donor, beneficiary, volunteer, or NGO partner.">
      <SignupForm />
    </AuthShell>
  );
}
