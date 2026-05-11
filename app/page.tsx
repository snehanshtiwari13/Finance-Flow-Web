"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsCards } from "@/components/stats-cards"
import { TransactionForm } from "@/components/transaction-form"
import { TransactionTable } from "@/components/transaction-table"
import { SpendingChart } from "@/components/spending-chart"
import { IncomeExpenseChart } from "@/components/income-expense-chart"
import { InsightsCard } from "@/components/insights-card"
import { AnimatedBackground } from "@/components/animated-background"
import { QuickAddFab } from "@/components/quick-add-fab"
import { Sparkles } from "lucide-react"

export type Transaction = {
  id: string
  description: string
  amount: number
  category: string
  type: "income" | "expense"
  date: string
}

const STORAGE_KEY = "finance-dashboard-transactions"

export default function FinanceDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  // Load transactions from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setTransactions(parsed)
      } catch (e) {
        console.error("Failed to parse stored transactions:", e)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    }
  }, [transactions, isLoaded])

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substring(7),
      date: new Date().toISOString(),
    }
    setTransactions((prev) => [newTransaction, ...prev])
  }

  const handleQuickAdd = (type: "income" | "expense") => {
    // Scroll to form on mobile
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalBalance = totalIncome - totalExpenses

  // Loading state with skeleton
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/30">
            <Sparkles className="h-8 w-8 text-white animate-pulse" />
          </div>
          <div className="text-muted-foreground animate-pulse">Loading your finances...</div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-background">
      <AnimatedBackground />
      
      {/* Header */}
      <DashboardHeader userName="Snehansh" />

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
        {/* Stats Cards */}
        <section className="mb-8">
          <StatsCards
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
          />
        </section>

        {/* Charts & Insights Row */}
        <section className="mb-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SpendingChart transactions={transactions} />
          </div>
          <div className="lg:col-span-1">
            <IncomeExpenseChart transactions={transactions} />
          </div>
          <div className="lg:col-span-1">
            <InsightsCard 
              transactions={transactions}
              totalIncome={totalIncome}
              totalExpenses={totalExpenses}
            />
          </div>
        </section>

        {/* Form & Table Row */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div ref={formRef} className="lg:col-span-1">
            <TransactionForm onAddTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionTable transactions={transactions} />
          </div>
        </section>
      </main>

      {/* Mobile Quick Add FAB */}
      <QuickAddFab onQuickAdd={handleQuickAdd} />
    </div>
  )
}
