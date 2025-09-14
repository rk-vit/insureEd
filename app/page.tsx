"use client"

import { useEffect, useState } from "react"
import { HeroSection } from "@/components/hero/hero-section"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      const isAuthenticated = localStorage.getItem("isAuthenticated")

      if (isAuthenticated) {
        router.push("/dashboard")
      } else {
        setIsLoading(false) // Show hero section for unauthenticated users
      }
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading InsureEd...</p>
        </div>
      </div>
    )
  }

  return <HeroSection />
}
