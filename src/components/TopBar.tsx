import { Search, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

export function TopBar() {
  const navigate = useNavigate();

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground" />
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search clients, proposals..." className="w-64 pl-9 h-9 bg-muted border-0 text-sm" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button onClick={() => navigate("/proposals/new")} size="sm" className="gap-1.5 text-sm font-medium">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New Proposal</span>
        </Button>
        <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">JD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
