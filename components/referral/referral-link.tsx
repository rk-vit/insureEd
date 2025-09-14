"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Copy, Share2, Check, QrCode } from "lucide-react"

interface ReferralLinkProps {
  referralCode: string
  referralLink: string
}

export function ReferralLink({ referralCode, referralLink }: ReferralLinkProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join InsureEd - Student Insurance",
          text: "Get affordable micro-insurance designed for students. Use my referral link to get started!",
          url: referralLink,
        })
      } catch (err) {
        console.error("Error sharing:", err)
      }
    } else {
      // Fallback to copy
      handleCopy()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Your Referral Link</span>
          <Badge variant="outline">Code: {referralCode}</Badge>
        </CardTitle>
        <CardDescription>Share this link with friends to earn rewards when they sign up</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input value={referralLink} readOnly className="font-mono text-sm" />
          <Button variant="outline" size="icon" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleShare} className="flex-1">
            <Share2 className="h-4 w-4 mr-2" />
            Share Link
          </Button>
          <Button variant="outline" onClick={() => alert("QR Code feature coming soon!")}>
            <QrCode className="h-4 w-4 mr-2" />
            QR Code
          </Button>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">How it works:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Share your unique referral link with friends</li>
            <li>• They sign up using your link</li>
            <li>• You both get rewards when they purchase a plan</li>
            <li>• Earn more rewards as they stay active</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
