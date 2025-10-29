"use client"

import { useEffect } from "react"

interface ChatbotWidgetProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function ChatbotWidget({ isOpen, setIsOpen }: ChatbotWidgetProps) {
  useEffect(() => {
    if (isOpen) {
      // Load Botpress script
      const script = document.createElement("script")
      script.src =
        "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/29/07/20251029073654-P9MAKB3E.json"
      script.async = true
      document.body.appendChild(script)

      return () => {
        document.body.removeChild(script)
      }
    }
  }, [isOpen])

  return (
    <>
      {/* Chatbot Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
        aria-label="Mở chatbot"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </button>

      {/* Chatbot Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-96 bg-white rounded-lg shadow-2xl z-50 overflow-hidden flex flex-col">
          <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center">
            <h3 className="font-semibold">Trợ Lý Chăm Sóc Mèo</h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-primary/80 p-1 rounded transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
              </svg>
            </button>
          </div>

          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/29/07/20251029073654-P9MAKB3E.json"
            className="flex-1 border-0"
            title="Chatbot"
          />
        </div>
      )}
    </>
  )
}
