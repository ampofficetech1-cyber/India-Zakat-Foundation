"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Building2, Check, HandHeart, Heart, User } from "lucide-react";
import { toast } from "sonner";

import {
  RoleValues,
  SignupDetailsValues,
  SignupSecurityValues,
  roleSchema,
  signupDetailsSchema,
  signupSecuritySchema,
} from "@/lib/validations/auth";
import { UserRole } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const ROLES: { value: UserRole; label: string; description: string; icon: typeof User }[] = [
  { value: "donor", label: "Donor", description: "Give Zakat & Sadaqah to verified causes", icon: HandHeart },
  { value: "beneficiary", label: "Beneficiary", description: "Apply for support for yourself or family", icon: Heart },
  { value: "volunteer", label: "Volunteer", description: "Help verify causes and support operations", icon: User },
  { value: "ngo", label: "NGO Partner", description: "Raise and manage causes on behalf of your org", icon: Building2 },
];

const STEPS = ["Role", "Details", "Security"];

export function SignupForm() {
  const [step, setStep] = React.useState(0);
  const [role, setRole] = React.useState<UserRole | null>(null);
  const [details, setDetails] = React.useState<SignupDetailsValues | null>(null);

  const roleForm = useForm<RoleValues>({ resolver: zodResolver(roleSchema) });
  const detailsForm = useForm<SignupDetailsValues>({
    resolver: zodResolver(signupDetailsSchema),
    defaultValues: { fullName: "", email: "", phone: "", city: "" },
  });
  const securityForm = useForm<SignupSecurityValues>({
    resolver: zodResolver(signupSecuritySchema),
    defaultValues: { password: "", confirmPassword: "", agreeTerms: undefined as unknown as true },
  });

  const submitRole = (values: RoleValues) => {
    setRole(values.role);
    setStep(1);
  };
  const submitDetails = (values: SignupDetailsValues) => {
    setDetails(values);
    setStep(2);
  };
  const submitSecurity = async () => {
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Account created", { description: `Welcome to IndiaZakat, ${details?.fullName ?? ""}` });
  };

  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <React.Fragment key={label}>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                  i < step
                    ? "bg-success text-white"
                    : i === step
                    ? "bg-brand text-brand-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className={cn("hidden text-xs font-medium sm:inline", i === step ? "text-foreground" : "text-muted-foreground")}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-border" />}
          </React.Fragment>
        ))}
      </div>

      {step === 0 && (
        <Form {...roleForm}>
          <form onSubmit={roleForm.handleSubmit(submitRole)} className="space-y-5">
            <FormField
              control={roleForm.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ROLES.map((r) => (
                      <button
                        type="button"
                        key={r.value}
                        onClick={() => field.onChange(r.value)}
                        className={cn(
                          "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-colors",
                          field.value === r.value
                            ? "border-brand bg-accent"
                            : "border-border hover:border-brand/50"
                        )}
                      >
                        <r.icon className={cn("h-6 w-6", field.value === r.value ? "text-brand-hover" : "text-muted-foreground")} />
                        <span className="text-sm font-semibold text-foreground">{r.label}</span>
                        <span className="text-xs text-muted-foreground">{r.description}</span>
                      </button>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full">
              Continue
            </Button>
          </form>
        </Form>
      )}

      {step === 1 && (
        <Form {...detailsForm}>
          <form onSubmit={detailsForm.handleSubmit(submitDetails)} className="space-y-5">
            <FormField
              control={detailsForm.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                    <Input placeholder="Aisha Rahman" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={detailsForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={detailsForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input placeholder="98765 43210" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={detailsForm.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input placeholder="Mumbai" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(0)}>
                Back
              </Button>
              <Button type="submit" className="flex-1">
                Continue
              </Button>
            </div>
          </form>
        </Form>
      )}

      {step === 2 && (
        <Form {...securityForm}>
          <form onSubmit={securityForm.handleSubmit(submitSecurity)} className="space-y-5">
            <FormField
              control={securityForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={securityForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={securityForm.control}
              name="agreeTerms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start gap-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal">
                    I agree to the{" "}
                    <Link href="/terms" className="text-brand-hover hover:underline">
                      Terms of Use
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-brand-hover hover:underline">
                      Privacy Policy
                    </Link>
                  </FormLabel>
                </FormItem>
              )}
            />
            <div className="flex gap-3">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="submit" className="flex-1" disabled={securityForm.formState.isSubmitting}>
                {securityForm.formState.isSubmitting ? "Creating account…" : "Create account"}
              </Button>
            </div>
          </form>
        </Form>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand-hover hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
