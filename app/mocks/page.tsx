import PageHeader from "@/components/PageHeader";
import MockExchange from "@/components/MockExchange";
import { mockRounds } from "@/data/mocks";

export const metadata = { title: "Mock Interviews with Model Answers" };

export default function MocksPage() {
  return (
    <div>
      <PageHeader
        number="08"
        title="Mock Interviews with Model Answers"
        description="HR, technical, hiring manager, partner-level, case-style, guesstimate, brainteaser, and current-affairs rounds — full exchanges."
      />
      <div className="space-y-6">
        {mockRounds.map((r) => (
          <MockExchange key={r.id} round={r} />
        ))}
      </div>
    </div>
  );
}
