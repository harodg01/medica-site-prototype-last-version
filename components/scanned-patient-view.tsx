"use client"

import type { Patient } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { User, Calendar, Phone, Mail, MapPin, Heart, AlertCircle, FileText, Pill, Stethoscope, X } from "lucide-react"
import { VoicePlayer } from "./voice-player"

interface ScannedPatientViewProps {
  patient: Patient
  onClose: () => void
}

export function ScannedPatientView({ patient, onClose }: ScannedPatientViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Patient Information</h2>
        <Button variant="outline" size="sm" onClick={onClose}>
          <X className="w-4 h-4 mr-2" />
          Close
        </Button>
      </div>

      {/* Header Card */}
      <Card className="border-primary/50 shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{patient.fullName}</CardTitle>
              <p className="text-muted-foreground mt-1">Case Number: {patient.caseNumber}</p>
            </div>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {patient.bloodType}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Gender</p>
                <p className="font-medium">{patient.gender}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Date of Birth</p>
                <p className="font-medium">{new Date(patient.dateOfBirth).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{patient.phone}</p>
              </div>
            </div>

            {patient.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{patient.email}</p>
                </div>
              </div>
            )}
          </div>

          {patient.address && (
            <>
              <Separator />
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{patient.address}</p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Medical History */}
      {patient.medicalHistory && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Medical History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{patient.medicalHistory}</p>
          </CardContent>
        </Card>
      )}

      {/* Allergies - Highlighted for nurses */}
      {patient.allergies && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="w-5 h-5" />
              Allergies - Important!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed font-medium text-destructive">{patient.allergies}</p>
          </CardContent>
        </Card>
      )}

      {/* Symptoms */}
      {patient.symptoms.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5" />
              Current Symptoms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {patient.symptoms.map((symptom) => (
                <Badge key={symptom} variant="outline" className="text-sm">
                  {symptom}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Prescriptions - Critical for nurses */}
      {patient.prescriptions.length > 0 && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5" />
              Medication Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {patient.prescriptions.map((prescription, index) => (
              <div key={index} className="p-4 bg-card rounded-lg border space-y-2">
                <h4 className="font-semibold text-lg">{prescription.medicineName}</h4>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dosage:</span>
                    <span className="font-medium">{prescription.dosage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Interval:</span>
                    <span className="font-medium">{prescription.interval}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{prescription.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Doctor's Notes */}
      {patient.doctorNotes && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Doctor's Instructions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{patient.doctorNotes}</p>
          </CardContent>
        </Card>
      )}

      {/* Voice Note - Important for nurses */}
      {patient.voiceNote && <VoicePlayer audioUrl={patient.voiceNote} />}

      {/* Metadata */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Attending Doctor: {patient.createdBy}</p>
            <p>Record Created: {new Date(patient.createdAt).toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
