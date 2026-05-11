"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import type { Transaction } from "@/app/page"

interface IncomeExpenseChartProps {
  transactions: Transaction[]
}

export function IncomeExpenseChart({ transactions }: IncomeExpenseChartProps) {
  // Group transactions by date (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date.toISOString().split("T")[0]
  })

  const chartData = last7Days.map((dateStr) => {
    const dayTransactions = transactions.filter(
      (t) => t.date.split("T")[0] === dateStr
    )
    
    const income = dayTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0)
    
    const expense = dayTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)

    const date = new Date(dateStr)
    return {
      day: date.toLocaleDateString("en-IN", { weekday: "short" }),
      income,
      expense,
    }
  })

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)}L`
    } else if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}K`
    }
    return amount.toString()
  }

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ dataKey: string; value: number; color: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-lg p-3 shadow-xl">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === "income" ? "Income" : "Expense"}: {new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="glass h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-[family-name:var(--font-heading)]">
            Weekly Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={8}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'currentColor', fontSize: 12 }}
                  className="text-muted-foreground"
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'currentColor', fontSize: 12 }}
                  tickFormatter={formatCurrency}
                  className="text-muted-foreground"
                  width={45}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="income" radius={[4, 4, 0, 0]} maxBarSize={30}>
                  {chartData.map((_, index) => (
                    <Cell 
                      key={`income-${index}`} 
                      fill="hsl(160, 84%, 39%)"
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Bar>
                <Bar dataKey="expense" radius={[4, 4, 0, 0]} maxBarSize={30}>
                  {chartData.map((_, index) => (
                    <Cell 
                      key={`expense-${index}`} 
                      fill="hsl(0, 84%, 60%)"
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <span className="text-xs text-muted-foreground">Expense</span>
            </div>
          </div>
          {transactions.length === 0 && (
            <p className="text-center text-xs text-muted-foreground mt-2">
              Add transactions to see your weekly activity
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
