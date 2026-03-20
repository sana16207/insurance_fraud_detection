import { ShieldCheck, ShieldAlert, TrendingUp, FileSearch, Activity, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const areaData = [
  { name: "Mon", claims: 42, fraudulent: 7 },
  { name: "Tue", claims: 38, fraudulent: 5 },
  { name: "Wed", claims: 55, fraudulent: 12 },
  { name: "Thu", claims: 47, fraudulent: 8 },
  { name: "Fri", claims: 61, fraudulent: 15 },
  { name: "Sat", claims: 34, fraudulent: 4 },
  { name: "Sun", claims: 29, fraudulent: 3 },
];

const pieData = [
  { name: "Legitimate", value: 847, color: "hsl(var(--success))" },
  { name: "Fraudulent", value: 153, color: "hsl(var(--destructive))" },
];

const recentClaims = [
  { id: "CLM-4821", type: "Collision", amount: "$12,450", risk: "High", status: "Flagged" },
  { id: "CLM-4820", type: "Theft", amount: "$8,200", risk: "Low", status: "Cleared" },
  { id: "CLM-4819", type: "Liability", amount: "$34,100", risk: "Critical", status: "Flagged" },
  { id: "CLM-4818", type: "Collision", amount: "$5,600", risk: "Medium", status: "Review" },
  { id: "CLM-4817", type: "Weather", amount: "$2,100", risk: "Low", status: "Cleared" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Greeting */}
      <div className="opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Welcome back, Analyst</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Here's your fraud detection overview for today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Claims" value="1,247" change="+12.3%" changeType="positive" icon={FileSearch} delay={100} />
        <StatCard title="Fraud Detected" value="153" change="+8.1%" changeType="negative" icon={ShieldAlert} delay={200} />
        <StatCard title="Accuracy Rate" value="96.8%" change="+0.4%" changeType="positive" icon={ShieldCheck} delay={300} />
        <StatCard title="Saved Amount" value="$2.4M" change="+15.7%" changeType="positive" icon={TrendingUp} delay={400} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Area Chart */}
        <div className="lg:col-span-2 glass-card rounded-xl p-5 opacity-0 animate-fade-in" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Claims Activity</h3>
              <p className="text-xs text-muted-foreground">Last 7 days</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-success">
              <Activity className="h-3 w-3" /> Live
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="claimsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--info))" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(var(--info))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fraudFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="claims" stroke="hsl(var(--info))" fill="url(#claimsFill)" strokeWidth={2} />
              <Area type="monotone" dataKey="fraudulent" stroke="hsl(var(--destructive))" fill="url(#fraudFill)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="glass-card rounded-xl p-5 opacity-0 animate-fade-in" style={{ animationDelay: "600ms", animationFillMode: "forwards" }}>
          <h3 className="text-sm font-semibold text-foreground mb-1">Fraud Distribution</h3>
          <p className="text-xs text-muted-foreground mb-4">This month</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value" strokeWidth={0}>
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-muted-foreground">{d.name}</span>
                <span className="font-medium text-foreground">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Claims */}
      <div className="glass-card rounded-xl overflow-hidden opacity-0 animate-fade-in" style={{ animationDelay: "700ms", animationFillMode: "forwards" }}>
        <div className="flex items-center justify-between p-5 pb-0">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Recent Claims</h3>
            <p className="text-xs text-muted-foreground">Latest fraud analysis results</p>
          </div>
          <button className="flex items-center gap-1 text-xs text-primary hover:underline">
            View All <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full mt-4">
            <thead>
              <tr className="border-t border-border/50">
                <th className="px-5 py-2.5 text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Claim ID</th>
                <th className="px-5 py-2.5 text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Type</th>
                <th className="px-5 py-2.5 text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Amount</th>
                <th className="px-5 py-2.5 text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Risk</th>
                <th className="px-5 py-2.5 text-left text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentClaims.map((claim) => (
                <tr key={claim.id} className="border-t border-border/30 hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 text-xs font-mono font-medium text-foreground">{claim.id}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{claim.type}</td>
                  <td className="px-5 py-3 text-xs font-medium text-foreground tabular-nums">{claim.amount}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      claim.risk === "Critical" ? "bg-destructive/15 text-destructive" :
                      claim.risk === "High" ? "bg-warning/15 text-warning" :
                      claim.risk === "Medium" ? "bg-info/15 text-info" :
                      "bg-success/15 text-success"
                    }`}>
                      {claim.risk}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] font-medium ${
                      claim.status === "Flagged" ? "text-destructive" :
                      claim.status === "Cleared" ? "text-success" :
                      "text-warning"
                    }`}>
                      {claim.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
