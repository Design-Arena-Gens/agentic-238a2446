"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Upload, Camera } from "lucide-react";

export default function NewExpensePage() {
  const router = useRouter();
  const { toast } = useToast();
  const createExpense = useMutation(api.expenses.createExpense);
  const myGroups = useQuery(api.groups.getMyGroups);
  const currentUser = useQuery(api.users.getCurrentUser);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [groupId, setGroupId] = useState<string>("");
  const [splitType, setSplitType] = useState<"equal" | "percentage" | "exact">(
    "equal"
  );
  const [category, setCategory] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleReceiptUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("/api/ai/analyze-receipt", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.description) setDescription(data.description);
      if (data.amount) setAmount(data.amount.toString());
      if (data.category) setCategory(data.category);

      toast({
        title: "Receipt analyzed!",
        description: "Expense details extracted successfully.",
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Could not analyze receipt. Please enter details manually.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) return;

    try {
      const amountNum = parseFloat(amount);

      // For demo, split equally among group members or just user
      const splits = groupId
        ? [{ userId: currentUser._id, amount: amountNum }]
        : [{ userId: currentUser._id, amount: amountNum }];

      await createExpense({
        description,
        amount: amountNum,
        groupId: groupId || undefined,
        splitType,
        splits,
        category: category || undefined,
        aiExtracted: isAnalyzing,
      });

      toast({
        title: "Expense added!",
        description: "Your expense has been recorded.",
      });

      router.push("/dashboard");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add expense.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto glass dark:glass-dark">
          <CardHeader>
            <CardTitle className="text-3xl">Add New Expense</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex gap-4 mb-6">
                <div className="flex-1">
                  <Label
                    htmlFor="receipt-upload"
                    className="cursor-pointer flex items-center justify-center gap-2 h-24 border-2 border-dashed rounded-lg hover:bg-accent transition-colors"
                  >
                    {isAnalyzing ? (
                      <span>Analyzing...</span>
                    ) : (
                      <>
                        <Upload className="h-6 w-6" />
                        <span>Upload Receipt</span>
                      </>
                    )}
                  </Label>
                  <Input
                    id="receipt-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleReceiptUpload}
                    disabled={isAnalyzing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., Dinner at restaurant"
                  required
                />
              </div>

              <div>
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Food">Food</SelectItem>
                    <SelectItem value="Transport">Transport</SelectItem>
                    <SelectItem value="Entertainment">Entertainment</SelectItem>
                    <SelectItem value="Shopping">Shopping</SelectItem>
                    <SelectItem value="Bills">Bills</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="group">Group (Optional)</Label>
                <Select value={groupId} onValueChange={setGroupId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Personal expense" />
                  </SelectTrigger>
                  <SelectContent>
                    {myGroups?.map((group: any) => (
                      <SelectItem key={group._id} value={group._id}>
                        {group.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="splitType">Split Type</Label>
                <Select
                  value={splitType}
                  onValueChange={(value: any) => setSplitType(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="equal">Split Equally</SelectItem>
                    <SelectItem value="percentage">By Percentage</SelectItem>
                    <SelectItem value="exact">Exact Amounts</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Add Expense
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
