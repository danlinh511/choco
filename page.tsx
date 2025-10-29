"use client"

import { useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import CareGuides from "@/components/care-guides"
import HealthTips from "@/components/health-tips"
import NutritionGuide from "@/components/nutrition-guide"
import Footer from "@/components/footer"
import ChatbotWidget from "@/components/chatbot-widget"

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <CareGuides />
      <HealthTips />
      <NutritionGuide />
      <Footer />
      <ChatbotWidget isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </main>
  )
}
