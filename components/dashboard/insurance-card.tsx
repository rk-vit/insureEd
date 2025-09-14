"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface InsuranceCardProps {
  icon: LucideIcon
  title: string
  premium: string
  description: string
  isComingSoon?: boolean
  onClaim?: () => void
}

export function InsuranceCard({
  icon: Icon,
  title,
  premium,
  description,
  isComingSoon = false,
  onClaim,
}: InsuranceCardProps) {
  return (
    <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          {isComingSoon ? (
            <Badge variant="secondary" className="text-xs">
              Coming Soon
            </Badge>
          ) : (
            <Badge variant="outline" className="text-xs font-semibold text-primary">
              {premium}
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg font-semibold text-balance">{title}</CardTitle>
        <CardDescription className="text-sm text-pretty">{description}</CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <Button
          className="w-full"
          variant={isComingSoon ? "outline" : "default"}
          disabled={isComingSoon}
          onClick={onClaim}
        >
          {isComingSoon ? "Notify Me" : "Claim Now"}
        </Button>
      </CardContent>
    </Card>
  )
}
