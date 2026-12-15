import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

const steps = ["Client Intake", "AI Analysis", "Proposal Preview"];

const challenges = [
  "Cash flow management",
  "Tax optimization",
  "Revenue growth",
  "Cost reduction",
  "Compliance & regulation",
  "Financial reporting",
];

const tiers = [
  { tier: "Basic", price: "$4,500/mo", desc: "Monthly reporting & analysis" },
  { tier: "Growth", price: "$7,800/mo", desc: "Full advisory + optimization", featured: true },
  { tier: "Premium", price: "$12,500/mo", desc: "Dedicated advisor + strategy" },
];

export default function ProposalBuilder() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    businessName: "",
    industry: "",
    revenueRange: "",
    challenges: [] as string[],
    notes: "",
  });
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const navigate = useNavigate();

  const toggleChallenge = (c: string) => {
    setForm((f) => ({
      ...f,
      challenges: f.challenges.includes(c) ? f.challenges.filter((x) => x !== c) : [...f.challenges, c],
    }));
  };

  // Prototype: simulates the analysis call. Replace with a request to your AI endpoint.
  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <div className="page-container max-w-3xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/proposals")} className="text-muted-foreground" aria-label="Back to proposals">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">New Proposal</h1>
          <p className="text-sm text-muted-foreground">Create a client proposal in 3 steps.</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span className={`text-sm font-medium hidden sm:block ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <div className="w-8 h-px bg-border" />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <Card className="border shadow-none animate-fade-in">
          <CardHeader>
            <CardTitle className="text-base">Client Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Business Name</Label>
                <Input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} placeholder="e.g. Acme Corp" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Industry</Label>
                <Select value={form.industry} onValueChange={(v) => setForm({ ...form, industry: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="services">Professional Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Revenue Range</Label>
              <Select value={form.revenueRange} onValueChange={(v) => setForm({ ...form, revenueRange: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<500k">Under $500K</SelectItem>
                  <SelectItem value="500k-1m">$500K – $1M</SelectItem>
                  <SelectItem value="1m-5m">$1M – $5M</SelectItem>
                  <SelectItem value="5m-20m">$5M – $20M</SelectItem>
                  <SelectItem value="20m+">$20M+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Key Challenges</Label>
              <div className="flex flex-wrap gap-2">
                {challenges.map((c) => (
                  <Badge
                    key={c}
                    variant={form.challenges.includes(c) ? "default" : "outline"}
                    className="cursor-pointer transition-colors"
                    onClick={() => toggleChallenge(c)}
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Additional Notes</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any additional context..." rows={3} />
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setStep(1)} className="gap-1.5">
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card className="border shadow-none animate-fade-in">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {!analyzed ? (
              <div className="text-center py-8 space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
                  <Sparkles className={`h-7 w-7 text-primary ${analyzing ? "animate-pulse" : ""}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{analyzing ? "Analyzing client data..." : "Ready to analyze"}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {analyzing ? "Identifying inefficiencies and growth opportunities" : "Our AI will review the client profile and generate insights"}
                  </p>
                </div>
                {!analyzing && (
                  <Button onClick={handleAnalyze} className="gap-1.5">
                    <Sparkles className="h-4 w-4" />
                    Run Analysis
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg bg-muted p-4 space-y-3">
                  <p className="text-sm font-medium text-foreground">Key Findings</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" /> Cash flow cycle is 15 days longer than industry average — opportunity to free up $180K annually
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" /> Tax structure can be optimized through R&D credit eligibility — estimated $45K savings
                    </li>
                    <li className="flex gap-2">
                      <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" /> Revenue forecasting model shows 22% growth potential with strategic cost reallocation
                    </li>
                  </ul>
                </div>
                <div className="rounded-lg bg-muted p-4 space-y-2">
                  <p className="text-sm font-medium text-foreground">Recommended Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Cash Flow Optimization</Badge>
                    <Badge>Tax Planning</Badge>
                    <Badge>Growth Strategy</Badge>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(0)} className="gap-1.5">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={() => setStep(2)} className="gap-1.5">
                    Generate Proposal <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          <Card className="border shadow-none">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Proposal</p>
                <h2 className="text-xl font-semibold text-foreground">Financial Advisory — {form.businessName || "Acme Corp"}</h2>
                <p className="text-sm text-muted-foreground">Prepared by Artemon · March 2026</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-foreground">Scope of Work</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Comprehensive financial analysis and strategic advisory engagement covering cash flow optimization, tax planning review, and growth
                  strategy development. Includes monthly reporting with AI-powered insights.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-foreground">Deliverables</h3>
                <ul className="text-sm text-muted-foreground space-y-1.5">
                  <li>• Financial health assessment report</li>
                  <li>• Cash flow optimization roadmap</li>
                  <li>• Tax strategy recommendations</li>
                  <li>• Monthly AI-generated performance reports</li>
                  <li>• Quarterly strategic review sessions</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-foreground">Timeline</h3>
                <p className="text-sm text-muted-foreground">Initial assessment: 2 weeks · Ongoing engagement: 6 months</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground">Pricing</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {tiers.map((t) => (
                    <div
                      key={t.tier}
                      className={`rounded-lg border p-4 text-center ${t.featured ? "border-primary bg-primary/5 ring-1 ring-primary" : ""}`}
                    >
                      <p className="text-xs font-medium text-muted-foreground">{t.tier}</p>
                      <p className="text-lg font-semibold text-foreground mt-1">{t.price}</p>
                      <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-muted p-4">
                <h3 className="text-sm font-semibold text-foreground mb-1">Projected ROI</h3>
                <p className="text-sm text-muted-foreground">
                  Based on AI analysis, this engagement is projected to deliver <span className="text-success font-medium">2.8x ROI</span> within the
                  first 6 months through cash flow improvements and tax savings totaling approximately{" "}
                  <span className="font-medium text-foreground">$225,000</span>.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setStep(1)} className="gap-1.5">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-1.5">
                <Download className="h-4 w-4" /> Export PDF
              </Button>
              <Button className="gap-1.5">
                Send to Client <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
