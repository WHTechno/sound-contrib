"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { getUpcomingSchedule } from "@/lib/role-utils"

interface ScheduleListProps {
  language: "en" | "id"
}

interface ScheduleItem {
  role: string
  date: string
  dayName: string
  isTomorrow: boolean
}

export default function ScheduleList({ language }: ScheduleListProps) {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [mounted, setMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const t = {
    en: {
      upcomingSchedule: "Upcoming Schedule",
      tomorrow: "Tomorrow",
    },
    id: {
      upcomingSchedule: "Jadwal Mendatang",
      tomorrow: "Besok",
    },
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    setIsLoading(true)
    const scheduleItems = getUpcomingSchedule(language === "id" ? "id-ID" : "en-US")
    setSchedule(scheduleItems)
    setIsLoading(false)
  }, [language, mounted])

  return (
    <div>
      <h2 className="text-2xl font-bold text-amber-400 mb-6">{t[language].upcomingSchedule}</h2>
      <div className="space-y-4">
        {isLoading ? (
          <Card className="bg-slate-900/50 border border-amber-500/30 p-6">
            <div className="text-center text-amber-300/60">Loading schedule...</div>
          </Card>
        ) : (
          schedule.map((item, index) => (
            <Card key={index} className="bg-slate-900/50 border border-amber-500/30 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-amber-400">{item.role}</h3>
                  <p className="text-amber-300/60 text-sm">
                    {item.dayName}, {item.date}
                  </p>
                </div>
                {item.isTomorrow && (
                  <div className="px-4 py-2 rounded-full border border-amber-500/50 bg-amber-500/10">
                    <span className="text-amber-400 text-sm font-semibold">{t[language].tomorrow}</span>
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
