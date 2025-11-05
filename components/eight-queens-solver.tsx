"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/hooks/use-language"

interface Solution {
  positions: number[]
  id: string
}

const t = {
  en: {
    title: "♛ 8 Queens Problem Solver",
    subtitle: "Press the Generate button to find all possible solutions",
    boardSize: "Chessboard Size:",
    generate: "Generate All Solutions",
    loading: "⏳ Finding Solutions...",
    solutionsFound: "✅ Found {count} solutions!",
    prev: "← Previous",
    next: "Next →",
    solution: "Solution",
    positionDetails: "Queen Positions (Row: Column)",
    startPrompt: "Click the \"Generate All Solutions\" button to start",
  },
  id: {
    title: "♛ Pemecah Masalah 8 Queens",
    subtitle: "Tekan tombol Generate untuk menemukan semua solusi yang mungkin",
    boardSize: "Ukuran Papan Catur:",
    generate: "Generate Semua Solusi",
    loading: "⏳ Mencari Solusi...",
    solutionsFound: "✅ Ditemukan {count} solusi!",
    prev: "← Sebelumnya",
    next: "Selanjutnya →",
    solution: "Solusi",
    positionDetails: "Posisi Ratu (Baris: Kolom)",
    startPrompt: "Klik tombol \"Generate Semua Solusi\" untuk memulai",
  },
}

export default function EightQueensSolver() {
  const [solutions, setSolutions] = useState<Solution[]>([])
  const [currentSolution, setCurrentSolution] = useState(0)
  const [loading, setLoading] = useState(false)
  const [boardSize, setBoardSize] = useState(8)
  const { language, setLanguage, mounted: languageMounted } = useLanguage()

  const solveQueens = async () => {
    setLoading(true)
    const allSolutions: Solution[] = []
    const board: number[] = new Array(boardSize).fill(-1)

    const isSafe = (row: number, col: number): boolean => {
      // Cek vertikal
      for (let i = 0; i < row; i++) {
        if (board[i] === col) return false

        // Cek diagonal
        if (Math.abs(board[i] - col) === Math.abs(i - row)) {
          return false
        }
      }
      return true
    }

    const backtrack = (row: number) => {
      if (row === boardSize) {
        allSolutions.push({
          positions: [...board],
          id: allSolutions.length.toString(),
        })
        return
      }

      for (let col = 0; col < boardSize; col++) {
        if (isSafe(row, col)) {
          board[row] = col
          backtrack(row + 1)
          board[row] = -1
        }
      }
    }

    backtrack(0)
    setSolutions(allSolutions)
    setCurrentSolution(0)
    setLoading(false)
  }

  const renderBoard = () => {
    if (solutions.length === 0) return null
    const positions = solutions[currentSolution].positions

    return (
      <div className="space-y-6">
        {/* Chessboard */}
        <div className="flex justify-center">
          <div
            className="grid gap-0 border-4 border-yellow-400 shadow-lg shadow-yellow-400/30"
            style={{ gridTemplateColumns: `repeat(${boardSize}, 1fr)` }}
          >
            {Array.from({ length: boardSize * boardSize }).map((_, idx) => {
              const row = Math.floor(idx / boardSize)
              const col = idx % boardSize
              const isWhite = (row + col) % 2 === 0
              const hasQueen = positions[row] === col

              return (
                <div
                  key={idx}
                  className={`w-14 h-14 flex items-center justify-center text-3xl font-bold transition-all
                    ${isWhite ? "bg-amber-100" : "bg-amber-700"}
                    ${hasQueen ? "bg-gradient-to-br from-pink-400 to-purple-500 shadow-lg" : ""}
                  `}
                >
                  {hasQueen && "♛"}
                </div>
              )
            })}
          </div>
        </div>

        {/* Solution Info */}
        <div className="text-center space-y-4">
          <div className="text-sm text-slate-300">
            {t[language].solution} {currentSolution + 1} dari {solutions.length}
          </div>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button
              onClick={() => setCurrentSolution(Math.max(0, currentSolution - 1))}
              disabled={currentSolution === 0}
              className="bg-slate-700 hover:bg-slate-600 text-white"
            >
              {t[language].prev}
            </Button>
            <Button
              onClick={() => setCurrentSolution(Math.min(solutions.length - 1, currentSolution + 1))}
              disabled={currentSolution === solutions.length - 1}
              className="bg-slate-700 hover:bg-slate-600 text-white"
            >
              {t[language].next}
            </Button>
          </div>

          {/* Position Details */}
          <Card className="bg-slate-700/50 border border-slate-600 p-4">
            <p className="text-xs text-slate-400 mb-2">{t[language].positionDetails}</p>
            <div className="grid grid-cols-4 gap-2">
              {positions.map((col, row) => (
                <div key={row} className="bg-slate-800 rounded p-2 text-center text-yellow-400 text-sm font-mono">
                  {row}: {col}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{t[language].title}</h2>
          <p className="text-slate-400">{t[language].subtitle}</p>
        </div>
        {languageMounted && (
          <Button
            variant="outline"
            onClick={() => setLanguage(language === "id" ? "en" : "id")}
            className="text-sm"
          >
            {language === "id" ? "EN" : "ID"}
          </Button>
        )}
      </div>

      {/* Size Selector */}
      <Card className="bg-slate-700/50 border border-slate-600 p-4">
        <label className="text-sm text-slate-300 mb-2 block">{t[language].boardSize}</label>
        <div className="flex gap-3 flex-wrap">
          {[4, 8, 10].map((size) => (
            <Button
              key={size}
              onClick={() => {
                setBoardSize(size)
                setSolutions([])
              }}
              className={`px-4 py-2 ${
                boardSize === size ? "bg-purple-500 text-white" : "bg-slate-600 text-slate-300 hover:bg-slate-500"
              }`}
            >
              {size}x{size}
            </Button>
          ))}
        </div>
      </Card>

      {/* Generate Button */}
      <Button
        onClick={solveQueens}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 text-lg shadow-lg shadow-purple-500/30"
      >
        {loading ? t[language].loading : `🎯 ${t[language].generate}`}
      </Button>

      {/* Results */}
      {solutions.length > 0 && (
        <Card className="bg-slate-700/50 border border-purple-500/30 p-4">
          <p className="text-green-400 font-semibold mb-4">{t[language].solutionsFound.replace("{count}", String(solutions.length))}</p>
          {renderBoard()}
        </Card>
      )}

      {solutions.length === 0 && !loading && (
        <Card className="bg-slate-700/50 border border-slate-600 p-6 text-center">
          <p className="text-slate-400">{t[language].startPrompt}</p>
        </Card>
      )}
    </div>
  )
}
