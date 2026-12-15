import { ArrowLeft, Download, Share2, Sparkles, TrendingUp, TrendingDown, DollarSign, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "@/components/KpiCard";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const monthlyData = [
  { month: "Sep", revenue: 195000, expenses: 142000 },
  { month: "Oct", revenue: 210000, expenses: 148000 },
  { month: "Nov", revenue: 198000, expenses: 139000 },
  { month: "Dec", revenue: 225000, expenses: 155000 },
  { month: "Jan", revenue: 238000, expenses: 150000 },
  { month: "Feb", revenue: 245000, expenses: 152000 },
  { month: "Mar", revenue: 262000, expenses: 158000 },
];

const aiSummaries = [
  {
    title: "What changed",
    text: "Revenue increased 7% month-over-month driven by new enterprise contracts. Expenses remained stable with only a 4% increase.",
  },
  {
    title: "Why it changed",
    text: "Two new enterprise deals closed in March worth $42K combined. Marketing spend reduced by 12% due to improved organic lead generation.",
  },
  {
    title: "What to do next",
    text: "Recommend reinvesting 15% of marketing savings into sales enablement. Consider hiring a second account manager to support growing client base.",
  },
];

export default function ClientDashboard() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate("/clients")} className="text-muted-foreground" aria-label="Back to clients">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Acme Corp</h1>
            <p className="text-sm text-muted-foreground">Technology · Last updated 2 hours ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Share2 className="h-3.5 w-3.5" /> Share
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Revenue" value="$262,000" change="+7% MoM" changeType="positive" icon={DollarSign} />
        <KpiCard title="Profit Margin" value="39.7%" change="+1.2% MoM" changeType="positive" icon={TrendingUp} />
        <KpiCard title="Expenses" value="$158,000" change="+4% MoM" changeType="negative" icon={TrendingDown} />
        <KpiCard title="Cash Flow" value="$104,000" change="+12% MoM" changeType="positive" icon={PieChart} />
      </div>

      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Revenue vs Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value.toLocaleString()}`]}
                  contentStyle={{ borderRadius: "8px", border: "1px solid hsl(214, 20%, 90%)", fontSize: "13px" }}
                />
                <Bar dataKey="revenue" fill="hsl(217, 91%, 50%)" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="expenses" fill="hsl(214, 20%, 85%)" radius={[4, 4, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-base font-medium text-foreground">AI Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiSummaries.map((s) => (
            <Card key={s.title} className="border shadow-none">
              <CardContent className="p-4 space-y-2">
                <p className="text-sm font-medium text-foreground">{s.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
