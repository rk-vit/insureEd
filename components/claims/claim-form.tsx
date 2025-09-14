"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileUpload } from "./file-upload"
import { ArrowLeft, Send } from "lucide-react"

interface ClaimFormProps {
  planType: string
  onSubmit: (claimData: any) => void
  onBack: () => void
}

export function ClaimForm({ planType, onSubmit, onBack }: ClaimFormProps) {
  const [formData, setFormData] = useState({
    incidentDate: "",
    description: "",
    amount: "",
    category: "",
  })
  const [files, setFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const getFormConfig = () => {
    switch (planType) {
      case "Arrear Insurance":
        return {
          title: "Arrear Insurance Claim",
          description: "Submit your claim for failed subject coverage",
          categories: ["Re-exam Fee", "Study Materials", "Tuition Support"],
          fileTypes: [".pdf", ".jpg", ".png"],
          fileDescription: "Upload your arrear result, fee receipt, or study material bills",
        }
      case "Small Health Cover":
        return {
          title: "Health Insurance Claim",
          description: "Submit your claim for health-related expenses",
          categories: ["Medical Bills", "Prescription", "Emergency Treatment"],
          fileTypes: [".pdf", ".jpg", ".png"],
          fileDescription: "Upload medical bills, prescriptions, or doctor's reports",
        }
      case "Lost/Damaged Items":
        return {
          title: "Lost/Damaged Items Claim",
          description: "Submit your claim for lost or damaged items",
          categories: ["Electronics", "Books", "Bicycle", "Other"],
          fileTypes: [".pdf", ".jpg", ".png"],
          fileDescription: "Upload photos of damaged items or police report for lost items",
        }
      case "Emergency Fund":
        return {
          title: "Emergency Fund Claim",
          description: "Submit your emergency fund request",
          categories: ["Medical Emergency", "Family Emergency", "Academic Emergency"],
          fileTypes: [".pdf", ".jpg", ".png"],
          fileDescription: "Upload supporting documents for your emergency situation",
        }
      default:
        return {
          title: "Insurance Claim",
          description: "Submit your insurance claim",
          categories: ["General"],
          fileTypes: [".pdf", ".jpg", ".png"],
          fileDescription: "Upload supporting documents",
        }
    }
  }

  const config = getFormConfig()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const claimData = {
      ...formData,
      planType,
      files,
      submittedAt: new Date().toISOString(),
      claimId: `CLM-${Date.now()}`,
    }

    onSubmit(claimData)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{config.title}</CardTitle>
          <CardDescription>{config.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="incidentDate">Incident Date</Label>
                <Input
                  id="incidentDate"
                  type="date"
                  value={formData.incidentDate}
                  onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {config.categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Claim Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the incident and provide any additional details..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <FileUpload
              title="Supporting Documents"
              description={config.fileDescription}
              acceptedTypes={config.fileTypes}
              maxFiles={5}
              onFilesChange={setFiles}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                "Submitting Claim..."
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Claim
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
