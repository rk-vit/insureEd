"use client"

import { useState, useRef, useEffect } from "react"
import { TopNav } from "@/components/navigation/top-nav"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { useRouter } from "next/navigation"
import { MessageBubble } from "@/components/chat/message-bubble"
import { QuickActions } from "@/components/chat/quick-actions"
import { TypingIndicator } from "@/components/chat/typing-indicator"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Send, ArrowLeft } from "lucide-react"

interface Message {
  id: string
  content: string
  isBot: boolean
  timestamp: string
  suggestions?: string[]
}

export default function ChatPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm your InsureEd assistant. I'm here to help you with insurance questions, claims, and enrollment. How can I assist you today?",
      isBot: true,
      timestamp: new Date().toISOString(),
      suggestions: ["What insurance do I need?", "How to file a claim?", "Check my coverage", "Explain premiums"],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const getBotResponse = (userMessage: string): { content: string; suggestions?: string[] } => {
    const message = userMessage.toLowerCase()

    if (message.includes("claim") || message.includes("file")) {
      return {
        content:
          "I can help you file a claim! Here's what you need to know:\n\n1. Choose your insurance type\n2. Gather supporting documents\n3. Fill out the claim form\n4. Track your claim status\n\nWhich type of claim would you like to file?",
        suggestions: ["Arrear Insurance", "Health Cover", "Lost Items", "Emergency Fund"],
      }
    }

    if (message.includes("coverage") || message.includes("plans")) {
      return {
        content:
          "Here are the insurance plans available for students:\n\n• Arrear Insurance (₹15/month) - Failed subject support\n• Small Health Cover (₹25/month) - Medical expenses\n• Lost/Damaged Items (₹20/month) - Gadget protection\n• Emergency Fund (₹30/month) - Urgent financial needs\n• ID Card & Canteen Wallet (₹10/month) - Replacement coverage\n\nWould you like details about any specific plan?",
        suggestions: ["Compare plans", "How to enroll", "Premium details", "What's covered"],
      }
    }

    if (message.includes("premium") || message.includes("cost") || message.includes("price")) {
      return {
        content:
          "Insurance premiums are calculated based on:\n\n• Risk level of coverage\n• Your age and student status\n• Coverage amount\n• Claim history\n\nOur student plans are designed to be affordable, starting from just ₹10/month. The more comprehensive the coverage, the higher the premium.",
        suggestions: ["Calculate my premium", "Payment options", "Discounts available", "Compare costs"],
      }
    }

    if (message.includes("enrollment") || message.includes("sign up") || message.includes("enroll")) {
      return {
        content:
          "Enrolling is easy! Here's the process:\n\n1. Create your InsureEd account\n2. Choose your insurance plans\n3. Provide student verification\n4. Set up payment method\n5. Start your coverage immediately\n\nYou can enroll in multiple plans and cancel anytime. Would you like me to guide you through enrollment?",
        suggestions: ["Start enrollment", "Required documents", "Student verification", "Payment methods"],
      }
    }

    if (message.includes("blockchain") || message.includes("transparency")) {
      return {
        content:
          "We use blockchain technology for complete transparency:\n\n• All claims are recorded on the blockchain\n• Immutable verification process\n• Smart contracts for automatic processing\n• Public verification of claim status\n\nThis ensures fair, transparent, and tamper-proof claim processing.",
        suggestions: ["How it works", "View blockchain records", "Smart contracts", "Security benefits"],
      }
    }

    if (message.includes("help") || message.includes("support")) {
      return {
        content:
          "I'm here to help! I can assist you with:\n\n• Filing and tracking claims\n• Understanding insurance plans\n• Enrollment guidance\n• Premium calculations\n• Policy questions\n• Technical support\n\nWhat specific help do you need?",
        suggestions: ["File a claim", "Plan comparison", "Technical issue", "Contact human agent"],
      }
    }

    // Default response
    return {
      content:
        "I understand you're asking about insurance. Let me help you with that! Could you be more specific about what you'd like to know?",
      suggestions: ["Insurance basics", "File a claim", "Check coverage", "Enrollment help"],
    }
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      isBot: false,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot thinking time
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

    // Add bot response
    const botResponse = getBotResponse(content)
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: botResponse.content,
      isBot: true,
      timestamp: new Date().toISOString(),
      suggestions: botResponse.suggestions,
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, botMessage])
  }

  const handleQuickAction = (actionId: string) => {
    const actionMessages: Record<string, string> = {
      "file-claim": "I want to file a new insurance claim",
      "check-coverage": "What insurance coverage do I have?",
      "learn-insurance": "Can you explain how insurance works?",
      "enrollment-help": "I need help with enrollment",
      "contact-support": "I need to speak with a human agent",
      faq: "What are the most common questions?",
    }

    const message = actionMessages[actionId] || "I need help"
    handleSendMessage(message)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      <TopNav />

      <main className="flex-1 container mx-auto px-4 py-6 flex flex-col max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.push("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h2 className="text-2xl font-bold">InsureEd Assistant</h2>
          <p className="text-muted-foreground">Get instant help with insurance questions and claims</p>
        </div>

        <div className="flex-1 flex flex-col">
          {/* Messages Area */}
          <Card className="flex-1 mb-4">
            <CardContent className="p-4 h-96 overflow-y-auto">
              <div className="space-y-4">
                {messages.length === 1 && (
                  <div className="mb-6">
                    <QuickActions onActionClick={handleQuickAction} />
                  </div>
                )}

                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message.content}
                    isBot={message.isBot}
                    timestamp={message.timestamp}
                    suggestions={message.suggestions}
                    onSuggestionClick={handleSuggestionClick}
                  />
                ))}

                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            </CardContent>
          </Card>

          {/* Input Area */}
          <Card>
            <CardContent className="p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSendMessage(inputValue)
                }}
                className="flex gap-2"
              >
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button type="submit" disabled={!inputValue.trim() || isTyping}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Help Text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            This AI assistant can help with common questions. For complex issues, you can always contact our human
            support team.
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
