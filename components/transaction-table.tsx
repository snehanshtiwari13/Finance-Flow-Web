"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowUpRight, 
  ArrowDownRight,
  Utensils,
  Home,
  Zap,
  Car,
  Film,
  ShoppingBag,
  Heart,
  MoreHorizontal,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
  Receipt,
  Clock,
} from "lucide-react"
import type { Transaction } from "@/app/page"

interface TransactionTableProps {
  transactions: Transaction[]
}

const categoryIcons: Record<string, typeof Utensils> = {
  Food: Utensils,
  Rent: Home,
  Utilities: Zap,
  Transportation: Car,
  Entertainment: Film,
  Shopping: ShoppingBag,
  Healthcare: Heart,
  "Other Expense": MoreHorizontal,
  Salary: Briefcase,
  Freelance: Laptop,
  Investment: TrendingUp,
  Gift: Gift,
  "Other Income": MoreHorizontal,
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: string) => {
    const d = new Date(date)
    const now = new Date()
    const diffTime = now.getTime() - d.getTime()
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`

    return new Intl.DateTimeFormat("en-IN", {
      month: "short",
      day: "numeric",
      year: d.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    }).format(d)
  }

  const formatTime = (date: string) => {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(date))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="glass overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-[family-name:var(--font-heading)] flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400">
                <Receipt className="h-4 w-4 text-white" />
              </div>
              Recent Transactions
            </CardTitle>
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              {transactions.length} total
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="popLayout">
            {transactions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/50 mb-4">
                  <Receipt className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">No transactions yet</h3>
                <p className="text-sm text-muted-foreground max-w-[200px]">
                  Start tracking your finances by adding your first transaction
                </p>
              </motion.div>
            ) : (
              <div className="space-y-2">
                {transactions.slice(0, 10).map((transaction, index) => {
                  const CategoryIcon = categoryIcons[transaction.category] || MoreHorizontal
                  
                  return (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      layout
                      className="group"
                    >
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300 border border-transparent hover:border-border/50">
                        {/* Icon */}
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                            transaction.type === "income"
                              ? "bg-gradient-to-br from-emerald-500/20 to-teal-500/20"
                              : "bg-gradient-to-br from-red-500/20 to-rose-500/20"
                          }`}
                        >
                          <CategoryIcon
                            className={`h-5 w-5 ${
                              transaction.type === "income"
                                ? "text-emerald-500"
                                : "text-red-500"
                            }`}
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-foreground truncate">
                              {transaction.description}
                            </h4>
                            {transaction.type === "income" ? (
                              <ArrowUpRight className="h-4 w-4 text-emerald-500 shrink-0" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-red-500 shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <Badge
                              variant="secondary"
                              className={`rounded-full text-xs px-2 py-0.5 ${
                                transaction.type === "income"
                                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20"
                                  : "bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20"
                              }`}
                            >
                              {transaction.category}
                            </Badge>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {formatDate(transaction.date)} at {formatTime(transaction.date)}
                            </span>
                          </div>
                        </div>

                        {/* Amount */}
                        <div className="text-right shrink-0">
                          <p
                            className={`text-lg font-bold font-[family-name:var(--font-heading)] ${
                              transaction.type === "income"
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-red-600 dark:text-red-400"
                            }`}
                          >
                            {transaction.type === "income" ? "+" : "-"}
                            {formatCurrency(transaction.amount)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}

                {transactions.length > 10 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center pt-4"
                  >
                    <p className="text-sm text-muted-foreground">
                      Showing 10 of {transactions.length} transactions
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  )
}
