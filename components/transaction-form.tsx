"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Plus, 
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
  CalendarDays,
  CreditCard,
} from "lucide-react"
import type { Transaction } from "@/app/page"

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

const categories = {
  income: ["Salary", "Freelance", "Investment", "Gift", "Other Income"],
  expense: ["Food", "Rent", "Utilities", "Transportation", "Entertainment", "Shopping", "Healthcare", "Other Expense"],
}

const paymentMethods = ["Cash", "UPI", "Credit Card", "Debit Card", "Net Banking"]

interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, "id" | "date">) => void
}

export function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [type, setType] = useState<"income" | "expense">("expense")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!description || !amount || !category) return

    setIsSubmitting(true)
    
    // Simulate a brief delay for visual feedback
    await new Promise((resolve) => setTimeout(resolve, 300))

    onAddTransaction({
      description,
      amount: parseFloat(amount),
      category,
      type,
    })

    setDescription("")
    setAmount("")
    setCategory("")
    setPaymentMethod("")
    setIsSubmitting(false)
  }

  const CategoryIcon = category ? categoryIcons[category] || MoreHorizontal : MoreHorizontal

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="glass overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-[family-name:var(--font-heading)] flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400">
              <Plus className="h-4 w-4 text-white" />
            </div>
            Add Transaction
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Transaction Type Toggle */}
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Type</Label>
              <div className="relative flex gap-2 p-1 bg-secondary/50 rounded-xl">
                <motion.div
                  className={`absolute inset-y-1 rounded-lg ${
                    type === "income" 
                      ? "bg-gradient-to-r from-emerald-500 to-teal-400" 
                      : "bg-gradient-to-r from-red-500 to-rose-400"
                  }`}
                  initial={false}
                  animate={{
                    left: type === "income" ? "4px" : "50%",
                    right: type === "income" ? "50%" : "4px",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  className={`flex-1 relative z-10 h-10 rounded-lg transition-colors duration-200 ${
                    type === "income" ? "text-white hover:text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => {
                    setType("income")
                    setCategory("")
                  }}
                >
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  Income
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className={`flex-1 relative z-10 h-10 rounded-lg transition-colors duration-200 ${
                    type === "expense" ? "text-white hover:text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => {
                    setType("expense")
                    setCategory("")
                  }}
                >
                  <ArrowDownRight className="mr-2 h-4 w-4" />
                  Expense
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-xs uppercase tracking-wider text-muted-foreground">
                Description
              </Label>
              <Input
                id="description"
                placeholder="What was this for?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="h-11 bg-secondary/30 border-border/50 rounded-xl focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground/50"
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-xs uppercase tracking-wider text-muted-foreground">
                Amount
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  ₹
                </span>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  min="0"
                  step="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-11 pl-8 bg-secondary/30 border-border/50 rounded-xl focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300 text-lg font-semibold placeholder:text-muted-foreground/50"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-11 bg-secondary/30 border-border/50 rounded-xl focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300">
                  <SelectValue placeholder="Select category">
                    {category && (
                      <div className="flex items-center gap-2">
                        <CategoryIcon className="h-4 w-4" />
                        {category}
                      </div>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="glass-strong rounded-xl">
                  {categories[type].map((cat) => {
                    const Icon = categoryIcons[cat] || MoreHorizontal
                    return (
                      <SelectItem 
                        key={cat} 
                        value={cat}
                        className="rounded-lg focus:bg-primary/10"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {cat}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Payment Method</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className="h-11 bg-secondary/30 border-border/50 rounded-xl focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-300">
                  <SelectValue placeholder="Optional">
                    {paymentMethod && (
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        {paymentMethod}
                      </div>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="glass-strong rounded-xl">
                  {paymentMethods.map((method) => (
                    <SelectItem 
                      key={method} 
                      value={method}
                      className="rounded-lg focus:bg-primary/10"
                    >
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        {method}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date indicator */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>Transaction will be recorded for today</span>
            </div>

            {/* Submit Button */}
            <AnimatePresence mode="wait">
              <motion.div
                key={isSubmitting ? "submitting" : "idle"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                <Button
                  type="submit"
                  className={`w-full h-12 rounded-xl font-semibold text-base transition-all duration-300 ${
                    type === "income"
                      ? "bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-600 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40"
                      : "bg-gradient-to-r from-red-500 to-rose-400 hover:from-red-600 hover:to-rose-500 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40"
                  }`}
                  disabled={!description || !amount || !category || isSubmitting}
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      <Plus className="mr-2 h-5 w-5" />
                      Add {type === "income" ? "Income" : "Expense"}
                    </>
                  )}
                </Button>
              </motion.div>
            </AnimatePresence>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
