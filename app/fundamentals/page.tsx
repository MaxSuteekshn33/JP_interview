import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import { fundamentalsTopics } from "@/data/fundamentals";

export const metadata = { title: "Banking & Markets Fundamentals" };

export default function FundamentalsPage() {
  return (
    <div>
      <PageHeader
        number="03"
        title="Banking & Markets Fundamentals"
        description="Everything expected from a strong MBA intern — the shared vocabulary underneath both the CIB and AWM tracks."
      />
      <div className="space-y-5">
        {fundamentalsTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>
    </div>
  );
}
