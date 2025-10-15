export type UserRole = "doctor" | "nurse" | "admin"

export interface User {
  id: string
  email: string
  password: string // In production, this would be hashed
  fullName: string
  role: UserRole
  createdAt: string
}

export interface Patient {
  caseNumber: string
  fullName: string
  dateOfBirth: string
  bloodType: string
  gender: string
  phone: string
  email: string
  address: string
  medicalHistory: string
  allergies: string
  symptoms: string[]
  prescriptions: Prescription[]
  doctorNotes: string
  voiceNote?: string
  createdBy: string
  createdAt: string
}

export interface Prescription {
  medicineName: string
  dosage: string
  interval: string
  duration: string
}

export interface AuditLog {
  id: string
  action: string
  userRole: UserRole
  userId: string
  userName: string
  timestamp: string
  affectedPatientId?: string
  details?: string
}

export interface ScanHistory {
  id: string
  patientCaseNumber: string
  patientName: string
  scannedBy: string
  scannedAt: string
}
