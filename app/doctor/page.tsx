"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Plus, FileText, Calendar } from "lucide-react"
import { storage } from "@/lib/storage"
import { auth } from "@/lib/auth"
import type { Patient } from "@/lib/types"
import { PatientCard } from "@/components/patient-card"
import Link from "next/link"

export default function DoctorDashboard() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [userName, setUserName] = useState<string>("")

  useEffect(() => {
    const { user } = auth.getSession()
    if (user) {
      setUserName(user.fullName)
      const allPatients = storage.patients.getAll()
      const myPatients = allPatients.filter((p) => p.createdBy === user.fullName)
      setPatients(myPatients)
    }
  }, []) // Empty dependency array - only run once on mount

  const thisWeekPatients = patients.filter((p) => {
    const created = new Date(p.createdAt)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return created >= weekAgo
  })

  const handleDelete = (caseNumber: string) => {
    if (confirm("Are you sure you want to delete this patient record?")) {
      storage.patients.delete(caseNumber)

      // Add audit log
      const { user } = auth.getSession()
      if (user) {
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient Deleted",
          userRole: user.role,
          userId: user.id,
          userName: user.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: caseNumber,
        })
      }

      setPatients(patients.filter((p) => p.caseNumber !== caseNumber))
    }
  }

  return (
    <DashboardLayout requiredRole="doctor">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-balance">Welcome, Doctor</h2>
            <p className="text-muted-foreground mt-1">Manage your patients and medical records</p>
          </div>
          <Button asChild size="lg">
            <Link href="/doctor/add-patient">
              <Plus className="w-5 h-5 mr-2" />
              Add Patient
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground">
                {patients.length === 0 ? "No patients yet" : "Active patient records"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{thisWeekPatients.length}</div>
              <p className="text-xs text-muted-foreground">New patients this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full" size="sm">
                <Link href="/doctor/add-patient">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Patient
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>My Patients</CardTitle>
            <CardDescription>All patient records you've created</CardDescription>
          </CardHeader>
          <CardContent>
            {patients.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="mb-4">No patients yet. Click "Add Patient" to get started.</p>
                <Button asChild>
                  <Link href="/doctor/add-patient">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Patient
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {patients.map((patient) => (
                  <PatientCard key={patient.caseNumber} patient={patient} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
