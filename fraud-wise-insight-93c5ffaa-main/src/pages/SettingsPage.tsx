import { Bell, Shield, Database, Key } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Settings</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your application preferences.</p>
      </div>

      {/* Notifications */}
      <div className="glass-card rounded-xl p-6 space-y-4 opacity-0 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
        </div>
        <Separator className="bg-border/50" />
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">Email alerts for high-risk claims</Label>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">Real-time fraud notifications</Label>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">Weekly summary report</Label>
          <Switch />
        </div>
      </div>

      {/* Security */}
      <div className="glass-card rounded-xl p-6 space-y-4 opacity-0 animate-fade-in" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Security</h3>
        </div>
        <Separator className="bg-border/50" />
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">Two-factor authentication</Label>
          <Switch />
        </div>
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">Session timeout (30 min)</Label>
          <Switch defaultChecked />
        </div>
      </div>

      {/* API Configuration */}
      <div className="glass-card rounded-xl p-6 space-y-4 opacity-0 animate-fade-in" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">API Configuration</h3>
        </div>
        <Separator className="bg-border/50" />
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">API Endpoint</Label>
          <Input defaultValue="http://127.0.0.1:8000/predict" className="h-10 bg-muted/50 border-border/50 text-sm font-mono" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">API Key</Label>
          <Input type="password" defaultValue="sk-demo-key-xxxxx" className="h-10 bg-muted/50 border-border/50 text-sm font-mono" />
        </div>
        <div className="flex items-center gap-2">
          <Database className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Model v2.4.1 — Last updated 2 days ago</span>
        </div>
        <Button className="h-10 text-sm font-medium active:scale-[0.98] transition-transform">Save Changes</Button>
      </div>
    </div>
  );
}
