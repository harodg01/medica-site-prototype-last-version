"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PatientDetails } from "@/components/patient-details"
import { Button } from "@/components/ui/button"
import { storage } from "@/lib/storage"
import { auth } from "@/lib/auth"
import type { Patient } from "@/lib/types"
import { ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"

export default function AdminPatientDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = auth.getSession()
  const [patient, setPatient] = useState<Patient | null>(null)

  useEffect(() => {
    const caseNumber = params.caseNumber as string
    const foundPatient = storage.patients.findByCaseNumber(caseNumber)
    setPatient(foundPatient || null)
  }, [params.caseNumber])

  const handleDelete = () => {
    if (!patient) return

    if (confirm(`Are you sure you want to delete patient ${patient.fullName}?`)) {
      storage.patients.delete(patient.caseNumber)

      if (user) {
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient Deleted (Admin)",
          userRole: user.role,
          userId: user.id,
          userName: user.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: patient.caseNumber,
          details: `Admin deleted patient: ${patient.fullName}`,
        })
      }

      router.push("/admin")
    }
  }

  if (!patient) {
    return (
      <DashboardLayout requiredRole="admin">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Patient not found</p>
          <Button asChild className="mt-4">
            <Link href="/admin">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout requiredRole="admin">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/admin" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </Link>

          <Button variant="outline" onClick={handleDelete}>
            <Trash2 className="w-4 h-4 mr-2 text-destructive" />
            Delete Patient
          </Button>
        </div>

        <PatientDetails patient={patient} />
      </div>
    </DashboardLayout>
  )
}
