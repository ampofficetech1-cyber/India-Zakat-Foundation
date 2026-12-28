"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  forgotPasswordEmailSchema,
  otpSchema,
  resetPasswordSchema,
} from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import type { z } from "zod";

type EmailValues = z.infer<typeof forgotPasswordEmailSchema>;
type OtpValues = z.infer<typeof otpSchema>;
type ResetValues = z.infer<typeof resetPasswordSchema>;

export function ForgotPasswordForm() {
  const [stage, setStage] = React.useState<"email" | "otp" | "reset" | "done">("email");
  const [email, setEmail] = React.useState("");

  const emailForm = useForm<EmailValues>({ resolver: zodResolver(forgotPasswordEmailSchema) });
  const otpForm = useForm<OtpValues>({ resolver: zodResolver(otpSchema) });
  const resetForm = useForm<ResetValues>({ resolver: zodResolver(resetPasswordSchema) });

  const submitEmail = async (values: EmailValues) => {
    await new Promise((r) => setTimeout(r, 600));
    setEmail(values.email);
    toast.success("Code sent", { description: `A 6-digit code was sent to ${values.email}` });
    setStage("otp");
  };

  const submitOtp = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setStage("reset");
  };

  const submitReset = async () => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Password reset");
    setStage("done");
  };

  if (stage === "done") {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/10 p-6 text-center">
        <p className="text-sm font-semibold text-foreground">Your password has been reset</p>
        <p className="mt-1.5 text-xs text-muted-foreground">You can now log in with your new password.</p>
        <Button asChild className="mt-5 w-full">
          <Link href="/login">Back to login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      {stage === "email" && (
        <Form {...emailForm}>
          <form onSubmit={emailForm.handleSubmit(submitEmail)} className="space-y-5">
            <FormField
              control={emailForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full" disabled={emailForm.formState.isSubmitting}>
              {emailForm.formState.isSubmitting ? "Sending code…" : "Send reset code"}
            </Button>
          </form>
        </Form>
      )}

      {stage === "otp" && (
        <Form {...otpForm}>
          <form onSubmit={otpForm.handleSubmit(submitOtp)} className="space-y-5">
            <p className="text-xs text-muted-foreground">
              Enter the 6-digit code sent to <span className="font-medium text-foreground">{email}</span>
            </p>
            <FormField
              control={otpForm.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Verification code</FormLabel>
                  <FormControl>
                    <div className="flex justify-center">
                      <InputOTP maxLength={6} value={field.value ?? ""} onChange={field.onChange}>
                        <InputOTPGroup>
                          <InputOTPSlot index={0} className="h-11 w-11 text-base font-semibold" />
                          <InputOTPSlot index={1} className="h-11 w-11 text-base font-semibold" />
                          <InputOTPSlot index={2} className="h-11 w-11 text-base font-semibold" />
                          <InputOTPSlot index={3} className="h-11 w-11 text-base font-semibold" />
                          <InputOTPSlot index={4} className="h-11 w-11 text-base font-semibold" />
                          <InputOTPSlot index={5} className="h-11 w-11 text-base font-semibold" />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full" disabled={otpForm.formState.isSubmitting}>
              Verify code
            </Button>
            <button
              type="button"
              onClick={() => setStage("email")}
              className="w-full text-center text-xs font-medium text-brand-hover hover:underline"
            >
              Use a different email
            </button>
          </form>
        </Form>
      )}

      {stage === "reset" && (
        <Form {...resetForm}>
          <form onSubmit={resetForm.handleSubmit(submitReset)} className="space-y-5">
            <FormField
              control={resetForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={resetForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm new password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full" disabled={resetForm.formState.isSubmitting}>
              Reset password
            </Button>
          </form>
        </Form>
      )}
    </div>
  );
}
