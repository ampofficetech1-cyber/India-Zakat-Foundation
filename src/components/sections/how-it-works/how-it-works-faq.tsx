"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { howItWorksFaqCategories } from "@/lib/data/how-it-works";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function HowItWorksFaq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-muted/40 py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Complete Guide & FAQs"
          title="Everything You Need to Know"
          description="Browse answers by topic covering cause raising, KYC verification, fees, withdrawals, 80G receipts, and bank transfers."
        />

        <Reveal className="mx-auto mt-10 max-w-4xl">
          <Tabs defaultValue={howItWorksFaqCategories[0].id} className="gap-4">
            <TabsList className="mb-2 grid! h-auto! w-full grid-cols-2 gap-1.5 rounded-2xl bg-card p-1.5 shadow-soft ring-1 ring-border sm:mx-auto sm:inline-flex! sm:w-fit">
              {howItWorksFaqCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="h-auto! rounded-xl px-2 py-2 text-[11px] font-semibold data-[state=active]:bg-secondary data-[state=active]:text-white sm:px-4 sm:text-sm"
                >
                  <span>{category.label}</span>
                  <span className="ml-1 hidden text-[11px] opacity-70 sm:inline">
                    ({category.items.length})
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {howItWorksFaqCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <Accordion
                  type="single"
                  collapsible
                  defaultValue={category.items[0]?.id}
                  className="space-y-3"
                >
                  {category.items.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="text-sm sm:text-base">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        {item.paragraphs?.map((p) => (
                          <p key={p}>{p}</p>
                        ))}

                        {item.numbered && (
                          <ol className="list-decimal space-y-1.5 pl-5">
                            {item.numbered.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        )}

                        {item.bullets && (
                          <ul className="list-disc space-y-1.5 pl-5">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}

                        {item.bankDetails && (
                          <dl className="grid grid-cols-1 gap-2 rounded-xl border border-border bg-muted/50 p-4 sm:grid-cols-2">
                            {item.bankDetails.map((row) => (
                              <div key={row.label}>
                                <dt className="text-xs font-medium text-muted-foreground">
                                  {row.label}
                                </dt>
                                <dd className="text-sm font-semibold text-foreground">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        {item.closing && <p>{item.closing}</p>}

                        {item.links && item.links.length > 0 && (
                          <div className="flex flex-wrap gap-4 pt-1">
                            {item.links.map((link) =>
                              link.external ? (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-success hover:underline"
                                >
                                  {link.label} <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-success hover:underline"
                                >
                                  {link.label} <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              )
                            )}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
