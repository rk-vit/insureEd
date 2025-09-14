import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Star, Crown, Zap } from "lucide-react"

interface RewardTier {
  name: string
  minReferrals: number
  rewardPerReferral: number
  bonusReward: number
  icon: React.ReactNode
  color: string
}

interface RewardTiersProps {
  currentReferrals: number
  currentTier: string
}

export function RewardTiers({ currentReferrals, currentTier }: RewardTiersProps) {
  const tiers: RewardTier[] = [
    {
      name: "Bronze",
      minReferrals: 0,
      rewardPerReferral: 50,
      bonusReward: 0,
      icon: <Star className="h-5 w-5" />,
      color: "text-amber-600",
    },
    {
      name: "Silver",
      minReferrals: 5,
      rewardPerReferral: 75,
      bonusReward: 200,
      icon: <Trophy className="h-5 w-5" />,
      color: "text-gray-600",
    },
    {
      name: "Gold",
      minReferrals: 15,
      rewardPerReferral: 100,
      bonusReward: 500,
      icon: <Crown className="h-5 w-5" />,
      color: "text-yellow-600",
    },
    {
      name: "Platinum",
      minReferrals: 30,
      rewardPerReferral: 150,
      bonusReward: 1000,
      icon: <Zap className="h-5 w-5" />,
      color: "text-purple-600",
    },
  ]

  const getCurrentTierIndex = () => {
    return tiers.findIndex((tier) => tier.name === currentTier)
  }

  const getNextTier = () => {
    const currentIndex = getCurrentTierIndex()
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null
  }

  const nextTier = getNextTier()
  const progressToNext = nextTier ? (currentReferrals / nextTier.minReferrals) * 100 : 100

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reward Tiers</CardTitle>
        <CardDescription>Earn more rewards as you refer more friends</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Progress */}
        {nextTier && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress to {nextTier.name}</span>
              <span>
                {currentReferrals}/{nextTier.minReferrals} referrals
              </span>
            </div>
            <Progress value={Math.min(progressToNext, 100)} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {nextTier.minReferrals - currentReferrals > 0
                ? `${nextTier.minReferrals - currentReferrals} more referrals to unlock ${nextTier.name} tier`
                : "Congratulations! You've reached the highest tier!"}
            </p>
          </div>
        )}

        {/* Tier List */}
        <div className="space-y-3">
          {tiers.map((tier, index) => {
            const isCurrentTier = tier.name === currentTier
            const isUnlocked = currentReferrals >= tier.minReferrals
            const isNextTier = tier.name === nextTier?.name

            return (
              <div
                key={tier.name}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isCurrentTier
                    ? "border-primary bg-primary/5"
                    : isNextTier
                      ? "border-secondary bg-secondary/5"
                      : isUnlocked
                        ? "border-green-200 bg-green-50"
                        : "border-border bg-muted/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`${tier.color} ${isUnlocked ? "opacity-100" : "opacity-50"}`}>{tier.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{tier.name}</h4>
                        {isCurrentTier && <Badge variant="default">Current</Badge>}
                        {isNextTier && <Badge variant="secondary">Next</Badge>}
                        {isUnlocked && !isCurrentTier && !isNextTier && (
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {tier.minReferrals === 0 ? "Starting tier" : `${tier.minReferrals}+ referrals`}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">₹{tier.rewardPerReferral}/referral</div>
                    {tier.bonusReward > 0 && <div className="text-sm text-secondary">+₹{tier.bonusReward} bonus</div>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
