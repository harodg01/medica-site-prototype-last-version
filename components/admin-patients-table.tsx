"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, FileText, Eye } from "lucide-react"
import { storage } from "@/lib/storage"
import { auth } from "@/lib/auth"
import type { Patient } from "@/lib/types"
import Link from "next/link"

interface AdminPatientsTableProps {
  patients: Patient[]
  onUpdate: () => void
}

export function AdminPatientsTable({ patients, onUpdate }: AdminPatientsTableProps) {
  const { user: currentUser } = auth.getSession()

  const handleDeletePatient = (caseNumber: string, patientName: string) => {
    if (confirm(`Are you sure you want to delete patient ${patientName}?`)) {
      storage.patients.delete(caseNumber)

      // Add audit log
      if (currentUser) {
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient Deleted (Admin)",
          userRole: currentUser.role,
          userId: currentUser.id,
          userName: currentUser.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: caseNumber,
          details: `Admin deleted patient: ${patientName}`,
        })
      }

      onUpdate()
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Patient Records
        </CardTitle>
        <CardDescription>View and manage all patient records</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case Number</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Blood Type</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    No patient records found
                  </TableCell>
                </TableRow>
              ) : (
                patients.map((patient) => (
                  <TableRow key={patient.caseNumber}>
                    <TableCell className="font-mono font-medium">{patient.caseNumber}</TableCell>
                    <TableCell className="font-medium">{patient.fullName}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{patient.bloodType}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{patient.createdBy}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(patient.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/admin/patients/${patient.caseNumber}`}>
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeletePatient(patient.caseNumber, patient.fullName)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
