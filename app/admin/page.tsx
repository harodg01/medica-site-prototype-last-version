"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, Activity, Shield, UserCog, Stethoscope } from "lucide-react"
import { storage } from "@/lib/storage"
import type { User, Patient, AuditLog } from "@/lib/types"
import { AdminUsersTable } from "@/components/admin-users-table"
import { AdminPatientsTable } from "@/components/admin-patients-table"
import { AuditLogsTable } from "@/components/audit-logs-table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [patients, setPatients] = useState<Patient[]>([])
  const [logs, setLogs] = useState<AuditLog[]>([])

  const loadData = () => {
    setUsers(storage.users.getAll())
    setPatients(storage.patients.getAll())
    setLogs(storage.logs.getAll().reverse()) // Most recent first
  }

  useEffect(() => {
    loadData()
  }, [])

  const doctors = users.filter((u) => u.role === "doctor")
  const nurses = users.filter((u) => u.role === "nurse")
  const admins = users.filter((u) => u.role === "admin")

  return (
    <DashboardLayout requiredRole="admin">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance">Admin Dashboard</h2>
          <p className="text-muted-foreground mt-1">Full system access and audit logs</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.length}</div>
              <p className="text-xs text-muted-foreground">
                {doctors.length} doctors, {nurses.length} nurses, {admins.length} admins
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{patients.length}</div>
              <p className="text-xs text-muted-foreground">Patient records in system</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Audit Logs</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{logs.length}</div>
              <p className="text-xs text-muted-foreground">System activities logged</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">Active</div>
              <p className="text-xs text-muted-foreground">All systems operational</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Content */}
        <Tabs defaultValue="logs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="logs" className="gap-2">
              <Activity className="w-4 h-4" />
              Audit Logs
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <UserCog className="w-4 h-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="patients" className="gap-2">
              <Stethoscope className="w-4 h-4" />
              Patients
            </TabsTrigger>
          </TabsList>

          <TabsContent value="logs" className="space-y-4">
            <AuditLogsTable logs={logs} />
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <AdminUsersTable users={users} onUpdate={loadData} />
          </TabsContent>

          <TabsContent value="patients" className="space-y-4">
            <AdminPatientsTable patients={patients} onUpdate={loadData} />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
