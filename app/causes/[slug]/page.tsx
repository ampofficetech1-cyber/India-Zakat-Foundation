import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Circle, FileText, MapPin, Users } from "lucide-react";

import { fetchCauseBySlug, fetchSimilarCauses } from "@/lib/services/causes.service";
import { causes } from "@/lib/data/causes";
import { formatINR, percentFunded } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { CauseCard } from "@/components/shared/cause-card";
import { DonationSidebar } from "@/components/shared/donation-sidebar";
import { DonorTable } from "@/components/shared/donor-table";
import { FundingChart } from "@/components/shared/funding-chart";
import { Reveal } from "@/components/shared/reveal";

export function generateStaticParams() {
  return causes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cause = await fetchCauseBySlug(slug);
  return { title: cause?.title ?? "Cause not found" };
}

export default async function CauseDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cause = await fetchCauseBySlug(slug);
  if (!cause) notFound();

  const similar = await fetchSimilarCauses(cause);
  const percent = percentFunded(cause.raised, cause.goal);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[46vh] min-h-[360px] w-full overflow-hidden">
          <Image src={cause.coverImage} alt={cause.title} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-secondary/10" />
        </div>

        <div className="container-page relative -mt-24 pb-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/causes">Explore</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1">{cause.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge>{cause.category}</Badge>
              {cause.verified && <Badge variant="info">Verified</Badge>}
              {cause.urgent && <Badge variant="danger">Urgent</Badge>}
            </div>

            <h1 className="mt-3 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {cause.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {cause.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4" /> {cause.beneficiary}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        {/* Main content */}
        <div className="space-y-10">
          {/* Progress summary (mobile-visible) */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:hidden">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-foreground">{formatINR(cause.raised, true)}</span>
              <span className="text-sm font-semibold text-brand-hover">{percent}% funded</span>
            </div>
            <Progress value={percent} className="mt-3" />
          </div>

          <Reveal>
            <h2 className="text-xl font-semibold text-foreground">The story</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {cause.story.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-semibold text-foreground">Funding progress</h2>
            <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <FundingChart data={cause.fundingHistory} />
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-semibold text-foreground">Timeline</h2>
            <ol className="mt-5 space-y-6 border-l border-border pl-6">
              {cause.timeline.map((step) => (
                <li key={step.id} className="relative">
                  <span
                    className={`absolute -left-[1.72rem] flex h-6 w-6 items-center justify-center rounded-full ${
                      step.done ? "bg-success text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-3 w-3" />}
                  </span>
                  <p className="text-sm font-semibold text-foreground">{step.label}</p>
                  <p className="text-xs text-muted-foreground">{new Date(step.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-semibold text-foreground">Gallery</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {cause.gallery.map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={src} alt={`${cause.title} photo ${i + 1}`} fill className="object-cover transition-transform duration-300 hover:scale-105" />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-xl font-semibold text-foreground">Documents</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cause.documents.map((doc) => (
                <div key={doc.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-info/10 text-info">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{doc.label}</p>
                    <p className="text-xs text-muted-foreground">{doc.kind} document</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <Tabs defaultValue="updates">
              <TabsList>
                <TabsTrigger value="updates">Updates</TabsTrigger>
                <TabsTrigger value="donors">Donor list</TabsTrigger>
              </TabsList>
              <TabsContent value="updates" className="space-y-5">
                {cause.updates.map((u) => (
                  <div key={u.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <p className="text-xs text-muted-foreground">
                      {new Date(u.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{u.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
                  </div>
                ))}
              </TabsContent>
              <TabsContent value="donors">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <DonorTable donations={cause.donations} />
                </div>
              </TabsContent>
            </Tabs>
          </Reveal>

          {similar.length > 0 && (
            <Reveal>
              <h2 className="text-xl font-semibold text-foreground">Similar causes</h2>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((c) => (
                  <CauseCard key={c.id} cause={c} />
                ))}
              </div>
            </Reveal>
          )}
        </div>

        {/* Sticky sidebar */}
        <aside className="hidden lg:block">
          <DonationSidebar cause={cause} />
        </aside>
      </div>

      {/* Mobile sticky donate bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-4 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-foreground">{formatINR(cause.raised, true)}</p>
            <p className="text-xs text-muted-foreground">{percent}% of {formatINR(cause.goal, true)}</p>
          </div>
          <Link
            href="#"
            className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-soft"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </div>
  );
}
