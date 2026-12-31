"use client";

import {
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Heart,
  Home,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import {
  categoryDocumentGroups,
  type CategoryDocumentGroup,
} from "@/lib/data/our-process";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categoryIcons: Record<CategoryDocumentGroup["id"], LucideIcon> = {
  education: GraduationCap,
  medical: Stethoscope,
  livelihood: Briefcase,
  marriage: Heart,
  rent: Home,
};

export function CategoryDocuments() {
  return (
    <section
      id="required-documents"
      className="scroll-mt-24 bg-muted/40 py-14 sm:py-18"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Category-Wise Checklist"
          title="Required Documents"
          description="Select a cause category below to view all mandatory and supporting documents required for approval."
        />

        <Reveal className="mx-auto mt-10 max-w-4xl">
          <Tabs defaultValue={categoryDocumentGroups[0].id} className="gap-5">
            <TabsList className="flex! h-auto! w-full flex-wrap justify-center gap-1.5 rounded-2xl bg-card p-1.5 shadow-soft ring-1 ring-border sm:mx-auto sm:inline-flex! sm:w-fit">
              {categoryDocumentGroups.map((group) => {
                const Icon = categoryIcons[group.id];
                return (
                  <TabsTrigger
                    key={group.id}
                    value={group.id}
                    className="h-auto! rounded-xl px-3 py-2 text-xs font-semibold data-[state=active]:bg-secondary data-[state=active]:text-white sm:px-4 sm:text-sm"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>{group.tabLabel}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {categoryDocumentGroups.map((group) => {
              const Icon = categoryIcons[group.id];
              const mandatoryCount = group.documents.filter((d) => d.mandatory).length;
              const supportingCount = group.documents.length - mandatoryCount;

              return (
                <TabsContent key={group.id} value={group.id} className="mt-0">
                  <Card>
                    <CardHeader className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <CardTitle className="text-lg sm:text-xl">{group.title}</CardTitle>
                          <p className="text-xs text-muted-foreground sm:text-sm">
                            {group.documents.length} verification documents in this category
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="success">{mandatoryCount} Mandatory</Badge>
                        {supportingCount > 0 && (
                          <Badge variant="outline">{supportingCount} Supporting</Badge>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="pt-5">
                      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {group.documents.map((doc) => (
                          <li
                            key={doc.label}
                            className="flex items-start justify-between gap-3 rounded-xl border border-border/80 bg-muted/30 p-3.5"
                          >
                            <div className="flex items-start gap-2.5">
                              {doc.mandatory ? (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                              ) : (
                                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                              )}
                              <span className="text-sm font-medium leading-snug text-foreground">
                                {doc.label}
                              </span>
                            </div>
                            <Badge
                              variant={doc.mandatory ? "success" : "outline"}
                              className="shrink-0"
                            >
                              {doc.mandatory ? "Mandatory" : "Supporting"}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
