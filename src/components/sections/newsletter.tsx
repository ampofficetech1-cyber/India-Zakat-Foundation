"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail } from "lucide-react";
import { toast } from "sonner";

import { newsletterSchema } from "@/lib/validations/contact";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import type { z } from "zod";

type Values = z.infer<typeof newsletterSchema>;

export function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: Values) => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("You're subscribed", { description: `Updates will be sent to ${values.email}` });
    reset();
  };

  return (
    <section id="newsletter" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container-page">
        <Reveal className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success">
            <Mail className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-2xl font-bold text-foreground">Stay close to the impact</h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Monthly updates on newly verified causes and completed impact reports.
          </p>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
            <div className="flex-1 text-left">
              <Input className="h-11" placeholder="you@example.com" {...register("email")} aria-label="Email address" />
              {errors.email && <p className="mt-1.5 text-xs font-medium text-danger">{errors.email.message}</p>}
            </div>
            <Button type="submit" className="h-11 shrink-0" disabled={isSubmitting}>
              {isSubmitting ? "Subscribing…" : "Subscribe"}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
