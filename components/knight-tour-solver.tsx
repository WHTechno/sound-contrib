"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/hooks/use-language"

interface Tour {
  path: number[][]
  moves: string
}

const t = {
  en: {
    title: "🐴 Knight's Tour Solver (All Solutions — 5×5)",
    subtitle: "Choose a start position, then collect all valid tours (open tours)",
    selectStart: "Select Knight's Start Position:",
    generatePrompt: "Collect All Solutions",
    randomPos: "Random Position",
    noStartPos: "📍 Choose Start Position",
    collecting: "⏳ Collecting All Solutions...",
    next: "Next ➡️",
    prev: "⬅️ Prev",
    solution: "Solution",
    jumpTo: "Jump to:",
    fullTour: "✅ Complete Knight's Tour Found!",
    partialTour: "⚠️ Longest Tour Found",
    noSolutionAlert: "No complete Knight's Tour found from this position.",
    largeSolutionAlert:
      "Found {count} solutions. Navigation might be slow using the dropdown.",
    positionPrompt: "Start by choosing a position on the board and clicking the button",
    chooseStartPosition: "📍 Choose Start Position",
  },
  id: {
    title: "🐴 Pemecah Knight's Tour (Semua Solusi — 5×5)",
    subtitle: "Pilih posisi awal kuda, lalu kumpulkan semua solusi valid (open tours)",
    selectStart: "Pilih Posisi Awal Kuda:",
    generatePrompt: "Kumpulkan Semua Solusi",
    randomPos: "Posisi Acak",
    noStartPos: "📍 Pilih Posisi Awal",
    collecting: "⏳ Mengumpulkan Semua Solusi...",
    next: "Berikutnya ➡️",
    prev: "⬅️ Sebelumnya",
    solution: "Solusi",
    jumpTo: "Lompat ke:",
    fullTour: "✅ Knight's Tour Lengkap Ditemukan!",
    partialTour: "⚠️ Tur Terpanjang Ditemukan",
    noSolutionAlert: "Tidak ada Knight's Tour lengkap yang ditemukan dari posisi ini.",
    largeSolutionAlert:
      "Ditemukan {count} solusi. Navigasi mungkin agak lambat pada dropdown.",
    positionPrompt: "Pilih posisi awal dan klik tombol untuk memulai",
    chooseStartPosition: "📍 Pilih Posisi Awal",
  },
}

export default function KnightTourSolver() {
  const [tour, setTour] = useState<Tour | null>(null)
  const [solutions, setSolutions] = useState<Tour[]>([])
  const [currentSolutionIndex, setCurrentSolutionIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [startPos, setStartPos] = useState<[number, number] | null>(null)
  const [mounted, setMounted] = useState(false)
  const { language, setLanguage, mounted: languageMounted } = useLanguage()
  const boardSize = 5

  useEffect(() => setMounted(true), [])

  const knightMoves = [
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
    [1, 2],
    [1, -2],
    [-1, 2],
    [-1, -2],
  ]

  const movesListToString = (path: number[][]) => path.map((p, i) => `${i + 1}. (${p[0]},${p[1]})`).join(" → ")

  const findAllTours = async (startRow: number, startCol: number) => {
    const N = boardSize
    const board = Array.from({ length: N }, () => Array(N).fill(-1))
    const path: number[][] = []
    const found: number[][][] = []

    let steps = 0
    const YIELD_AFTER = 20000
    const MAX_SOLUTIONS_HARDCAP = 20000

    const isValid = (r: number, c: number) => r >= 0 && r < N && c >= 0 && c < N && board[r][c] === -1

    const countOnwardDegree = (r: number, c: number) => {
      let cnt = 0
      for (const [dr, dc] of knightMoves) if (isValid(r + dr, c + dc)) cnt++
      return cnt
    }

    const backtrack = async (r: number, c: number, count: number): Promise<void> => {
      board[r][c] = count
      path.push([r, c])

      if (count === N * N - 1) found.push([...path])
      else {
        const moves = knightMoves
          .map(([dr, dc]) => ({ r: r + dr, c: c + dc }))
          .filter((m) => isValid(m.r, m.c))
          .sort((a, b) => countOnwardDegree(a.r, a.c) - countOnwardDegree(b.r, b.c))

        for (const mv of moves) {
          if (found.length >= MAX_SOLUTIONS_HARDCAP) break
          await backtrack(mv.r, mv.c, count + 1)
        }
      }

      board[r][c] = -1
      path.pop()

      steps++
      if (steps % YIELD_AFTER === 0) await new Promise((res) => setTimeout(res, 0))
    }

    await backtrack(startRow, startCol, 0)
    return found.map((p) => ({ path: p, moves: movesListToString(p) }))
  }

  const solveKnightTourAll = async (startRow: number, startCol: number) => {
    setLoading(true)
    setSolutions([])
    setCurrentSolutionIndex(0)
    setTour(null)

    try {
      const all = await findAllTours(startRow, startCol)
      if (!all || all.length === 0) {
        alert(t[language].noSolutionAlert)
        return
      }
      if (all.length > 2000) {
        alert(t[language].largeSolutionAlert.replace("{count}", String(all.length)))
      }

      setSolutions(all)
      setTour(all[0])
    } catch (err) {
      console.error(err)
      alert("An error occurred while solving.")
    } finally {
      setLoading(false)
    }
  }

  const renderBoard = () => {
    if (!tour) return null

    return (
      <div className="space-y-6">
        <div className="flex justify-center">
          <div className="grid gap-0 border-4 border-cyan-400 shadow-lg shadow-cyan-400/30" style={{ gridTemplateColumns: `repeat(${boardSize}, 1fr)` }}>
            {Array.from({ length: boardSize * boardSize }).map((_, idx) => {
              const row = Math.floor(idx / boardSize)
              const col = idx % boardSize
              const isWhite = (row + col) % 2 === 0

              const visitOrder = tour.path.findIndex((p) => p[0] === row && p[1] === col)
              const isStart = visitOrder === 0
              const isEnd = visitOrder === tour.path.length - 1
              const isVisited = visitOrder >= 0

              return (
                <div
                  key={idx}
                  className={`w-16 h-16 flex items-center justify-center font-bold transition-all text-sm
                    ${isWhite ? "bg-blue-100" : "bg-blue-700"}
                    ${isStart ? "bg-gradient-to-br from-green-400 to-green-600 text-white text-xl shadow-lg" : ""}
                    ${isEnd ? "bg-gradient-to-br from-red-400 to-red-600 text-white text-xl shadow-lg" : ""}
                    ${isVisited && !isStart && !isEnd ? "bg-gradient-to-br from-cyan-300 to-blue-300 text-slate-800" : ""}
                  `}
                >
                  {isVisited && <span>{isStart ? "🐴" : isEnd ? "🏁" : visitOrder + 1}</span>}
                </div>
              )
            })}
          </div>
        </div>

        <div className="text-center space-y-3">
          <p className="text-green-400 font-semibold">
            {tour.path.length === boardSize * boardSize ? t[language].fullTour : `${t[language].partialTour} (${tour.path.length} ${language === "id" ? "langkah" : "steps"})`}
          </p>
          <Card className="bg-slate-700/50 border border-slate-600 p-4 max-h-32 overflow-y-auto">
            <p className="text-xs text-slate-300 font-mono text-left break-all">{tour.moves}</p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">{t[language].title}</h2>
        <Button
          variant="outline"
          onClick={() => setLanguage((prev) => (prev === "id" ? "en" : "id"))}
          className="text-sm"
        >
          {language === "id" ? "EN" : "ID"}
        </Button>
      </div>

      <p className="text-slate-400">{t[language].subtitle}</p>

      <Card className="bg-slate-700/50 border border-slate-600 p-4">
        <p className="text-sm text-slate-300 mb-3">{t[language].selectStart}</p>
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${boardSize}, 1fr)` }}>
          {Array.from({ length: boardSize * boardSize }).map((_, idx) => {
            const row = Math.floor(idx / boardSize)
            const col = idx % boardSize
            const isWhite = (row + col) % 2 === 0
            const isSelected = startPos && startPos[0] === row && startPos[1] === col

            return (
              <button
                key={idx}
                onClick={() => setStartPos([row, col])}
                className={`h-14 text-lg transition-all
                  ${isWhite ? "bg-blue-200 hover:bg-blue-300" : "bg-blue-600 hover:bg-blue-700"}
                  ${isSelected ? "ring-4 ring-yellow-400 text-yellow-400 font-bold" : "text-slate-600"}
                `}
              >
                {isSelected ? "♞" : `${row},${col}`}
              </button>
            )
          })}
        </div>
      </Card>

      <div className="space-y-3">
        <Button
          onClick={() => startPos && solveKnightTourAll(startPos[0], startPos[1])}
          disabled={loading}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 text-lg shadow-lg shadow-cyan-500/30"
        >
          {loading ? t[language].collecting : startPos ? `🎯 ${t[language].generatePrompt}` : t[language].chooseStartPosition}
        </Button>

        {startPos && !loading && mounted && languageMounted && (
          <Button
            onClick={() => {
              const randomRow = Math.floor(Math.random() * boardSize)
              const randomCol = Math.floor(Math.random() * boardSize)
              setStartPos([randomRow, randomCol])
            }}
            variant="outline"
            className="w-full border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10"
          >
            🎲 {t[language].randomPos}
          </Button>
        )}
      </div>

      {solutions.length > 0 && (
        <Card className="bg-slate-700/50 border border-cyan-500/30 p-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4">
            <div className="flex items-center gap-2">
              <Button onClick={() => {
                const prev = (currentSolutionIndex - 1 + solutions.length) % solutions.length
                setCurrentSolutionIndex(prev)
                setTour(solutions[prev])
              }} variant="outline" className="px-3">
                {t[language].prev}
              </Button>
              <Button onClick={() => {
                const next = (currentSolutionIndex + 1) % solutions.length
                setCurrentSolutionIndex(next)
                setTour(solutions[next])
              }} variant="outline" className="px-3">
                {t[language].next}
              </Button>
            </div>

            <div className="text-slate-200 font-medium">
              {t[language].solution} {currentSolutionIndex + 1} / {solutions.length}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-300">{t[language].jumpTo}</label>
              <select
                value={currentSolutionIndex}
                onChange={(e) => {
                  const i = Number(e.target.value)
                  setCurrentSolutionIndex(i)
                  setTour(solutions[i])
                }}
                className="bg-slate-800 text-slate-200 p-1 rounded"
              >
                {solutions.map((_, i) => (
                  <option key={i} value={i}>
                    #{i + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>
      )}

      {tour && <Card className="bg-slate-700/50 border border-cyan-500/30 p-4">{renderBoard()}</Card>}

      {!tour && !loading && (
        <Card className="bg-slate-700/50 border border-slate-600 p-6 text-center">
          <p className="text-slate-400">{t[language].positionPrompt}</p>
        </Card>
      )}
    </div>
  )
}
