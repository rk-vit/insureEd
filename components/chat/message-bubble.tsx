"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, User } from "lucide-react"

interface MessageBubbleProps {
  message: string
  isBot: boolean
  timestamp: string
  suggestions?: string[]
  onSuggestionClick?: (suggestion: string) => void
}

export function MessageBubble({ message, isBot, timestamp, suggestions, onSuggestionClick }: MessageBubbleProps) {
  return (
    <div className={`flex gap-3 ${isBot ? "justify-start" : "justify-end"}`}>
      {isBot && (
        <Avatar className="h-8 w-8 bg-primary">
          <AvatarFallback>
            <Bot className="h-4 w-4 text-primary-foreground" />
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`max-w-[80%] space-y-2 ${!isBot ? "order-first" : ""}`}>
        <Card className={`p-3 ${isBot ? "bg-card" : "bg-primary text-primary-foreground"}`}>
          <p className="text-sm whitespace-pre-wrap">{message}</p>
        </Card>

        {suggestions && suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick?.(suggestion)}
                className="px-3 py-1 text-xs bg-secondary/20 hover:bg-secondary/30 rounded-full border border-secondary/30 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground text-right">{new Date(timestamp).toLocaleTimeString()}</p>
      </div>

      {!isBot && (
        <Avatar className="h-8 w-8 bg-secondary">
          <AvatarFallback>
            <User className="h-4 w-4 text-secondary-foreground" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}
