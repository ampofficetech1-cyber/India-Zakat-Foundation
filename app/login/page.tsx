import { AuthShell } from "@/components/sections/auth-shell";
import { LoginForm } from "@/components/sections/login-form";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to track your donations and impact.">
      <LoginForm />
    </AuthShell>
  );
}
