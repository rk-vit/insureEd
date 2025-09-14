import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, Target, Zap, Award, Shield } from "lucide-react"

interface BadgeItem {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  earned: boolean
  earnedDate?: string
}

export function BadgeShowcase() {
  const badges: BadgeItem[] = [
    {
      id: "first-lesson",
      name: "First Steps",
      description: "Complete your first lesson",
      icon: <Star className="h-6 w-6" />,
      earned: true,
      earnedDate: "2024-01-15",
    },
    {
      id: "quiz-master",
      name: "Quiz Master",
      description: "Score 100% on any quiz",
      icon: <Trophy className="h-6 w-6" />,
      earned: true,
      earnedDate: "2024-01-18",
    },
    {
      id: "insurance-basics",
      name: "Insurance Basics",
      description: "Complete all basic insurance lessons",
      icon: <Shield className="h-6 w-6" />,
      earned: false,
    },
    {
      id: "streak-week",
      name: "Week Streak",
      description: "Learn for 7 days in a row",
      icon: <Zap className="h-6 w-6" />,
      earned: false,
    },
    {
      id: "perfect-score",
      name: "Perfect Student",
      description: "Score 100% on 5 different quizzes",
      icon: <Target className="h-6 w-6" />,
      earned: false,
    },
    {
      id: "knowledge-champion",
      name: "Knowledge Champion",
      description: "Complete all available lessons",
      icon: <Award className="h-6 w-6" />,
      earned: false,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-secondary" />
          Your Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                badge.earned ? "border-secondary/20 bg-secondary/5" : "border-border bg-muted/30 opacity-60"
              }`}
            >
              <div
                className={`inline-flex p-2 rounded-full mb-2 ${
                  badge.earned ? "bg-secondary/10 text-secondary" : "bg-muted text-muted-foreground"
                }`}
              >
                {badge.icon}
              </div>
              <h4 className="font-semibold text-sm mb-1">{badge.name}</h4>
              <p className="text-xs text-muted-foreground text-pretty">{badge.description}</p>
              {badge.earned && badge.earnedDate && (
                <Badge variant="secondary" className="mt-2 text-xs">
                  Earned {new Date(badge.earnedDate).toLocaleDateString()}
                </Badge>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
