import { siteStats } from "@/lib/data/site-content";
import { StatCounter } from "@/components/shared/stat-counter";

export function ImpactStats() {
  return (
    <section className="bg-secondary py-12">
      <div className="container-page grid grid-cols-2 gap-8 sm:grid-cols-4">
        <StatCounter value={siteStats.totalCollections} label="Total Collections" prefix="₹" compact />
        <StatCounter value={siteStats.causesFunded} label="Causes Funded" compact />
        <StatCounter value={siteStats.donationsReceived} label="Donations Received" compact />
        <StatCounter value={siteStats.members} label="Members" compact />
      </div>
    </section>
  );
}
