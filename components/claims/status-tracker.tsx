import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, CreditCard, AlertCircle } from "lucide-react"

interface StatusStep {
  id: string
  title: string
  description: string
  status: "completed" | "current" | "pending" | "failed"
  timestamp?: string
  blockchainHash?: string
}

interface StatusTrackerProps {
  steps: StatusStep[]
  claimId: string
}

export function StatusTracker({ steps, claimId }: StatusTrackerProps) {
  const getStepIcon = (status: StatusStep["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "current":
        return <Clock className="h-5 w-5 text-primary animate-pulse" />
      case "failed":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
    }
  }

  const getStatusColor = (status: StatusStep["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "current":
        return "bg-primary"
      case "failed":
        return "bg-red-500"
      default:
        return "bg-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Claim Status</span>
          <Badge variant="outline">ID: {claimId}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                {getStepIcon(step.status)}
                {index < steps.length - 1 && <div className={`w-0.5 h-12 mt-2 ${getStatusColor(step.status)}`} />}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold">{step.title}</h4>
                  {step.timestamp && (
                    <span className="text-xs text-muted-foreground">{new Date(step.timestamp).toLocaleString()}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                {step.blockchainHash && (
                  <div className="flex items-center gap-2 text-xs">
                    <Badge variant="secondary" className="text-xs">
                      Blockchain Verified
                    </Badge>
                    <code className="bg-muted px-2 py-1 rounded text-xs">{step.blockchainHash.slice(0, 16)}...</code>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-primary/5 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="h-4 w-4 text-primary" />
            <span className="font-medium text-sm">Blockchain Transparency</span>
          </div>
          <p className="text-xs text-muted-foreground">
            All claim verification steps are recorded on the blockchain for complete transparency and immutability.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
