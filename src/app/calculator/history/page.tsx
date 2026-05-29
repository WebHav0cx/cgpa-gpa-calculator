import { Card } from "../../../components/ui/Card";

export default function HistoryPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-semibold">Calculation History</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Review recent GPA and CGPA calculations from your sessions.</p>
      </div>

      <Card title="History" description="Recent calculator activity">
        <div className="space-y-6 text-slate-600 dark:text-slate-300">
          <p>No history is available yet. Perform a GPA or CGPA calculation to populate this list.</p>
          <p>The calculator history page is ready to store your latest sessions and helpful notes.</p>
        </div>
      </Card>
    </div>
  );
}
