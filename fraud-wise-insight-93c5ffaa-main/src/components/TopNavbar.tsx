import { Bell, ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface TopNavbarProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export function TopNavbar({ theme, toggleTheme }: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-xl px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="h-8 w-8" />
        <div className="hidden sm:flex items-center gap-2">
          <h1 className="text-sm font-semibold text-foreground">AI Insurance Fraud Detection</h1>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 bg-primary/10 text-primary border-0">
            Beta
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>
        <Button variant="ghost" className="h-9 gap-2 rounded-lg px-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="bg-primary/15 text-primary text-[10px] font-semibold">RA</AvatarFallback>
          </Avatar>
          <span className="hidden md:inline text-xs font-medium">R. Analyst</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground hidden md:inline" />
        </Button>
      </div>
    </header>
  );
}
