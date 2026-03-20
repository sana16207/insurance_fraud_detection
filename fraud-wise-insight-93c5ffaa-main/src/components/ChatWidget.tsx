import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const preloaded = [
  "Why was this flagged as fraud?",
  "Explain this prediction",
  "What are common fraud indicators?",
];

const mockResponses: Record<string, string> = {
  "Why was this flagged as fraud?":
    "This claim was flagged because multiple risk indicators exceeded threshold values: the claim amount was significantly above the policy average, the incident occurred shortly after policy activation, and the vehicle type matches patterns commonly associated with staged accidents.",
  "Explain this prediction":
    "The model uses an ensemble of gradient-boosted trees trained on 2.3M historical claims. Key features include claim-to-premium ratio, policy age, prior claim frequency, and incident type. The confidence score reflects the model's certainty based on feature importance weights.",
  "What are common fraud indicators?":
    "Common indicators include: unusually high claim amounts relative to policy value, claims filed within the first 90 days of a policy, inconsistent incident descriptions, multiple claims in a short period, and patterns matching known fraud rings.",
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", content: "Hello! I'm your AI fraud analysis assistant. Ask me anything about fraud predictions and risk assessment." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const response = mockResponses[text] ||
        "Based on my analysis, this appears to be related to pattern recognition in the fraud detection model. The system evaluates multiple risk vectors including behavioral patterns, claim history, and statistical anomalies to determine fraud probability.";
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", content: response }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 ${open ? "rotate-0" : "animate-float"}`}
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-20 right-5 z-50 w-[340px] sm:w-[380px] rounded-2xl border border-border/50 bg-card shadow-2xl opacity-0 animate-scale-in"
          style={{ animationFillMode: "forwards" }}>
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border/50 p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Fraud AI Assistant</p>
              <p className="text-[10px] text-success flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-success inline-block" /> Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-3 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 mt-0.5">
                    <Bot className="h-3 w-3 text-primary" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm"
                }`}>
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary mt-0.5">
                    <User className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex gap-2 items-center">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15">
                  <Bot className="h-3 w-3 text-primary" />
                </div>
                <div className="bg-muted rounded-xl px-3 py-2 flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex gap-1.5 px-3 pb-2 flex-wrap">
            {preloaded.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="text-[10px] px-2 py-1 rounded-full border border-border/50 bg-muted/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-border/50 p-3 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Ask about fraud analysis..."
              className="flex-1 text-xs bg-muted rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
            />
            <Button size="icon" className="h-8 w-8 rounded-lg shrink-0" onClick={() => sendMessage(input)}>
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
