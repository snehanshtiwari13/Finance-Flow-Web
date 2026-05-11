"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, TrendingUp, TrendingDown, Sparkles } from "lucide-react"
import type { Transaction } from "@/app/page"

interface InsightsCardProps {
  transactions: Transaction[]
  totalIncome: number
  totalExpenses: number
}

export function InsightsCard({ transactions, totalIncome, totalExpenses }: InsightsCardProps) {
  const generateInsights = () => {
    const insights: Array<{ text: string; type: "positive" | "negative" | "neutral"; icon: typeof TrendingUp }> = []

    // Savings insight
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
    if (savingsRate >= 30) {
      insights.push({
        text: `Great job! You're saving ${savingsRate.toFixed(0)}% of your income`,
        type: "positive",
        icon: TrendingUp,
      })
    } else if (savingsRate >= 10) {
      insights.push({
        text: `You're saving ${savingsRate.toFixed(0)}% of your income. Try to reach 20%`,
        type: "neutral",
        icon: Lightbulb,
      })
    } else if (totalIncome > 0) {
      insights.push({
        text: `Your savings rate is ${savingsRate.toFixed(0)}%. Consider cutting some expenses`,
        type: "negative",
        icon: TrendingDown,
      })
    }

    // Category insights
    const expensesByCategory = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount
        return acc
      }, {} as Record<string, number>)

    const topCategory = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1])[0]
    if (topCategory && totalExpenses > 0) {
      const percentage = ((topCategory[1] / totalExpenses) * 100).toFixed(0)
      insights.push({
        text: `${topCategory[0]} is your biggest expense (${percentage}% of spending)`,
        type: parseInt(percentage) > 40 ? "negative" : "neutral",
        icon: parseInt(percentage) > 40 ? TrendingDown : Lightbulb,
      })
    }

    // Transaction frequency
    if (transactions.length === 0) {
      insights.push({
        text: "Start tracking your finances by adding your first transaction",
        type: "neutral",
        icon: Sparkles,
      })
    } else if (transactions.length < 5) {
      insights.push({
        text: "Keep adding transactions for more accurate insights",
        type: "neutral",
        icon: Lightbulb,
      })
    }

    // Balance insight
    if (totalIncome - totalExpenses > 0) {
      insights.push({
        text: `You have a positive cash flow. Keep it up!`,
        type: "positive",
        icon: TrendingUp,
      })
    }

    return insights.slice(0, 3)
  }

  const insights = generateInsights()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <Card className="glass h-full">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-[family-name:var(--font-heading)] flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            Financial Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {insights.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Add some transactions to see personalized insights
            </p>
          ) : (
            insights.map((insight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`flex items-start gap-3 p-3 rounded-xl ${
                  insight.type === "positive"
                    ? "bg-emerald-500/10 border border-emerald-500/20"
                    : insight.type === "negative"
                    ? "bg-red-500/10 border border-red-500/20"
                    : "bg-secondary/50 border border-border/50"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    insight.type === "positive"
                      ? "bg-emerald-500/20"
                      : insight.type === "negative"
                      ? "bg-red-500/20"
                      : "bg-amber-500/20"
                  }`}
                >
                  <insight.icon
                    className={`h-4 w-4 ${
                      insight.type === "positive"
                        ? "text-emerald-500"
                        : insight.type === "negative"
                        ? "text-red-500"
                        : "text-amber-500"
                    }`}
                  />
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {insight.text}
                </p>
              </motion.div>
            ))
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
