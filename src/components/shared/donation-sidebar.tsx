"use client";

import * as React from "react";
import { BadgeCheck, Heart, Share2, Shield } from "lucide-react";
import { toast } from "sonner";

import { Cause } from "@/types";
import { cn, formatINR, percentFunded } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const QUICK_AMOUNTS = [500, 1000, 2500, 5000];

export function DonationSidebar({ cause }: { cause: Cause }) {
  const [amount, setAmount] = React.useState<number | null>(1000);
  const percent = percentFunded(cause.raised, cause.goal);

  const handleDonate = () => {
    toast.success(`Redirecting to secure checkout for ${formatINR(amount ?? 0)}`, {
      description: "This is a prototype — no live payment gateway is connected.",
    });
  };

  return (
    <Card className="sticky top-24">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">{formatINR(cause.raised, true)}</span>
          <span className="text-sm font-semibold text-brand-hover">{percent}% funded</span>
        </div>
        <Progress value={percent} className="mt-3" />
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>Goal {formatINR(cause.goal, true)}</span>
          <span>{cause.daysLeft} days left</span>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-2">
          {QUICK_AMOUNTS.map((amt) => (
            <button
              key={amt}
              onClick={() => setAmount(amt)}
              className={cn(
                "rounded-xl border px-2 py-2.5 text-sm font-semibold transition-colors",
                amount === amt
                  ? "border-brand bg-accent text-brand-hover"
                  : "border-border text-foreground hover:border-brand/50"
              )}
            >
              ₹{amt.toLocaleString("en-IN")}
            </button>
          ))}
        </div>

        <Button size="lg" className="mt-5 w-full" onClick={handleDonate}>
          <Heart className="h-4 w-4" /> Donate Now
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="mt-2.5 w-full"
          onClick={() => toast.success("Link copied to clipboard")}
        >
          <Share2 className="h-4 w-4" /> Share this cause
        </Button>

        <div className="mt-6 space-y-2.5 border-t border-border pt-5 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-info" /> Verified &amp; field-audited cause
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-success" /> 100% of your donation reaches this cause
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
