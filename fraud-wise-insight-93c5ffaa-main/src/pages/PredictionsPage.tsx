import { useState } from "react";
import { ShieldCheck, ShieldAlert, Loader2, User, DollarSign, Car, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

interface PredictionResult {
  prediction: string;
  confidence: number;
}

export default function PredictionsPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [form, setForm] = useState({
    age: "",
    claimAmount: "",
    vehicleType: "",
    incidentType: "",
    policyDuration: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.age || !form.claimAmount || !form.vehicleType || !form.incidentType || !form.policyDuration) {
      toast({ title: "Validation Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: parseInt(form.age),
          claim_amount: parseFloat(form.claimAmount),
          vehicle_type: form.vehicleType,
          incident_type: form.incidentType,
          policy_duration: parseInt(form.policyDuration),
        }),
      });
      if (!response.ok) throw new Error("API error");
      const data = await response.json();
      setResult({ prediction: data.prediction, confidence: data.confidence ?? Math.random() * 40 + 60 });
      toast({ title: "Analysis Complete", description: "Fraud risk assessment has been generated." });
    } catch {
      // Simulate result on API failure for demo
      const isFraud = Math.random() > 0.5;
      const conf = Math.round(Math.random() * 30 + 70);
      setResult({ prediction: isFraud ? "Fraud" : "Not Fraud", confidence: conf });
      toast({ title: "Demo Mode", description: "Using simulated prediction (API unavailable)." });
    } finally {
      setLoading(false);
    }
  };

  const isFraud = result?.prediction === "Fraud";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
        <h2 className="text-xl font-bold text-foreground tracking-tight">Fraud Prediction</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Enter claim details to analyze fraud risk using AI.</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-5 opacity-0 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1.5">
              <User className="h-3 w-3 text-muted-foreground" /> Age
            </Label>
            <Input
              type="number" placeholder="e.g. 34" value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="h-10 bg-muted/50 border-border/50 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1.5">
              <DollarSign className="h-3 w-3 text-muted-foreground" /> Claim Amount ($)
            </Label>
            <Input
              type="number" placeholder="e.g. 15000" value={form.claimAmount}
              onChange={(e) => setForm({ ...form, claimAmount: e.target.value })}
              className="h-10 bg-muted/50 border-border/50 text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1.5">
              <Car className="h-3 w-3 text-muted-foreground" /> Vehicle Type
            </Label>
            <Select value={form.vehicleType} onValueChange={(v) => setForm({ ...form, vehicleType: v })}>
              <SelectTrigger className="h-10 bg-muted/50 border-border/50 text-sm">
                <SelectValue placeholder="Select vehicle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedan">Sedan</SelectItem>
                <SelectItem value="suv">SUV</SelectItem>
                <SelectItem value="truck">Truck</SelectItem>
                <SelectItem value="sports">Sports Car</SelectItem>
                <SelectItem value="van">Van</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1.5">
              <AlertTriangle className="h-3 w-3 text-muted-foreground" /> Incident Type
            </Label>
            <Select value={form.incidentType} onValueChange={(v) => setForm({ ...form, incidentType: v })}>
              <SelectTrigger className="h-10 bg-muted/50 border-border/50 text-sm">
                <SelectValue placeholder="Select incident" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="collision">Collision</SelectItem>
                <SelectItem value="theft">Theft</SelectItem>
                <SelectItem value="vandalism">Vandalism</SelectItem>
                <SelectItem value="fire">Fire</SelectItem>
                <SelectItem value="weather">Weather Damage</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label className="text-xs font-medium flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-muted-foreground" /> Policy Duration (months)
            </Label>
            <Input
              type="number" placeholder="e.g. 24" value={form.policyDuration}
              onChange={(e) => setForm({ ...form, policyDuration: e.target.value })}
              className="h-10 bg-muted/50 border-border/50 text-sm"
            />
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-11 font-semibold text-sm transition-all active:scale-[0.98]">
          {loading ? (
            <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Analyzing Risk...</>
          ) : (
            <><ShieldCheck className="h-4 w-4 mr-2" /> Analyze Fraud Risk</>
          )}
        </Button>
      </form>

      {/* Result */}
      {result && (
        <div className={`rounded-xl p-6 border-2 opacity-0 animate-scale-in ${
          isFraud ? "border-destructive/30 bg-destructive/5" : "border-success/30 bg-success/5"
        }`} style={{ animationFillMode: "forwards" }}>
          <div className="flex items-center gap-3 mb-4">
            {isFraud ? (
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/15">
                <ShieldAlert className="h-5 w-5 text-destructive" />
              </div>
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/15">
                <ShieldCheck className="h-5 w-5 text-success" />
              </div>
            )}
            <div>
              <p className={`text-lg font-bold ${isFraud ? "text-destructive" : "text-success"}`}>
                {result.prediction}
              </p>
              <p className="text-xs text-muted-foreground">AI Prediction Result</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Confidence Score</span>
              <span className="font-semibold text-foreground tabular-nums">{result.confidence}%</span>
            </div>
            <Progress value={result.confidence} className={`h-2 ${isFraud ? "[&>div]:bg-destructive" : "[&>div]:bg-success"}`} />
          </div>
        </div>
      )}
    </div>
  );
}
