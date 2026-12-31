"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  Coins,
  Gem,
  Handshake,
  Landmark,
  Phone,
  RotateCcw,
  Scale,
  Sprout,
  Tractor,
  TrendingUp,
} from "lucide-react";

import {
  calculateZakat,
  GOLD_NISAB_GRAMS,
  INITIAL_ZAKAT_INPUTS,
  MAX_ZAKAT_INPUT,
  SILVER_NISAB_GRAMS,
  type NisabBasis,
  type ZakatInputs,
} from "@/lib/zakat-calculations";
import { cn, formatINR } from "@/lib/utils";
import { InputWithPrefix } from "@/components/shared/InputWithPrefix";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

function NumField({
  id,
  label,
  hint,
  prefix = "₹",
  rawValue,
  placeholder = "0",
  integerOnly = false,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  prefix?: string;
  rawValue: string;
  placeholder?: string;
  integerOnly?: boolean;
  onChange: (raw: string, numeric: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-medium leading-snug text-foreground sm:text-sm">
        {label}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <InputWithPrefix
        id={id}
        prefix={prefix}
        type="text"
        inputMode={integerOnly ? "numeric" : "decimal"}
        autoComplete="off"
        placeholder={placeholder}
        className="pl-10!"
        value={rawValue}
        onChange={(e) => {
          const next = e.target.value.trim();
          const pattern = integerOnly ? /^\d*$/ : /^\d*\.?\d*$/;
          if (!pattern.test(next)) return;
          if (next === "" || next === ".") {
            onChange(next, 0);
            return;
          }
          const parsed = Number(next);
          if (!Number.isFinite(parsed) || parsed > MAX_ZAKAT_INPUT) return;
          onChange(next, parsed);
        }}
      />
    </div>
  );
}

function SectionBadge({ amount, negative = false }: { amount: number; negative?: boolean }) {
  if (amount <= 0) return null;
  return (
    <Badge variant={negative ? "warning" : "success"} className="ml-auto mr-2 tabular-nums">
      {negative ? "− " : ""}
      {formatINR(Math.round(amount))}
    </Badge>
  );
}

export function ZakatCalculatorWidget() {
  const [inputs, setInputs] = React.useState<ZakatInputs>(INITIAL_ZAKAT_INPUTS);
  const [rawValues, setRawValues] = React.useState<Partial<Record<keyof ZakatInputs, string>>>({});

  const setNumField = (key: Exclude<keyof ZakatInputs, "nisabBasis">, raw: string, numeric: number) => {
    setRawValues((prev) => ({ ...prev, [key]: raw }));
    setInputs((prev) => ({ ...prev, [key]: numeric }));
  };

  const fieldProps = (key: Exclude<keyof ZakatInputs, "nisabBasis">) => ({
    id: key,
    rawValue: rawValues[key] ?? "",
    onChange: (raw: string, numeric: number) => setNumField(key, raw, numeric),
  });

  const result = React.useMemo(() => calculateZakat(inputs), [inputs]);

  const setBasis = (basis: NisabBasis) => setInputs((prev) => ({ ...prev, nisabBasis: basis }));
  const resetAll = () => {
    setRawValues({});
    setInputs(INITIAL_ZAKAT_INPUTS);
  };

  const effective22kRate = inputs.gold22kRate || inputs.goldRate22k;
  const effectiveSilverRate = inputs.silverRateOverride || inputs.silverRatePerGram;

  return (
    <section className="py-10 sm:py-14">
      <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
        {/* Left: Metal Rate + Asset & Liability Accordions */}
        <div className="space-y-5">
          {/* Step 1: Nisab Basis & Local Metal Rate */}
          <Card className="border-brand/40">
            <CardHeader className="pb-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-foreground">
                    <Scale className="h-4 w-4" />
                  </span>
                  <div>
                    <CardTitle className="text-base">Step 1: Local Metal Rate &amp; Nisab</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Enter today&apos;s rate in your city to calculate your Nisab threshold.
                    </p>
                  </div>
                </div>

                <div className="inline-flex rounded-full bg-muted p-1">
                  <button
                    type="button"
                    onClick={() => setBasis("gold")}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-semibold transition-colors",
                      inputs.nisabBasis === "gold"
                        ? "bg-secondary text-white shadow-soft"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Gold ({GOLD_NISAB_GRAMS}g)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBasis("silver")}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-semibold transition-colors",
                      inputs.nisabBasis === "silver"
                        ? "bg-secondary text-white shadow-soft"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Silver ({SILVER_NISAB_GRAMS}g)
                  </button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumField
                  {...fieldProps("goldRate22k")}
                  label="Today's 22 Carat Gold Rate (per gram)"
                  hint="Auto-fills 22K Gold price below"
                  placeholder="e.g. 7500"
                />
                <NumField
                  {...fieldProps("silverRatePerGram")}
                  label="Today's Silver Rate (per gram)"
                  hint="Auto-fills Silver price below"
                  placeholder="e.g. 95"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/60 px-4 py-2.5 text-xs">
                <span className="text-muted-foreground">
                  Active Nisab ({inputs.nisabBasis === "gold" ? "7.5 tolas gold" : "52.5 tolas silver"}):
                </span>
                <span className="font-bold tabular-nums text-foreground">
                  {result.hasNisabRate
                    ? formatINR(Math.round(result.nisabThreshold))
                    : `Enter ${inputs.nisabBasis === "gold" ? "22K Gold" : "Silver"} rate above`}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Asset & Liability Categories */}
          <Accordion type="multiple" defaultValue={["gold", "cash"]} className="space-y-3">
            {/* 1. Gold */}
            <AccordionItem value="gold">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Coins className="h-4 w-4 shrink-0 text-brand-hover" />
                  <span>Zakat on Gold (2.5%)</span>
                  <SectionBadge amount={result.subtotals.gold} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("gold24kGrams")}
                    label="24 Carat Gold / Jewellery (Weight)"
                    prefix="g"
                  />
                  <NumField {...fieldProps("gold24kRate")} label="24 Carat Price / gm" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("gold22kGrams")}
                    label="22 Carat Gold / Jewellery (Weight)"
                    prefix="g"
                  />
                  <NumField
                    {...fieldProps("gold22kRate")}
                    label="22 Carat Price / gm"
                    hint={inputs.goldRate22k > 0 && !inputs.gold22kRate ? `Using ${formatINR(inputs.goldRate22k)}/g from Step 1` : undefined}
                    placeholder={effective22kRate > 0 ? String(effective22kRate) : "0"}
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("gold18kGrams")}
                    label="18 Carat Gold / Jewellery (Weight)"
                    prefix="g"
                  />
                  <NumField {...fieldProps("gold18kRate")} label="18 Carat Price / gm" />
                </div>
                <NumField
                  {...fieldProps("otherGoldValue")}
                  label="Other Gold Valuables (Estimated Market Value)"
                />
              </AccordionContent>
            </AccordionItem>

            {/* 2. Silver */}
            <AccordionItem value="silver">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Coins className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>Zakat on Silver (2.5%)</span>
                  <SectionBadge amount={result.subtotals.silver} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Include household silver utensils, artefacts, and jewellery. For utensils, silver is
                  typically 90% pure — enter 90% of total weight.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("silverGrams")}
                    label="Silver Weight (grams)"
                    prefix="g"
                  />
                  <NumField
                    {...fieldProps("silverRateOverride")}
                    label="Silver Price / gm"
                    hint={
                      inputs.silverRatePerGram > 0 && !inputs.silverRateOverride
                        ? `Using ${formatINR(inputs.silverRatePerGram)}/g from Step 1`
                        : undefined
                    }
                    placeholder={effectiveSilverRate > 0 ? String(effectiveSilverRate) : "0"}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 3. Precious Stones */}
            <AccordionItem value="precious-stones">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Gem className="h-4 w-4 shrink-0 text-info" />
                  <span>Zakat on Precious Stones (2.5%)</span>
                  <SectionBadge amount={result.subtotals.preciousStones} />
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <NumField
                  {...fieldProps("preciousStonesValue")}
                  label="Net Market Value of Precious Stones (Diamonds, Rubies, etc.)"
                  hint="Please consult an Aalim regarding applicability for trade vs personal use."
                />
              </AccordionContent>
            </AccordionItem>

            {/* 4. Cash & Bank */}
            <AccordionItem value="cash">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Banknote className="h-4 w-4 shrink-0 text-success" />
                  <span>Zakat on Cash in Hand &amp; Bank (2.5%)</span>
                  <SectionBadge amount={result.subtotals.cash} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumField {...fieldProps("cashInHand")} label="Cash in Hand" />
                <NumField {...fieldProps("cashInSavings")} label="Cash in Savings Accounts" />
                <NumField {...fieldProps("cashInCurrent")} label="Cash in Current Accounts" />
                <NumField {...fieldProps("cashInFd")} label="Cash Held in Fixed Deposits (FD)" />
              </AccordionContent>
            </AccordionItem>

            {/* 5. Investments, Shares, Bonds & Deposits */}
            <AccordionItem value="investments">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <TrendingUp className="h-4 w-4 shrink-0 text-success" />
                  <span>Investments, Shares, Bonds &amp; Advances (2.5%)</span>
                  <SectionBadge amount={result.subtotals.investments} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumField
                  {...fieldProps("loansReceivable")}
                  label="Loans Receivable / Security Deposits / Advances"
                />
                <NumField
                  {...fieldProps("govtPsuBonds")}
                  label="Govt., PSU & Corporate Bonds"
                />
                <NumField
                  {...fieldProps("insurancePaid")}
                  label="Insurance Premiums Paid (incl. bonus)"
                />
                <NumField
                  {...fieldProps("sharesMutualFunds")}
                  label="Shares / Mutual Funds (Market Value)"
                />
                <NumField
                  {...fieldProps("govtSecurityDeposits")}
                  label="Govt. Security Deposits, PF / Gratuity, ADRs"
                />
                <NumField {...fieldProps("privateChits")} label="Private Chits / Funds" />
                <NumField {...fieldProps("postalSavings")} label="Postal Savings / Deposits" />
                <NumField {...fieldProps("otherWealth")} label="Other Sources of Zakatable Wealth" />
              </AccordionContent>
            </AccordionItem>

            {/* 6. Landed Property */}
            <AccordionItem value="property">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Building2 className="h-4 w-4 shrink-0 text-success" />
                  <span>Zakat on Landed Property (2.5%)</span>
                  <SectionBadge amount={result.subtotals.property} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Personal residential houses are exempt. Include only investment/business property,
                  plots held for sale, and net rental income after expenses.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("investmentPropertyValue")}
                    label="Property Held as Investment / Business"
                  />
                  <NumField
                    {...fieldProps("plotsForSaleValue")}
                    label="Plots of Land Held for Sale"
                  />
                </div>
                <NumField
                  {...fieldProps("netRentalIncome")}
                  label="Net Rental Income Saved (after maintenance & expenses)"
                />
              </AccordionContent>
            </AccordionItem>

            {/* 7. Business */}
            <AccordionItem value="business">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-success" />
                  <span>Zakat on Business (2.5%)</span>
                  <SectionBadge amount={result.subtotals.business} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("saleableStock")}
                    label="Value of Saleable Stock (Raw + Finished)"
                  />
                  <NumField
                    {...fieldProps("damagedStock")}
                    label="Value of Damaged / Dead Stock (Scrap Value)"
                  />
                  <NumField
                    {...fieldProps("creditSalesReceivable")}
                    label="Amount Receivable from Credit Sales"
                  />
                  <NumField
                    {...fieldProps("supplierPayables")}
                    label="Less: Amount Payable to Suppliers"
                  />
                  <NumField {...fieldProps("badDebts")} label="Less: Bad Debts" />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 8. Partnership Firms */}
            <AccordionItem value="partnership">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Handshake className="h-4 w-4 shrink-0 text-success" />
                  <span>Share in Partnership Firms (2.5%)</span>
                  <SectionBadge amount={result.subtotals.partnership} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NumField
                  {...fieldProps("partnerCapital")}
                  label="Capital, Reserves & Surplus (Your Share)"
                />
                <NumField {...fieldProps("partnerLoanToFirm")} label="Your Loan to the Firm" />
                <NumField
                  {...fieldProps("partnerAccumulatedProfit")}
                  label="Estimated Accumulated Profit"
                />
                <NumField
                  {...fieldProps("partnerWithdrawals")}
                  label="Less: Withdrawals Made During the Year"
                />
              </AccordionContent>
            </AccordionItem>

            {/* 9. Deductions / Liabilities */}
            <AccordionItem value="deductions">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Landmark className="h-4 w-4 shrink-0 text-warning" />
                  <span>Deductions — Liabilities &amp; Advance Zakat</span>
                  <SectionBadge amount={result.subtotals.deductions} negative />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Deduct only loans taken for Zakatable wealth (exclude personal home or car loans).
                  Advance Zakat paid is subtracted directly from your final Zakat payable.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <NumField
                    {...fieldProps("loansFromFriends")}
                    label="Loans Taken from Friends / Relatives"
                  />
                  <NumField
                    {...fieldProps("loansFromBanks")}
                    label="Bank / Institutional Loans (for Zakatable wealth)"
                  />
                </div>
                <NumField
                  {...fieldProps("advanceZakatPaid")}
                  label="Zakat Already Paid in Advance During the Year"
                  hint="Subtracted directly from your final Zakat Payable"
                />
              </AccordionContent>
            </AccordionItem>

            {/* 10. Agricultural Produce */}
            <AccordionItem value="agriculture">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Sprout className="h-4 w-4 shrink-0 text-success" />
                  <span>Zakat on Agricultural Produce (10% / 7.5% / 5%)</span>
                  <SectionBadge amount={result.agriculturalZakat} />
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Due at harvest time (one-year holding rule does not apply). Calculated at its own
                  rate and added directly to your Total Zakat Payable.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <NumField {...fieldProps("agriRainFedValue")} label="Rainwater Fed (@ 10%)" />
                  <NumField
                    {...fieldProps("agriArtificialValue")}
                    label="Artificial Irrigation (@ 5%)"
                  />
                  <NumField {...fieldProps("agriMixedValue")} label="Mixed Irrigation (@ 7.5%)" />
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 11. Grazing Animals */}
            <AccordionItem value="animals">
              <AccordionTrigger className="text-sm sm:text-base">
                <span className="flex flex-1 items-center gap-2.5">
                  <Tractor className="h-4 w-4 shrink-0 text-success" />
                  <span>Zakat on Grazing Animals (Headcount)</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-xs text-muted-foreground">
                  Enter whole headcount of naturally grazing livestock (dairies/fisheries follow
                  Business rules above).
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <NumField
                    {...fieldProps("sheepGoatsCount")}
                    label="Sheep & Goats (min. 40)"
                    prefix="#"
                    integerOnly
                  />
                  <NumField
                    {...fieldProps("cowsBuffaloesCount")}
                    label="Cows & Buffaloes (min. 30)"
                    prefix="#"
                    integerOnly
                  />
                  <NumField
                    {...fieldProps("camelsCount")}
                    label="Camels (min. 5)"
                    prefix="#"
                    integerOnly
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Right: Sticky Live Zakat Summary */}
        <div className="lg:sticky lg:top-24">
          <Card className="overflow-hidden border-border shadow-lift">
            <div className="bg-secondary px-6 py-5 text-white">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Zakat Summary
                </p>
                {!result.hasNisabRate ? (
                  <Badge variant="warning">Enter Metal Rate</Badge>
                ) : result.isAboveNisab ? (
                  <Badge variant="success" className="bg-emerald-500/20 text-emerald-300">
                    Zakat Applicable
                  </Badge>
                ) : (
                  <Badge variant="muted" className="bg-white/10 text-white/80">
                    Below Nisab
                  </Badge>
                )}
              </div>

              <p className="mt-4 text-xs text-white/70">Total Zakat Payable</p>
              <p className="mt-1 text-3xl font-bold tabular-nums tracking-tight text-brand sm:text-4xl">
                {formatINR(Math.round(result.totalZakatPayable))}
              </p>

              {!result.hasNisabRate && result.netZakatableWealth > 0 && (
                <p className="mt-2 text-xs text-amber-200">
                  Enter today&apos;s {inputs.nisabBasis === "gold" ? "22K Gold" : "Silver"} rate per
                  gram in Step 1 to verify Nisab eligibility.
                </p>
              )}
              {result.hasNisabRate && !result.isAboveNisab && result.netZakatableWealth > 0 && (
                <p className="mt-2 text-xs text-white/75">
                  Net wealth is below the {formatINR(Math.round(result.nisabThreshold))} Nisab
                  threshold — no standard 2.5% Zakat is due.
                </p>
              )}
            </div>

            <CardContent className="space-y-4 p-6">
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Total Zakatable Assets</dt>
                  <dd className="font-semibold tabular-nums text-foreground">
                    {formatINR(Math.round(result.totalAssets))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Less: Deductible Liabilities</dt>
                  <dd className="font-semibold tabular-nums text-foreground">
                    − {formatINR(Math.round(result.totalLiabilities))}
                  </dd>
                </div>
                <Separator />
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-semibold text-foreground">Net Zakatable Wealth</dt>
                  <dd className="font-bold tabular-nums text-foreground">
                    {formatINR(Math.round(result.netZakatableWealth))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <dt className="text-muted-foreground">
                    Nisab ({inputs.nisabBasis === "gold" ? `${GOLD_NISAB_GRAMS}g Gold` : `${SILVER_NISAB_GRAMS}g Silver`})
                  </dt>
                  <dd className="font-medium tabular-nums text-muted-foreground">
                    {result.hasNisabRate ? formatINR(Math.round(result.nisabThreshold)) : "—"}
                  </dd>
                </div>
                <Separator />
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Standard Zakat (2.5%)</dt>
                  <dd className="font-semibold tabular-nums text-success">
                    {formatINR(Math.round(result.standardZakat))}
                  </dd>
                </div>
                {result.agriculturalZakat > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Agricultural Zakat (Ushr)</dt>
                    <dd className="font-semibold tabular-nums text-success">
                      + {formatINR(Math.round(result.agriculturalZakat))}
                    </dd>
                  </div>
                )}
                {result.advanceZakatPaid > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-muted-foreground">Less: Advance Zakat Paid</dt>
                    <dd className="font-semibold tabular-nums text-foreground">
                      − {formatINR(Math.round(result.advanceZakatPaid))}
                    </dd>
                  </div>
                )}
              </dl>

              {result.livestockDue.length > 0 && (
                <div className="rounded-xl border border-success/30 bg-success/10 p-3.5 text-xs">
                  <p className="font-semibold text-success">Livestock Zakat Due (in kind)</p>
                  <ul className="mt-1.5 space-y-1 text-foreground">
                    {result.livestockDue.map((item) => (
                      <li key={item.category}>
                        <span className="font-semibold">{item.category}:</span> {item.due}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                <Button size="lg" asChild className="w-full shadow-glow">
                  <Link href="/causes">
                    Pay Your Zakat Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={resetAll}
                  className="w-full"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Calculator
                </Button>
              </div>

              <p className="pt-1 text-center text-xs text-muted-foreground">
                Have a Fiqh question?{" "}
                <Link
                  href="/explore/ulema-helpline"
                  className="inline-flex items-center gap-1 font-semibold text-success hover:underline"
                >
                  <Phone className="h-3 w-3" /> Call Ulema Helpline
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
