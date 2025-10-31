"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import { useEffect } from "react";
import { useMutation } from "convex/react";

export default function DashboardPage() {
  const { user } = useUser();
  const currentUser = useQuery(api.users.getCurrentUser);
  const myGroups = useQuery(api.groups.getMyGroups);
  const myExpenses = useQuery(api.expenses.getMyExpenses);
  const balances = useQuery(api.expenses.calculateBalances);
  const syncUser = useMutation(api.users.syncUser);

  useEffect(() => {
    if (user && !currentUser) {
      syncUser({
        clerkId: user.id,
        email: user.primaryEmailAddress?.emailAddress || "",
        name: user.fullName || undefined,
        imageUrl: user.imageUrl,
      });
    }
  }, [user, currentUser, syncUser]);

  const totalBalance =
    currentUser && balances
      ? balances[currentUser._id as string] || 0
      : 0;

  const monthlySpending =
    myExpenses?.reduce((sum: number, exp: any) => {
      const expDate = new Date(exp.date);
      const now = new Date();
      if (
        expDate.getMonth() === now.getMonth() &&
        expDate.getFullYear() === now.getFullYear()
      ) {
        return sum + exp.amount;
      }
      return sum;
    }, 0) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back, {user?.firstName || "User"}
            </p>
          </div>
          <Link href="/dashboard/expense/new">
            <Button size="lg">
              <Plus className="mr-2 h-5 w-5" />
              Add Expense
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="glass dark:glass-dark">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Your Balance
              </CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  totalBalance >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(totalBalance)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {totalBalance >= 0 ? "You are owed" : "You owe"}
              </p>
            </CardContent>
          </Card>

          <Card className="glass dark:glass-dark">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monthly Spending
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(monthlySpending)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                This month
              </p>
            </CardContent>
          </Card>

          <Card className="glass dark:glass-dark">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Groups
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {myGroups?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Groups you're in
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="glass dark:glass-dark">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Recent Expenses</span>
                <Link href="/dashboard/expenses">
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {myExpenses && myExpenses.length > 0 ? (
                <div className="space-y-4">
                  {myExpenses.slice(0, 5).map((expense: any) => (
                    <div
                      key={expense._id}
                      className="flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium">{expense.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(expense.date).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="font-bold">
                        {formatCurrency(expense.amount)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No expenses yet. Add your first expense!
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="glass dark:glass-dark">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Your Groups</span>
                <Link href="/dashboard/groups/new">
                  <Button variant="ghost" size="sm">
                    <Plus className="mr-1 h-4 w-4" />
                    New
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {myGroups && myGroups.length > 0 ? (
                <div className="space-y-4">
                  {myGroups.map((group: any) => (
                    <Link
                      key={group._id}
                      href={`/dashboard/groups/${group._id}`}
                    >
                      <div className="flex justify-between items-center hover:bg-accent p-2 rounded-lg transition-colors cursor-pointer">
                        <div>
                          <p className="font-medium">{group.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {group.memberIds.length} members
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No groups yet. Create your first group!
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
