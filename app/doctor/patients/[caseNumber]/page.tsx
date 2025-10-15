"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { PatientDetails } from "@/components/patient-details"
import { QRCodeGenerator } from "@/components/qr-code-generator"
import { NurseCheckins } from "@/components/nurse-checkins"
import { Button } from "@/components/ui/button"
import { storage } from "@/lib/storage"
import type { Patient, ScanHistory } from "@/lib/types"
import { ArrowLeft, Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import { auth } from "@/lib/auth"

export default function PatientDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [user, setUser] = useState(auth.getSession().user)
  const [patient, setPatient] = useState<Patient | null>(null)
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([])

  useEffect(() => {
    const caseNumber = params.caseNumber as string
    const foundPatient = storage.patients.findByCaseNumber(caseNumber)
    setPatient(foundPatient || null)

    if (foundPatient) {
      const history = storage.scanHistory.getByPatient(caseNumber)
      setScanHistory(history.reverse()) // Most recent first
    }
  }, [params.caseNumber])

  const handleDelete = () => {
    if (!patient) return

    if (confirm(`Are you sure you want to delete patient ${patient.fullName}?`)) {
      storage.patients.delete(patient.caseNumber)

      if (user) {
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient Deleted",
          userRole: user.role,
          userId: user.id,
          userName: user.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: patient.caseNumber,
          details: `Deleted patient: ${patient.fullName}`,
        })
      }

      router.push("/doctor")
    }
  }

  if (!patient) {
    return (
      <DashboardLayout requiredRole="doctor">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Patient not found</p>
          <Button asChild className="mt-4">
            <Link href="/doctor">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout requiredRole="doctor">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/doctor" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </Link>

          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href={`/doctor/patients/${patient.caseNumber}/edit`}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Link>
            </Button>
            <Button variant="outline" onClick={handleDelete}>
              <Trash2 className="w-4 h-4 mr-2 text-destructive" />
              Delete
            </Button>
          </div>
        </div>

        <PatientDetails patient={patient} />

        <NurseCheckins scanHistory={scanHistory} />

        <QRCodeGenerator
          data={JSON.stringify(patient)}
          patientName={patient.fullName}
          caseNumber={patient.caseNumber}
        />
      </div>
    </DashboardLayout>
  )
}
