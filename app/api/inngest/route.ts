import { serve } from "inngest/next";
import { inngest } from "@/lib/inngest/client";
import { checkBudgetAlerts } from "@/lib/inngest/functions/budget-alerts";
import { sendPaymentReminders } from "@/lib/inngest/functions/payment-reminders";
import { generateMonthlyReports } from "@/lib/inngest/functions/monthly-reports";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [checkBudgetAlerts, sendPaymentReminders, generateMonthlyReports],
});
