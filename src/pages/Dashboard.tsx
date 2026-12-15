import { DollarSign, Users, FileText, TrendingUp } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000 },
  { month: "Feb", revenue: 48000 },
  { month: "Mar", revenue: 51000 },
  { month: "Apr", revenue: 47000 },
  { month: "May", revenue: 55000 },
  { month: "Jun", revenue: 62000 },
  { month: "Jul", revenue: 59000 },
  { month: "Aug", revenue: 68000 },
];

const recentProposals = [
  { id: 1, client: "Acme Corp", value: "$24,500", status: "Sent", date: "2 hours ago" },
  { id: 2, client: "TechFlow Inc", value: "$18,200", status: "Draft", date: "5 hours ago" },
  { id: 3, client: "GreenLeaf Co", value: "$31,000", status: "Accepted", date: "1 day ago" },
  { id: 4, client: "BlueWave Ltd", value: "$15,800", status: "Sent", date: "2 days ago" },
  { id: 5, client: "Summit Partners", value: "$42,000", status: "Accepted", date: "3 days ago" },
];

const statusVariant = (status: string): "default" | "secondary" | "outline" => {
  switch (status) {
    case "Accepted":
      return "default";
    case "Sent":
      return "secondary";
    default:
      return "outline";
  }
};

export default function Dashboard() {
  return (
    <div className="page-container">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Total Revenue" value="$384,200" change="+12.5% from last month" changeType="positive" icon={DollarSign} />
        <KpiCard title="Active Clients" value="28" change="+3 this month" changeType="positive" icon={Users} />
        <KpiCard title="Open Proposals" value="12" change="4 pending review" changeType="neutral" icon={FileText} />
        <KpiCard title="Avg ROI Delivered" value="2.4x" change="+0.3 vs projection" changeType="positive" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border shadow-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v / 1000}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    contentStyle={{ borderRadius: "8px", border: "1px solid hsl(214, 20%, 90%)", fontSize: "13px" }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(217, 91%, 50%)" strokeWidth={2} fill="url(#revenueGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Recent Proposals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentProposals.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 group cursor-pointer">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">{p.client}</p>
                  <p className="text-xs text-muted-foreground">{p.date}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm font-medium text-foreground">{p.value}</span>
                  <Badge variant={statusVariant(p.status)} className="text-xs">
                    {p.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
