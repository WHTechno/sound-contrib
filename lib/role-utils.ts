// Correct order: Wava → Echo → Zippy → Bloop → Blu (repeating)
// Starting Nov 2, 2025 with Wava at 5 PM Indonesia time (UTC+7)
const ROLES = ["Wava", "Echo", "Zippy", "Bloop", "Blu"]
const START_DATE_INDONESIA = new Date("2025-11-02T17:00:00+07:00") // Nov 2, 2025 5 PM Indonesia time (UTC+7)

function getIndonesiaTime(): Date {
  const now = new Date()
  // Convert to Indonesia timezone (UTC+7)
  const indonesiaTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }))
  return indonesiaTime
}

export function getCurrentRole(): { name: string; index: number } {
  const indonesiaTime = getIndonesiaTime()
  const startDate = new Date("2025-11-02") // Nov 2, 2025 start date in Indonesia

  // Calculate days elapsed since start date
  const dayStart = new Date(startDate)
  dayStart.setHours(0, 0, 0, 0)

  const currentDay = new Date(indonesiaTime)
  currentDay.setHours(0, 0, 0, 0)

  const diffMs = currentDay.getTime() - dayStart.getTime()
  const daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  const roleIndex = daysPassed % ROLES.length

  return {
    name: ROLES[roleIndex],
    index: roleIndex,
  }
}

export function getUpcomingSchedule(locale: string): Array<{
  role: string
  date: string
  dayName: string
  isTomorrow: boolean
}> {
  const schedule = []
  const indonesiaTime = getIndonesiaTime()
  const startDate = new Date("2025-11-02")

  const dayStart = new Date(startDate)
  dayStart.setHours(0, 0, 0, 0)

  const currentDay = new Date(indonesiaTime)
  currentDay.setHours(0, 0, 0, 0)

  const diffMs = currentDay.getTime() - dayStart.getTime()
  const daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  // Generate schedule for next 10 days
  for (let i = 1; i <= 10; i++) {
    const futureDate = new Date(startDate)
    futureDate.setDate(futureDate.getDate() + daysPassed + i)

    const roleIndex = (daysPassed + i) % ROLES.length
    const roleName = ROLES[roleIndex]

    const dateStr = futureDate.toLocaleString(locale, {
      month: "2-digit",
      day: "2-digit",
    })

    const dayName = futureDate.toLocaleString(locale, {
      weekday: "short",
    })

    schedule.push({
      role: roleName,
      date: dateStr,
      dayName: dayName,
      isTomorrow: i === 1,
    })
  }

  return schedule
}
