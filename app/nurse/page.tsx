"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QrCode, History, Scan, Clock, User } from "lucide-react"
import { QRScanner } from "@/components/qr-scanner"
import { ScannedPatientView } from "@/components/scanned-patient-view"
import { storage } from "@/lib/storage"
import { auth } from "@/lib/auth"
import type { Patient, ScanHistory, User as UserType } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

export default function NurseDashboard() {
  const [showScanner, setShowScanner] = useState(false)
  const [scannedPatient, setScannedPatient] = useState<Patient | null>(null)
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([])
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<UserType | null>(null)

  useEffect(() => {
    const { user: currentUser } = auth.getSession()
    setUser(currentUser)

    if (currentUser) {
      const history = storage.scanHistory.getByNurse(currentUser.fullName)
      setScanHistory(history.reverse()) // Most recent first
    }
  }, [])

  const handleScanSuccess = (decodedText: string) => {
    try {
      console.log("[v0] QR Code decoded text:", decodedText)
      setError(null)

      const qrData = JSON.parse(decodedText)

      if (qrData.type !== "patient" || !qrData.caseNumber) {
        setError("Invalid QR code. Please scan a valid patient QR code.")
        return
      }

      const patientData = storage.patients.findByCaseNumber(qrData.caseNumber)

      if (!patientData) {
        setError("Patient not found. The patient record may have been deleted.")
        return
      }

      console.log("[v0] Found patient data:", patientData.fullName, patientData.caseNumber)

      setScannedPatient(patientData)
      setShowScanner(false)

      // Add to scan history
      if (user) {
        const scanRecord: ScanHistory = {
          id: crypto.randomUUID(),
          patientCaseNumber: patientData.caseNumber,
          patientName: patientData.fullName,
          scannedBy: user.fullName,
          scannedAt: new Date().toISOString(),
        }
        storage.scanHistory.add(scanRecord)
        setScanHistory([scanRecord, ...scanHistory])

        // Add audit log
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient QR Scanned",
          userRole: user.role,
          userId: user.id,
          userName: user.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: patientData.caseNumber,
          details: `Scanned patient: ${patientData.fullName}`,
        })
      }
    } catch (err) {
      console.error("[v0] Error parsing QR code:", err)
      setError("Invalid QR code format. Please scan a valid patient QR code.")
    }
  }

  const handleViewHistoryPatient = (caseNumber: string) => {
    const patient = storage.patients.findByCaseNumber(caseNumber)
    if (patient) {
      setScannedPatient(patient)
    }
  }

  if (scannedPatient) {
    return (
      <DashboardLayout requiredRole="nurse">
        <div className="max-w-4xl mx-auto">
          <ScannedPatientView patient={scannedPatient} onClose={() => setScannedPatient(null)} />
        </div>
      </DashboardLayout>
    )
  }

  if (showScanner) {
    return (
      <DashboardLayout requiredRole="nurse">
        <div className="max-w-4xl mx-auto space-y-4">
          {error && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
              {error}
            </div>
          )}
          <QRScanner onScanSuccess={handleScanSuccess} onClose={() => setShowScanner(false)} />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout requiredRole="nurse">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance">Welcome, Nurse</h2>
          <p className="text-muted-foreground mt-1">Scan patient QR codes to access medical records</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-primary/50 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                Scan Patient QR Code
              </CardTitle>
              <CardDescription>Use your camera to scan a patient's QR code</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setShowScanner(true)} className="w-full" size="lg">
                <Scan className="w-5 h-5 mr-2" />
                Start Scanning
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Scan Statistics
              </CardTitle>
              <CardDescription>Your scanning activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Scans</span>
                <span className="text-2xl font-bold">{scanHistory.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Today</span>
                <span className="text-lg font-semibold">
                  {
                    scanHistory.filter((s) => {
                      const scanDate = new Date(s.scannedAt).toDateString()
                      const today = new Date().toDateString()
                      return scanDate === today
                    }).length
                  }
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5" />
              Recent Scans
            </CardTitle>
            <CardDescription>Previously scanned patients</CardDescription>
          </CardHeader>
          <CardContent>
            {scanHistory.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <QrCode className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No scan history yet. Start by scanning a patient QR code.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {scanHistory.slice(0, 10).map((scan) => (
                  <div
                    key={scan.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{scan.patientName}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(scan.scannedAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{scan.patientCaseNumber}</Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewHistoryPatient(scan.patientCaseNumber)}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
