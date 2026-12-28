// portal/src/app/(user)/dashboard/page.tsx
import type { Metadata } from "next";
import { CalendarCheck, CalendarDays, HandHeart, Receipt } from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { CauseStatsCards } from "@/components/causes/CauseStatsCards";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { ActiveCausesCard } from "@/components/dashboard/ActiveCausesCard";
import { AttentionCard } from "@/components/dashboard/AttentionCard";
import { RecentDonationsCard } from "@/components/dashboard/RecentDonationsCard";
import { RecentActivityCard } from "@/components/dashboard/RecentActivityCard";
import { MOCK_MY_CAUSES } from "@/lib/mock/causes";
import { MOCK_MY_DONATIONS } from "@/lib/mock/donations";
import { MOCK_USER } from "@/lib/mock/user";
import { formatDate, formatINR } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard | IndiaZakat" };
export const dynamic = "force-dynamic"; // days left and greeting date use today's date

// Indian financial year: 1 April to 31 March
function financialYearStart(now = new Date()) {
    const year = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
    return new Date(Date.UTC(year, 3, 1));
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h2 className="text-section text-foreground">{children}</h2>;
}

export default function DashboardPage() {
    const causes = MOCK_MY_CAUSES;
    const donations = MOCK_MY_DONATIONS;

    const fyStart = financialYearStart();
    const lifetime = donations.reduce((sum, d) => sum + d.amount, 0);
    const thisFy = donations.filter((d) => new Date(d.donatedOn) >= fyStart).reduce((sum, d) => sum + d.amount, 0);
    const average = donations.length ? Math.round(lifetime / donations.length) : 0;
    const last = [...donations].sort((a, b) => b.donatedOn.localeCompare(a.donatedOn))[0];
    const fyLabel = `FY ${fyStart.getUTCFullYear()}–${String(fyStart.getUTCFullYear() + 1).slice(-2)}`;

    return (
        <div className="mx-auto w-full max-w-[1400px] space-y-8 px-4 py-8 lg:px-12 lg:py-10">
            <DashboardHero name={MOCK_USER.name} />

            <div className="space-y-4">
                <SectionTitle>As a Cause Raiser</SectionTitle>
                <CauseStatsCards causes={causes} />
                <div className="grid gap-6 lg:grid-cols-3">
                    <ActiveCausesCard causes={causes} />
                    <AttentionCard causes={causes} />
                </div>
            </div>

            <div className="space-y-4">
                <SectionTitle>As a Donor</SectionTitle>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard label="Lifetime Giving" value={formatINR(lifetime)} icon={HandHeart} tone="success" />
                    <StatCard label="This Financial Year" value={formatINR(thisFy)} icon={CalendarDays} tone="gold" hint={fyLabel} />
                    <StatCard
                        label="Number of Donations"
                        value={String(donations.length)}
                        icon={Receipt}
                        hint={`Average ${formatINR(average)}`}
                    />
                    <StatCard
                        label="Last Donation"
                        value={last ? formatDate(last.donatedOn) : "–"}
                        icon={CalendarCheck}
                        hint={last ? formatINR(last.amount) : undefined}
                    />
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                    <RecentDonationsCard donations={donations} />
                    <RecentActivityCard causes={causes} />
                </div>
            </div>
        </div>
    );
}