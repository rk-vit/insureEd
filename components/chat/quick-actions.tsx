"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, HelpCircle, CreditCard, BookOpen, Users, Phone } from "lucide-react"

interface QuickActionsProps {
  onActionClick: (action: string) => void
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  const actions = [
    {
      id: "file-claim",
      title: "File a Claim",
      description: "Start a new insurance claim",
      icon: FileText,
    },
    {
      id: "check-coverage",
      title: "Check Coverage",
      description: "View your active plans",
      icon: CreditCard,
    },
    {
      id: "learn-insurance",
      title: "Learn About Insurance",
      description: "Educational resources",
      icon: BookOpen,
    },
    {
      id: "enrollment-help",
      title: "Enrollment Help",
      description: "Get help with signing up",
      icon: Users,
    },
    {
      id: "contact-support",
      title: "Contact Support",
      description: "Speak with a human agent",
      icon: Phone,
    },
    {
      id: "faq",
      title: "Common Questions",
      description: "Frequently asked questions",
      icon: HelpCircle,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">How can I help you today?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.id}
              variant="outline"
              className="h-auto p-3 flex flex-col items-center gap-2 text-center bg-transparent"
              onClick={() => onActionClick(action.id)}
            >
              <action.icon className="h-5 w-5 text-primary" />
              <div>
                <div className="font-medium text-sm">{action.title}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
