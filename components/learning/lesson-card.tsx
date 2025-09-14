"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { type LucideIcon, Clock, CheckCircle, Lock } from "lucide-react"

interface LessonCardProps {
  icon: LucideIcon
  title: string
  description: string
  duration: string
  progress: number
  isCompleted: boolean
  isLocked: boolean
  onStart: () => void
}

export function LessonCard({
  icon: Icon,
  title,
  description,
  duration,
  progress,
  isCompleted,
  isLocked,
  onStart,
}: LessonCardProps) {
  return (
    <Card
      className={`relative overflow-hidden group hover:shadow-lg transition-all duration-300 ${
        isLocked ? "opacity-60" : "hover:border-primary/20"
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div
            className={`p-2 rounded-lg ${
              isCompleted
                ? "bg-green-100 text-green-600"
                : isLocked
                  ? "bg-gray-100 text-gray-400"
                  : "bg-primary/10 text-primary"
            }`}
          >
            {isCompleted ? (
              <CheckCircle className="h-6 w-6" />
            ) : isLocked ? (
              <Lock className="h-6 w-6" />
            ) : (
              <Icon className="h-6 w-6" />
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {duration}
          </div>
        </div>
        <CardTitle className="text-lg font-semibold text-balance">{title}</CardTitle>
        <CardDescription className="text-sm text-pretty">{description}</CardDescription>
      </CardHeader>

      <CardContent className="pt-0 space-y-3">
        {progress > 0 && !isCompleted && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        <Button className="w-full" variant={isCompleted ? "outline" : "default"} disabled={isLocked} onClick={onStart}>
          {isCompleted ? "Review" : isLocked ? "Locked" : progress > 0 ? "Continue" : "Start Lesson"}
        </Button>
      </CardContent>
    </Card>
  )
}
