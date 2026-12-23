import { AuthShell } from "@/components/sections/auth-shell";
import { ForgotPasswordForm } from "@/components/sections/forgot-password-form";

export const metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset your password" subtitle="We'll send a verification code to your email.">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
