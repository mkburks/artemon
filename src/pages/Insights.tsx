import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, AlertTriangle, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const predictionData = [
  { month: "Oct", projected: 48, actual: 45 },
  { month: "Nov", projected: 52, actual: 49 },
  { month: "Dec", projected: 55, actual: 58 },
  { month: "Jan", projected: 58, actual: 61 },
  { month: "Feb", projected: 62, actual: 64 },
  { month: "Mar", projected: 65, actual: 68 },
];

const suggestions = [
  {
    icon: AlertTriangle,
    type: "Pricing",
    message: "You underpriced similar projects by 18% — consider adjusting Growth tier rates for tech clients.",
    impact: "High",
  },
  {
    icon: Target,
    type: "Timeline",
    message: "Your initial assessments consistently take 3 days longer than estimated. Consider padding by 1 week.",
    impact: "Medium",
  },
  {
    icon: TrendingUp,
    type: "ROI",
    message: "Cash flow optimization engagements deliver 3.1x ROI vs 2.4x projected — highlight this in proposals.",
    impact: "High",
  },
];

const benchmarks = [
  { client: "Acme Corp", projected: "2.4x", actual: "2.8x", delta: "+16.7%", positive: true },
  { client: "TechFlow Inc", projected: "1.8x", actual: "1.6x", delta: "-11.1%", positive: false },
  { client: "GreenLeaf Co", projected: "3.0x", actual: "3.4x", delta: "+13.3%", positive: true },
  { client: "Summit Partners", projected: "2.2x", actual: "2.5x", delta: "+13.6%", positive: true },
];

export default function Insights() {
  return (
    <div className="page-container">
      <div className="flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Insight Loop</h1>
          <p className="text-sm text-muted-foreground">Track predictions vs reality and improve your advisory accuracy.</p>
        </div>
      </div>

      <Card className="border shadow-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Prediction vs Reality</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: "hsl(215, 14%, 46%)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}k`}
                />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(214, 20%, 90%)", fontSize: "13px" }} />
                <Legend />
                <Line type="monotone" dataKey="projected" stroke="hsl(214, 20%, 75%)" strokeWidth={2} strokeDasharray="6 3" dot={false} name="Projected" />
                <Line type="monotone" dataKey="actual" stroke="hsl(217, 91%, 50%)" strokeWidth={2} dot={false} name="Actual" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">ROI Benchmarks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {benchmarks.map((b) => (
                <div key={b.client} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">{b.client}</p>
                    <p className="text-xs text-muted-foreground">
                      Projected {b.projected} → Actual {b.actual}
                    </p>
                  </div>
                  <Badge variant={b.positive ? "default" : "secondary"} className="text-xs">
                    {b.delta}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">AI Suggestions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestions.map((s, i) => (
              <div key={i} className="flex gap-3">
                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <s.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-foreground">{s.type}</span>
                    <Badge variant={s.impact === "High" ? "default" : "outline"} className="text-xs">
                      {s.impact}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.message}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
