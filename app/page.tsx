import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, PieChart, Bot } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-20">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">Splitwise AI</span>
          </div>
          <SignedOut>
            <SignInButton mode="modal">
              <Button size="lg">Get Started</Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <Button size="lg">
                Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </SignedIn>
        </nav>

        <div className="text-center max-w-4xl mx-auto mb-20">
          <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Split Expenses Smartly with AI
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Powered by Gemini AI, real-time collaboration with Convex, and
            intelligent insights to manage your shared expenses effortlessly.
          </p>
          <SignedOut>
            <SignInButton mode="modal">
              <Button size="lg" className="text-lg px-8 py-6">
                Start Splitting Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <Button size="lg" className="text-lg px-8 py-6">
                Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </SignedIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          <FeatureCard
            icon={<Users className="h-12 w-12 text-primary" />}
            title="Smart Groups"
            description="Create groups for trips, roommates, or events. Track shared expenses in real-time."
          />
          <FeatureCard
            icon={<PieChart className="h-12 w-12 text-primary" />}
            title="Flexible Splitting"
            description="Split equally, by percentage, or exact amounts. AI optimizes debt settlements."
          />
          <FeatureCard
            icon={<Bot className="h-12 w-12 text-primary" />}
            title="AI-Powered Insights"
            description="Get spending analysis, budget alerts, and personalized financial advice from Gemini AI."
          />
        </div>

        <div className="text-center max-w-3xl mx-auto glass dark:glass-dark rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            AI Features That Make a Difference
          </h2>
          <ul className="text-left space-y-3 text-lg">
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Receipt Scanner with OCR and Gemini Vision</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Conversational AI Chatbot for Queries</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Auto-Generated Monthly and Trip Reports</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Smart Budget Alerts and Reminders</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Voice Interaction for Hands-Free Entry</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <span>Multi-Language Support via AI</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass dark:glass-dark p-8 rounded-xl hover:scale-105 transition-transform">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
