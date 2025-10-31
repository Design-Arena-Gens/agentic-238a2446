"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Send, User } from "lucide-react";

export default function AIChatPage() {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const myExpenses = useQuery(api.expenses.getMyExpenses);
  const balances = useQuery(api.expenses.calculateBalances);
  const myGroups = useQuery(api.groups.getMyGroups);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          context: {
            expenses: myExpenses?.slice(0, 10),
            balances,
            groups: myGroups,
          },
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto glass dark:glass-dark">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-3xl">
              <Bot className="h-8 w-8 text-primary" />
              AI Financial Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] overflow-y-auto mb-4 space-y-4 p-4 bg-muted/20 rounded-lg">
              {messages.length === 0 ? (
                <div className="text-center text-muted-foreground py-20">
                  <Bot className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">
                    Ask me about your expenses, balances, or get financial
                    advice!
                  </p>
                  <div className="mt-6 space-y-2">
                    <p className="text-sm">Try asking:</p>
                    <ul className="text-sm space-y-1">
                      <li>&quot;What&apos;s my spending pattern?&quot;</li>
                      <li>&quot;How much did I spend on food?&quot;</li>
                      <li>&quot;Give me saving tips&quot;</li>
                    </ul>
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 ${
                      msg.role === "assistant" ? "" : "justify-end"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <Bot className="h-8 w-8 text-primary flex-shrink-0" />
                    )}
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        msg.role === "assistant"
                          ? "bg-card"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    {msg.role === "user" && (
                      <User className="h-8 w-8 flex-shrink-0" />
                    )}
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex gap-3">
                  <Bot className="h-8 w-8 text-primary flex-shrink-0" />
                  <div className="bg-card rounded-lg p-4">
                    <p className="text-muted-foreground">Thinking...</p>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about your expenses..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
