"use client"

import { useState, useEffect } from "react"

export function useLanguage() {
  const [language, setLanguage] = useState<"en" | "id">("id")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("language") as "en" | "id" | null
    if (saved) {
      setLanguage(saved)
    }
    setMounted(true)
  }, [])

  const updateLanguage = (lang: "en" | "id") => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  return { language, setLanguage: updateLanguage, mounted }
}
