"use client"

import { useState } from "react"
import { TopNav } from "@/components/navigation/top-nav"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { useRouter } from "next/navigation"
import { LessonCard } from "@/components/learning/lesson-card"
import { QuizComponent } from "@/components/learning/quiz-component"
import { BadgeShowcase } from "@/components/learning/badge-showcase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Shield, Heart, Calculator, FileText, Users, TrendingUp, BookOpen, ArrowLeft, Play } from "lucide-react"

export default function LearningPage() {
  const [currentView, setCurrentView] = useState<"hub" | "lesson" | "quiz">("hub")
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null)
  const router = useRouter()

  const lessons = [
    {
      id: "insurance-basics",
      icon: Shield,
      title: "What is Insurance?",
      description: "Learn the fundamental concepts of insurance and why it matters for students.",
      duration: "5 min",
      progress: 100,
      isCompleted: true,
      isLocked: false,
    },
    {
      id: "types-of-insurance",
      icon: Heart,
      title: "Types of Insurance",
      description: "Explore different types of insurance and which ones are relevant for students.",
      duration: "7 min",
      progress: 60,
      isCompleted: false,
      isLocked: false,
    },
    {
      id: "premium-calculation",
      icon: Calculator,
      title: "How Premiums Work",
      description: "Understand how insurance premiums are calculated and what affects the cost.",
      duration: "6 min",
      progress: 0,
      isCompleted: false,
      isLocked: false,
    },
    {
      id: "claims-process",
      icon: FileText,
      title: "Making Claims",
      description: "Step-by-step guide on how to file insurance claims effectively.",
      duration: "8 min",
      progress: 0,
      isCompleted: false,
      isLocked: true,
    },
    {
      id: "risk-management",
      icon: TrendingUp,
      title: "Risk Management",
      description: "Learn how to assess and manage risks in your daily student life.",
      duration: "10 min",
      progress: 0,
      isCompleted: false,
      isLocked: true,
    },
  ]

  const quizQuestions = [
    {
      question: "What is the primary purpose of insurance?",
      options: [
        "To make money from investments",
        "To protect against financial losses from unexpected events",
        "To save money for future purchases",
        "To get discounts on products",
      ],
      correctAnswer: 1,
      explanation:
        "Insurance is designed to protect you financially when unexpected events occur, helping you avoid large out-of-pocket expenses.",
    },
    {
      question: "What is a premium in insurance?",
      options: [
        "The amount you pay when making a claim",
        "The maximum amount the insurance will pay",
        "The regular payment you make to keep your insurance active",
        "The discount you get for being a good customer",
      ],
      correctAnswer: 2,
      explanation:
        "A premium is the regular payment (monthly, quarterly, or annually) you make to maintain your insurance coverage.",
    },
    {
      question: "Which of these is most important for student insurance?",
      options: [
        "Covering expensive luxury items",
        "Protecting against common student risks like health issues and lost items",
        "Investing in high-return policies",
        "Getting the cheapest possible coverage",
      ],
      correctAnswer: 1,
      explanation:
        "Student insurance should focus on the most common risks students face, like health issues, lost textbooks, or damaged electronics.",
    },
  ]

  const handleStartLesson = (lessonId: string) => {
    setSelectedLesson(lessonId)
    setCurrentView("lesson")
  }

  const handleStartQuiz = () => {
    setCurrentView("quiz")
  }

  const handleQuizComplete = (score: number) => {
    alert(`Quiz completed! Your score: ${score}%`)
    setCurrentView("hub")
  }

  const handleBackToHub = () => {
    setCurrentView("hub")
    setSelectedLesson(null)
  }

  if (currentView === "quiz") {
    return (
      <div className="min-h-screen bg-background pb-20">
        <TopNav />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button variant="ghost" onClick={handleBackToHub} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Learning Hub
            </Button>
          </div>
          <QuizComponent title="Insurance Basics Quiz" questions={quizQuestions} onComplete={handleQuizComplete} />
        </main>
        <BottomNav />
      </div>
    )
  }

  if (currentView === "lesson" && selectedLesson) {
    const lesson = lessons.find((l) => l.id === selectedLesson)
    return (
      <div className="min-h-screen bg-background pb-20">
        <TopNav />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button variant="ghost" onClick={handleBackToHub} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Learning Hub
            </Button>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                {lesson && <lesson.icon className="h-8 w-8 text-primary" />}
                {lesson?.title}
              </CardTitle>
              <CardDescription>Interactive lesson with animations and examples</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold">Interactive Lesson Content</p>
                  <p className="text-muted-foreground">Animations and examples would appear here</p>
                </div>
              </div>

              <div className="prose max-w-none">
                <h3>Lesson Overview</h3>
                <p>
                  This interactive lesson covers the fundamental concepts of insurance, explaining how it works and why
                  it's particularly important for students. You'll learn through engaging animations, real-world
                  examples, and interactive elements.
                </p>

                <h3>What You'll Learn</h3>
                <ul>
                  <li>Basic insurance terminology and concepts</li>
                  <li>How insurance protects you financially</li>
                  <li>Why students need specific types of coverage</li>
                  <li>Real examples of insurance in action</li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Button onClick={handleBackToHub} variant="outline">
                  Mark as Complete
                </Button>
                <Button onClick={handleStartQuiz}>Take Quiz</Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopNav />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-balance mb-2">Learning Hub</h2>
          <p className="text-muted-foreground text-pretty">
            Master insurance concepts through interactive lessons and earn badges for your achievements.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1/5</div>
              <Progress value={20} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2/6</div>
              <p className="text-xs text-muted-foreground">Keep learning to unlock more!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3 days</div>
              <p className="text-xs text-muted-foreground">Great consistency!</p>
            </CardContent>
          </Card>
        </div>

        {/* Lessons Grid */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold mb-6">Interactive Lessons</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                icon={lesson.icon}
                title={lesson.title}
                description={lesson.description}
                duration={lesson.duration}
                progress={lesson.progress}
                isCompleted={lesson.isCompleted}
                isLocked={lesson.isLocked}
                onStart={() => handleStartLesson(lesson.id)}
              />
            ))}
          </div>
        </div>

        {/* Badges Section */}
        <BadgeShowcase />

        {/* Quick Quiz */}
        <Card className="mt-8 bg-gradient-to-r from-secondary/10 to-secondary/5 border-secondary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" />
              Quick Knowledge Check
            </CardTitle>
            <CardDescription>Test your understanding with a quick quiz and earn points!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" onClick={handleStartQuiz}>
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  )
}
