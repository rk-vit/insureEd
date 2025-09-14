"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ClaimForm } from "@/components/claims/claim-form"
import { StatusTracker } from "@/components/claims/status-tracker"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function ClaimsPage() {
  const [currentView, setCurrentView] = useState<"list" | "form" | "status">("list")
  const [selectedPlan, setSelectedPlan] = useState<string>("")
  const [selectedClaimId, setSelectedClaimId] = useState<string>("")

  // Get plan type from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const plan = urlParams.get("plan")
    if (plan) {
      setSelectedPlan(decodeURIComponent(plan))
      setCurrentView("form")
    }
  }, [])

  const existingClaims = [
    {
      id: "CLM-1704123456",
      planType: "Small Health Cover",
      amount: "₹850",
      status: "approved",
      submittedDate: "2024-01-15",
      description: "Medical bills for fever treatment",
    },
    {
      id: "CLM-1704123457",
      planType: "Lost/Damaged Items",
      amount: "₹2,500",
      status: "processing",
      submittedDate: "2024-01-18",
      description: "Damaged laptop screen",
    },
    {
      id: "CLM-1704123458",
      planType: "Arrear Insurance",
      amount: "₹1,200",
      status: "pending",
      submittedDate: "2024-01-20",
      description: "Re-exam fee for failed subject",
    },
  ]

  const sampleStatusSteps = [
    {
      id: "submitted",
      title: "Claim Submitted",
      description: "Your claim has been successfully submitted and assigned a unique ID.",
      status: "completed" as const,
      timestamp: "2024-01-18T10:30:00Z",
      blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
    },
    {
      id: "verification",
      title: "Document Verification",
      description: "Our team is reviewing your submitted documents and evidence.",
      status: "completed" as const,
      timestamp: "2024-01-18T14:15:00Z",
      blockchainHash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
    },
    {
      id: "assessment",
      title: "Claim Assessment",
      description: "Smart contract is processing your claim based on policy terms.",
      status: "current" as const,
      timestamp: "2024-01-19T09:00:00Z",
    },
    {
      id: "approval",
      title: "Approval & Payment",
      description: "Final approval and payment processing through blockchain.",
      status: "pending" as const,
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "processing":
        return <Clock className="h-4 w-4 text-primary" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleClaimSubmit = (claimData: any) => {
    setSelectedClaimId(claimData.claimId)
    setCurrentView("status")
  }

  const handleViewStatus = (claimId: string) => {
    setSelectedClaimId(claimId)
    setCurrentView("status")
  }

  if (currentView === "form") {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader onMenuClick={() => {}} />
        <main className="container mx-auto px-4 py-8">
          <ClaimForm planType={selectedPlan} onSubmit={handleClaimSubmit} onBack={() => setCurrentView("list")} />
        </main>
      </div>
    )
  }

  if (currentView === "status") {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader onMenuClick={() => {}} />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" onClick={() => setCurrentView("list")} className="mb-4">
                ← Back to Claims
              </Button>
              <h2 className="text-2xl font-bold">Claim Tracking</h2>
              <p className="text-muted-foreground">Track your claim progress with blockchain transparency</p>
            </div>
            <StatusTracker steps={sampleStatusSteps} claimId={selectedClaimId} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader onMenuClick={() => {}} />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-balance mb-2">Claims Management</h2>
          <p className="text-muted-foreground text-pretty">
            Submit new claims or track existing ones with complete transparency.
          </p>
        </div>

        {/* Claims Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Claims</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{existingClaims.length}</div>
              <p className="text-xs text-muted-foreground">Lifetime claims submitted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved Amount</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹850</div>
              <p className="text-xs text-muted-foreground">Successfully claimed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Processing Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.5 days</div>
              <p className="text-xs text-muted-foreground">Average processing</p>
            </CardContent>
          </Card>
        </div>

        {/* Existing Claims */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold mb-6">Your Claims</h3>
          <div className="space-y-4">
            {existingClaims.map((claim) => (
              <Card key={claim.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(claim.status)}
                        <h4 className="font-semibold">{claim.planType}</h4>
                        <Badge className={getStatusColor(claim.status)}>{claim.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{claim.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>ID: {claim.id}</span>
                        <span>Amount: {claim.amount}</span>
                        <span>Submitted: {new Date(claim.submittedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => handleViewStatus(claim.id)}>
                      Track Status
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Need to Submit a New Claim?</CardTitle>
            <CardDescription>
              Start a new claim process with our guided form and blockchain verification.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => (window.location.href = "/dashboard")}>Go to Dashboard</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
