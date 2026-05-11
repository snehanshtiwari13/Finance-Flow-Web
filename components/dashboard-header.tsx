"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Bell, Search, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"

interface DashboardHeaderProps {
  userName?: string
}

export function DashboardHeader({ userName = "User" }: DashboardHeaderProps) {
  const [greeting, setGreeting] = useState("")
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours()
      if (hour < 12) setGreeting("Good Morning")
      else if (hour < 17) setGreeting("Good Afternoon")
      else setGreeting("Good Evening")

      setCurrentTime(
        new Intl.DateTimeFormat("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date())
      )
    }

    updateGreeting()
    const interval = setInterval(updateGreeting, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative z-10 bg-card border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo & Brand */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold font-[family-name:var(--font-heading)] gradient-text">
                FinanceFlow
              </h1>
            </div>
          </motion.div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                className="w-full pl-10 bg-secondary/50 border-border/50 focus:bg-background focus:border-primary/50 transition-all duration-300 rounded-xl"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative h-9 w-9 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-300"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
                3
              </span>
            </Button>

            <Button 
              variant="ghost" 
              size="icon"
              className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-400/20 hover:from-emerald-500/30 hover:to-teal-400/30 transition-all duration-300"
            >
              <User className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </Button>
          </div>
        </div>
      </div>

      {/* Greeting Section */}
      <div className="bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-heading)] text-foreground">
              {greeting}, <span className="gradient-text">{userName}</span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {currentTime} &bull; Here&apos;s your financial overview
            </p>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}
