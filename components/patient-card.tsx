"use client"

import type { Patient } from "@/lib/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Edit, Trash2, Calendar, Phone, Mail } from "lucide-react"
import Link from "next/link"

interface PatientCardProps {
  patient: Patient
  onDelete?: (caseNumber: string) => void
}

export function PatientCard({ patient, onDelete }: PatientCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{patient.fullName}</h3>
            <p className="text-sm text-muted-foreground">Case #{patient.caseNumber}</p>
          </div>
          <Badge variant="secondary">{patient.bloodType}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{new Date(patient.dateOfBirth).toLocaleDateString()}</span>
            <span className="mx-1">•</span>
            <span>{patient.gender}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{patient.phone}</span>
          </div>
          {patient.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4" />
              <span className="truncate">{patient.email}</span>
            </div>
          )}
        </div>

        {patient.symptoms.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {patient.symptoms.slice(0, 3).map((symptom) => (
              <Badge key={symptom} variant="outline" className="text-xs">
                {symptom}
              </Badge>
            ))}
            {patient.symptoms.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{patient.symptoms.length - 3} more
              </Badge>
            )}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button asChild size="sm" variant="default" className="flex-1">
            <Link href={`/doctor/patients/${patient.caseNumber}`}>
              <Eye className="w-4 h-4 mr-1" />
              View
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link href={`/doctor/patients/${patient.caseNumber}/edit`}>
              <Edit className="w-4 h-4" />
            </Link>
          </Button>
          {onDelete && (
            <Button size="sm" variant="outline" onClick={() => onDelete(patient.caseNumber)}>
              <Trash2 className="w-4 h-4 text-destructive" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
