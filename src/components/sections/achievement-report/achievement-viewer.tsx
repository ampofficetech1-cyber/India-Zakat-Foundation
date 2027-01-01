"use client";

import { Award, Download, ExternalLink } from "lucide-react";

import {
  achievementReports,
  getDriveDownloadUrl,
  getDrivePreviewUrl,
  getDriveViewUrl,
} from "@/lib/data/achievement-report";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AchievementViewer() {
  return (
    <section id="yearly-reports" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Annual Milestones"
          title="6-Year Achievement Reports"
          description="Select any year below to read the full achievement report directly on this page, open it in Google Drive, or download a PDF copy."
        />

        <Reveal className="mx-auto mt-10 max-w-5xl">
          <Tabs defaultValue={achievementReports[0].id} className="gap-4">
            <TabsList className="mb-2 grid! h-auto! w-full grid-cols-3 gap-1.5 rounded-2xl bg-muted p-1.5 sm:mx-auto sm:inline-flex! sm:w-fit">
              {achievementReports.map((report) => (
                <TabsTrigger
                  key={report.id}
                  value={report.id}
                  className="h-9! whitespace-nowrap rounded-xl px-3 text-xs font-semibold data-[state=active]:bg-secondary data-[state=active]:text-white data-[state=active]:shadow-soft sm:h-auto! sm:px-4 sm:py-2 sm:text-sm"
                >
                  {report.tabLabel}
                </TabsTrigger>
              ))}
            </TabsList>

            {achievementReports.map((report) => (
              <TabsContent key={report.id} value={report.id} className="mt-0">
                <Card className="overflow-hidden">
                  <div className="flex flex-col justify-between gap-4 border-b border-border bg-muted/40 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                        <Award className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="success">{report.badgeLabel}</Badge>
                          <Badge variant="outline">Annual Report</Badge>
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold text-foreground sm:text-lg">
                          {report.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                          {report.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={getDriveViewUrl(report.fileId)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> Open
                        </a>
                      </Button>
                      <Button size="sm" asChild>
                        <a
                          href={getDriveDownloadUrl(report.fileId)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="h-3.5 w-3.5" /> Download PDF
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="w-full overflow-hidden bg-muted">
                    <iframe
                      src={getDrivePreviewUrl(report.fileId)}
                      title={report.title}
                      width="100%"
                      loading="lazy"
                      allow="autoplay"
                      style={{ width: "100%" }}
                      className="block aspect-[3/4] w-full min-w-full border-0 sm:aspect-auto sm:h-[680px] lg:h-[740px]"
                    />
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
