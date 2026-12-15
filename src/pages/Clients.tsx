import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

const clients = [
  { id: 1, name: "Acme Corp", industry: "Technology", revenue: "$2.4M", status: "Active", proposals: 3, initials: "AC" },
  { id: 2, name: "TechFlow Inc", industry: "SaaS", revenue: "$890K", status: "Active", proposals: 1, initials: "TF" },
  { id: 3, name: "GreenLeaf Co", industry: "Agriculture", revenue: "$5.1M", status: "Active", proposals: 2, initials: "GL" },
  { id: 4, name: "BlueWave Ltd", industry: "Finance", revenue: "$12M", status: "Inactive", proposals: 4, initials: "BW" },
  { id: 5, name: "Summit Partners", industry: "Consulting", revenue: "$3.8M", status: "Active", proposals: 2, initials: "SP" },
  { id: 6, name: "Nexus Group", industry: "Retail", revenue: "$1.2M", status: "Active", proposals: 1, initials: "NG" },
];

export default function Clients() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filtered = clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-container">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Clients</h1>
          <p className="text-sm text-muted-foreground">Manage your client portfolio.</p>
        </div>
        <Button className="gap-1.5">
          <Plus className="h-4 w-4" /> Add Client
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search clients..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <Card
            key={c.id}
            className="border shadow-none hover:shadow-sm transition-shadow cursor-pointer"
            onClick={() => navigate(`/clients/${c.id}`)}
          >
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">{c.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.industry}</p>
                  </div>
                </div>
                <Badge variant={c.status === "Active" ? "default" : "secondary"} className="text-xs">
                  {c.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Revenue: <span className="text-foreground font-medium">{c.revenue}</span>
                </span>
                <span>{c.proposals} proposals</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
