import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

const monthlyData = [
  { month: "Jan", fraudulent: 45, legitimate: 320 },
  { month: "Feb", fraudulent: 52, legitimate: 298 },
  { month: "Mar", fraudulent: 38, legitimate: 345 },
  { month: "Apr", fraudulent: 67, legitimate: 310 },
  { month: "May", fraudulent: 55, legitimate: 378 },
  { month: "Jun", fraudulent: 73, legitimate: 356 },
];

const riskTrend = [
  { day: "Week 1", score: 42 },
  { day: "Week 2", score: 55 },
  { day: "Week 3", score: 38 },
  { day: "Week 4", score: 61 },
  { day: "Week 5", score: 48 },
  { day: "Week 6", score: 72 },
  { day: "Week 7", score: 58 },
  { day: "Week 8", score: 45 },
];

const radarData = [
  { metric: "Accuracy", value: 96 },
  { metric: "Precision", value: 92 },
  { metric: "Recall", value: 89 },
  { metric: "F1 Score", value: 90 },
  { metric: "Speed", value: 95 },
  { metric: "Coverage", value: 87 },
];

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Analytics</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Detailed fraud detection metrics and trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar Chart */}
        <div className="glass-card rounded-xl p-5 opacity-0 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
          <h3 className="text-sm font-semibold text-foreground mb-1">Fraud vs Legitimate Claims</h3>
          <p className="text-xs text-muted-foreground mb-4">Monthly comparison</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="legitimate" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="fraudulent" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="glass-card rounded-xl p-5 opacity-0 animate-fade-in" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
          <h3 className="text-sm font-semibold text-foreground mb-1">Risk Score Trends</h3>
          <p className="text-xs text-muted-foreground mb-4">8-week rolling average</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="score" stroke="hsl(var(--warning))" strokeWidth={2.5} dot={{ fill: "hsl(var(--warning))", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="glass-card rounded-xl p-5 lg:col-span-2 opacity-0 animate-fade-in" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
          <h3 className="text-sm font-semibold text-foreground mb-1">Model Performance</h3>
          <p className="text-xs text-muted-foreground mb-4">Key metrics overview</p>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={280} className="max-w-md">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
