import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="page-container max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account and preferences.</p>
      </div>

      <Card className="border shadow-none">
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">First Name</Label>
              <Input defaultValue="John" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Last Name</Label>
              <Input defaultValue="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm">Email</Label>
            <Input defaultValue="john@example.com" />
          </div>
          <div className="space-y-2">
            <Label className="text-sm">Company</Label>
            <Input defaultValue="Doe Financial Advisory" />
          </div>
          <Button size="sm">Save Changes</Button>
        </CardContent>
      </Card>

      <Card className="border shadow-none">
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            ["Email notifications", "Receive updates about proposals and reports"],
            ["Weekly digest", "Get a summary of client activity every Monday"],
            ["AI insights", "Get notified when new insights are available"],
          ].map(([title, desc]) => (
            <div key={title} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{title}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
