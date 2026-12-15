import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const reports = [
  { id: 1, client: "Acme Corp", title: "Q1 2026 Financial Review", date: "Mar 15, 2026", type: "Quarterly", status: "Ready" },
  { id: 2, client: "TechFlow Inc", title: "February Monthly Report", date: "Mar 1, 2026", type: "Monthly", status: "Ready" },
  { id: 3, client: "GreenLeaf Co", title: "Q1 2026 Financial Review", date: "Mar 15, 2026", type: "Quarterly", status: "Generating" },
  { id: 4, client: "Summit Partners", title: "Annual Performance Report", date: "Feb 28, 2026", type: "Annual", status: "Ready" },
  { id: 5, client: "BlueWave Ltd", title: "February Monthly Report", date: "Mar 1, 2026", type: "Monthly", status: "Ready" },
  { id: 6, client: "Nexus Group", title: "Onboarding Assessment", date: "Feb 20, 2026", type: "Custom", status: "Ready" },
];

export default function Reports() {
  return (
    <div className="page-container">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground">Auto-generated client reports and financial summaries.</p>
      </div>

      <div className="space-y-2">
        {reports.map((r) => (
          <Card key={r.id} className="border shadow-none hover:shadow-sm transition-shadow">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{r.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {r.client} · {r.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-xs">
                  {r.type}
                </Badge>
                <Badge variant={r.status === "Ready" ? "default" : "secondary"} className="text-xs">
                  {r.status}
                </Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" aria-label="Download report">
                  <Download className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
