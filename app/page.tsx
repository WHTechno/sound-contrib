"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RoleMonitor from "@/components/role-monitor"
import ScheduleList from "@/components/schedule-list"
import EightQueensSolver from "@/components/eight-queens-solver"
import KnightTourSolver from "@/components/knight-tour-solver"
import { useLanguage } from "@/hooks/use-language"
import Image from "next/image"

export default function Home() {
  const { language, setLanguage, mounted } = useLanguage()

  const t = {
    en: {
      title: "Soundness Hub",
      puzzles: "Puzzle Solvers",
      roleMonitor: "Role Monitor",
      queens: "8 Queens",
      knightTour: "Knight Tour",
    },
    id: {
      title: "Soundness Hub",
      puzzles: "Pemecah Teka-Teki",
      roleMonitor: "Monitor Role",
      queens: "8 Ratu",
      knightTour: "Tur Kuda",
    },
  }

  if (!mounted) return null

  const currentLang = t[language as keyof typeof t]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">{currentLang.title}</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setLanguage(language === "en" ? "id" : "en")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 font-semibold"
              >
                {language === "en" ? "EN" : "ID"} | {language === "en" ? "ID" : "EN"}
              </Button>

              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary border-2 border-border shadow-md">
                <Image src="/dolphin-icon.png" alt="Dolphin mascot" width={48} height={48} className="w-12 h-12" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <Tabs defaultValue="role-monitor" className="w-full">
          {/* Tabs Navigation */}
          <TabsList className="grid w-full grid-cols-2 bg-secondary border border-border mb-8">
            <TabsTrigger
              value="role-monitor"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground"
            >
              {currentLang.roleMonitor}
            </TabsTrigger>
            <TabsTrigger
              value="puzzles"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground"
            >
              {currentLang.puzzles}
            </TabsTrigger>
          </TabsList>

          {/* Role Monitor Tab */}
          <TabsContent value="role-monitor" className="space-y-8">
            <RoleMonitor language={language as "en" | "id"} />
            <ScheduleList language={language as "en" | "id"} />
          </TabsContent>

          {/* Puzzle Solvers Tab */}
          <TabsContent value="puzzles">
            <Tabs defaultValue="queens" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-secondary border border-border mb-6">
                <TabsTrigger
                  value="queens"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground"
                >
                  {currentLang.queens}
                </TabsTrigger>
                <TabsTrigger
                  value="knight"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground"
                >
                  {currentLang.knightTour}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="queens">
                <EightQueensSolver />
              </TabsContent>

              <TabsContent value="knight">
                <KnightTourSolver />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
