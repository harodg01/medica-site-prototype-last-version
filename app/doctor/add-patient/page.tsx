"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { AddPatientForm } from "@/components/add-patient-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AddPatientPage() {
  return (
    <DashboardLayout requiredRole="doctor">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <Link
            href="/doctor"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </Link>
          <h2 className="text-3xl font-bold tracking-tight text-balance">Add New Patient</h2>
          <p className="text-muted-foreground mt-1">Create a comprehensive patient record</p>
        </div>

        <AddPatientForm />
      </div>
    </DashboardLayout>
  )
}
