"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getCurrentRole } from "@/lib/role-utils"

interface RoleMonitorProps {
  language: "en" | "id"
}

export default function RoleMonitor({ language }: RoleMonitorProps) {
  const [currentRole, setCurrentRole] = useState<string>("")
  const [currentDate, setCurrentDate] = useState<string>("")
  const [timeLeft, setTimeLeft] = useState<string>("")
  const [mounted, setMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const t = {
    en: {
      todayRole: "Today's Role",
      resetDaily: "Refresh",
      timeRemaining: "Time Remaining",
    },
    id: {
      todayRole: "Role Hari Ini",
      resetDaily: "Segarkan",
      timeRemaining: "Waktu Tersisa",
    },
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    setIsLoading(true)
    const updateRole = () => {
      const role = getCurrentRole()
      const date = new Date().toLocaleString(language === "id" ? "id-ID" : "en-US", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      setCurrentRole(role.name)
      setCurrentDate(date)
      calculateTimeLeft()
      setIsLoading(false)
    }

    updateRole()
    const interval = setInterval(updateRole, 1000)
    return () => clearInterval(interval)
  }, [language, mounted])

  const calculateTimeLeft = () => {
    const now = new Date()
    const indonesiaTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }))

    // Calculate next 5 PM Indonesia time
    const nextRotation = new Date(indonesiaTime)
    nextRotation.setHours(17, 0, 0, 0)

    // If it's already past 5 PM, set to tomorrow 5 PM
    if (nextRotation <= indonesiaTime) {
      nextRotation.setDate(nextRotation.getDate() + 1)
    }

    const diff = nextRotation.getTime() - indonesiaTime.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    setTimeLeft(
      `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
    )
  }

  if (!mounted) return null

  return (
    <div className="space-y-6">
      {/* Time Display */}
      <div className="flex items-center justify-center mb-8">
        <div className="text-center px-8 py-4 rounded-full border border-amber-500/40 bg-slate-900/50 backdrop-blur-sm">
          <div className="text-amber-400 text-lg font-mono font-bold">{isLoading ? "00:00:00" : timeLeft || "00:00:00"}</div>
        </div>
      </div>

      {/* Current Role Card */}
      <Card className="bg-gradient-to-br from-amber-950 to-slate-900 border border-amber-500/40 p-8">
        <div className="text-center space-y-4">
          <p className="text-amber-300/70 text-sm">{t[language].todayRole}</p>
          <h2 className="text-6xl font-bold text-amber-400">{isLoading ? "..." : currentRole}</h2>
          <p className="text-amber-300/50 text-sm">{isLoading ? "Loading..." : currentDate}</p>
          <Button
            onClick={() => window.location.reload()}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2 mt-4"
          >
            {t[language].resetDaily}
          </Button>
        </div>
      </Card>
    </div>
  )
}
