"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Wallet, PiggyBank, Target } from "lucide-react"

interface StatsCardsProps {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
}

// Animated counter component
function AnimatedNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {prefix}{formatCurrency(value)}
    </motion.span>
  )
}

export function StatsCards({ totalBalance, totalIncome, totalExpenses }: StatsCardsProps) {
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0
  const budgetLeft = Math.max(0, totalIncome - totalExpenses)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const stats = [
    {
      title: "Total Balance",
      value: totalBalance,
      icon: Wallet,
      color: totalBalance >= 0 ? "emerald" : "red",
      gradient: totalBalance >= 0 
        ? "from-emerald-500/20 to-teal-500/20" 
        : "from-red-500/20 to-rose-500/20",
      iconBg: totalBalance >= 0 
        ? "bg-gradient-to-br from-emerald-500 to-teal-400" 
        : "bg-gradient-to-br from-red-500 to-rose-400",
      glow: totalBalance >= 0 ? "glow-emerald" : "glow-red",
    },
    {
      title: "Monthly Income",
      value: totalIncome,
      icon: TrendingUp,
      color: "emerald",
      gradient: "from-emerald-500/20 to-green-500/20",
      iconBg: "bg-gradient-to-br from-emerald-500 to-green-400",
      glow: "glow-emerald",
    },
    {
      title: "Monthly Expenses",
      value: totalExpenses,
      icon: TrendingDown,
      color: "red",
      gradient: "from-red-500/20 to-rose-500/20",
      iconBg: "bg-gradient-to-br from-red-500 to-rose-400",
      glow: "glow-red",
    },
    {
      title: "Savings Rate",
      value: savingsRate,
      icon: PiggyBank,
      color: savingsRate >= 20 ? "emerald" : "amber",
      gradient: savingsRate >= 20 
        ? "from-emerald-500/20 to-teal-500/20"
        : "from-amber-500/20 to-yellow-500/20",
      iconBg: savingsRate >= 20 
        ? "bg-gradient-to-br from-emerald-500 to-teal-400"
        : "bg-gradient-to-br from-amber-500 to-yellow-400",
      isPercentage: true,
    },
    {
      title: "Budget Left",
      value: budgetLeft,
      icon: Target,
      color: "blue",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-400",
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4 grid-cols-2 lg:grid-cols-5"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          variants={cardVariants}
          whileHover={{ scale: 1.02, y: -4 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={index === 0 ? "col-span-2 lg:col-span-1" : ""}
        >
          <Card className={`glass overflow-hidden h-full group hover:border-${stat.color === "emerald" ? "emerald" : stat.color === "red" ? "red" : stat.color === "amber" ? "amber" : "blue"}-500/30 transition-all duration-300`}>
            <CardContent className="pt-6">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {stat.title}
                  </p>
                  <p className={`text-2xl lg:text-xl xl:text-2xl font-bold font-[family-name:var(--font-heading)] ${
                    stat.color === "emerald" ? "text-emerald-600 dark:text-emerald-400" :
                    stat.color === "red" ? "text-red-600 dark:text-red-400" :
                    stat.color === "amber" ? "text-amber-600 dark:text-amber-400" :
                    "text-blue-600 dark:text-blue-400"
                  }`}>
                    {stat.isPercentage ? (
                      <motion.span
                        key={stat.value}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {stat.value.toFixed(1)}%
                      </motion.span>
                    ) : (
                      <AnimatedNumber value={stat.value} />
                    )}
                  </p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg} shadow-lg`}>
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}
