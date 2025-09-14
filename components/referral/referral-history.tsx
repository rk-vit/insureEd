import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { CheckCircle, Clock, Gift } from "lucide-react"

interface ReferralRecord {
  id: string
  friendName: string
  friendEmail: string
  signupDate: string
  status: "pending" | "active" | "rewarded"
  reward: number
  planType?: string
}

interface ReferralHistoryProps {
  referrals: ReferralRecord[]
}

export function ReferralHistory({ referrals }: ReferralHistoryProps) {
  const getStatusIcon = (status: ReferralRecord["status"]) => {
    switch (status) {
      case "rewarded":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "active":
        return <Gift className="h-4 w-4 text-primary" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: ReferralRecord["status"]) => {
    switch (status) {
      case "rewarded":
        return "bg-green-100 text-green-800"
      case "active":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: ReferralRecord["status"]) => {
    switch (status) {
      case "rewarded":
        return "Reward Earned"
      case "active":
        return "Plan Active"
      case "pending":
        return "Signup Pending"
      default:
        return "Unknown"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Referral History</CardTitle>
        <CardDescription>Track your referred friends and earned rewards</CardDescription>
      </CardHeader>
      <CardContent>
        {referrals.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-muted-foreground mb-2">No referrals yet</div>
            <p className="text-sm text-muted-foreground">Start sharing your referral link to earn rewards!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {referrals.map((referral) => (
              <div key={referral.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{referral.friendName.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{referral.friendName}</div>
                    <div className="text-sm text-muted-foreground">{referral.friendEmail}</div>
                    <div className="text-xs text-muted-foreground">
                      Joined {new Date(referral.signupDate).toLocaleDateString()}
                    </div>
                    {referral.planType && <div className="text-xs text-primary font-medium">{referral.planType}</div>}
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    {getStatusIcon(referral.status)}
                    <Badge className={getStatusColor(referral.status)}>{getStatusText(referral.status)}</Badge>
                  </div>
                  {referral.reward > 0 && (
                    <div className="text-sm font-semibold text-green-600">+₹{referral.reward}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
