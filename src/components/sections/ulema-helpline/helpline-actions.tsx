"use client";

import * as React from "react";
import { Check, Copy, Phone } from "lucide-react";
import { toast } from "sonner";

import { helplineInfo } from "@/lib/data/ulema-helpline";
import { Button } from "@/components/ui/button";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function CopyHelplineButton({
  variant = "outline",
  size = "lg",
  dark = true,
}: {
  variant?: "outline" | "default" | "ghost";
  size?: "sm" | "default" | "lg";
  dark?: boolean;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(helplineInfo.phoneRaw);
      setCopied(true);
      toast.success(`Helpline number copied: ${helplineInfo.phoneRaw}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy number. Please dial 02250333666.");
    }
  };

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      onClick={handleCopy}
      className={
        dark && variant === "outline"
          ? "border-white/25 text-white hover:bg-white/10 hover:text-white"
          : undefined
      }
    >
      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied!" : "Copy Number"}
    </Button>
  );
}

export function HelplineCallActions({ showWhatsapp = false }: { showWhatsapp?: boolean }) {
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(helplineInfo.whatsappShareText)}`;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      <Button size="lg" asChild className="shadow-glow">
        <a href={helplineInfo.telHref}>
          <Phone className="h-4 w-4" /> Call Now – {helplineInfo.phoneRaw}
        </a>
      </Button>

      <CopyHelplineButton />

      {showWhatsapp && (
        <Button
          size="lg"
          variant="outline"
          asChild
          className="border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25 hover:text-white"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Share on WhatsApp
          </a>
        </Button>
      )}
    </div>
  );
}
