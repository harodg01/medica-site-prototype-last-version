"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, UserCheck, Activity } from "lucide-react"
import type { ScanHistory } from "@/lib/types"

interface NurseCheckinsProps {
  scanHistory: ScanHistory[]
}

export function NurseCheckins({ scanHistory }: NurseCheckinsProps) {
  if (scanHistory.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCheck className="w-5 h-5" />
            Nurse Check-ins
          </CardTitle>
          <CardDescription>Track which nurses have checked on this patient</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No nurse check-ins yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserCheck className="w-5 h-5" />
          Nurse Check-ins
        </CardTitle>
        <CardDescription>
          {scanHistory.length} check-in{scanHistory.length !== 1 ? "s" : ""} recorded
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {scanHistory.map((scan) => (
            <div
              key={scan.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{scan.scannedBy}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(scan.scannedAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <Badge variant="secondary">Checked</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
