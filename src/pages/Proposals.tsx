import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const proposals = [
  { id: 1, client: "Acme Corp", title: "Financial Restructuring", value: "$24,500", status: "Sent", date: "Mar 15, 2026", tier: "Growth" },
  { id: 2, client: "TechFlow Inc", title: "Tax Optimization Strategy", value: "$18,200", status: "Draft", date: "Mar 14, 2026", tier: "Basic" },
  { id: 3, client: "GreenLeaf Co", title: "M&A Advisory", value: "$31,000", status: "Accepted", date: "Mar 12, 2026", tier: "Premium" },
  { id: 4, client: "BlueWave Ltd", title: "Cash Flow Analysis", value: "$15,800", status: "Sent", date: "Mar 10, 2026", tier: "Growth" },
  { id: 5, client: "Summit Partners", title: "Investment Strategy", value: "$42,000", status: "Accepted", date: "Mar 8, 2026", tier: "Premium" },
  { id: 6, client: "Nexus Group", title: "Quarterly Review", value: "$8,500", status: "Draft", date: "Mar 7, 2026", tier: "Basic" },
];

const statusVariant = (s: string): "default" | "secondary" | "outline" => {
  switch (s) {
    case "Accepted":
      return "default";
    case "Sent":
      return "secondary";
    default:
      return "outline";
  }
};

export default function Proposals() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filtered = proposals.filter(
    (p) => p.client.toLowerCase().includes(search.toLowerCase()) || p.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="page-container">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Proposals</h1>
          <p className="text-sm text-muted-foreground">Manage and track all client proposals.</p>
        </div>
        <Button onClick={() => navigate("/proposals/new")} className="gap-1.5">
          <Plus className="h-4 w-4" />
          New Proposal
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search proposals..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button variant="outline" size="sm" className="gap-1.5 text-muted-foreground">
          <Filter className="h-3.5 w-3.5" />
          Filter
        </Button>
      </div>

      <div className="space-y-2">
        {filtered.map((p) => (
          <Card key={p.id} className="border shadow-none hover:shadow-sm transition-shadow cursor-pointer">
            <CardContent className="flex items-center justify-between p-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{p.title}</p>
                <p className="text-xs text-muted-foreground">
                  {p.client} · {p.date}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-xs">
                  {p.tier}
                </Badge>
                <span className="text-sm font-medium text-foreground w-20 text-right">{p.value}</span>
                <Badge variant={statusVariant(p.status)} className="text-xs w-20 justify-center">
                  {p.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
