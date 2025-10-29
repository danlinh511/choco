"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐱</span>
            <h1 className="text-xl font-bold text-primary">Mèo Yêu</h1>
          </div>

          <nav className="hidden md:flex gap-8">
            <Link href="#care" className="text-foreground hover:text-primary transition">
              Chăm Sóc
            </Link>
            <Link href="#health" className="text-foreground hover:text-primary transition">
              Sức Khỏe
            </Link>
            <Link href="#nutrition" className="text-foreground hover:text-primary transition">
              Dinh Dưỡng
            </Link>
          </nav>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 hover:bg-secondary rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="#care" className="text-foreground hover:text-primary transition py-2">
              Chăm Sóc
            </Link>
            <Link href="#health" className="text-foreground hover:text-primary transition py-2">
              Sức Khỏe
            </Link>
            <Link href="#nutrition" className="text-foreground hover:text-primary transition py-2">
              Dinh Dưỡng
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
