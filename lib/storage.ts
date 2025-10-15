import type { User, Patient, AuditLog, ScanHistory } from "./types"

// Simulated file storage using localStorage in the browser
// In a real application, this would use actual file system APIs

export const storage = {
  users: {
    getAll: (): User[] => {
      if (typeof window === "undefined") return []
      const data = localStorage.getItem("users")
      return data ? JSON.parse(data) : []
    },
    save: (users: User[]) => {
      if (typeof window === "undefined") return
      localStorage.setItem("users", JSON.stringify(users))
    },
    add: (user: User) => {
      const users = storage.users.getAll()
      users.push(user)
      storage.users.save(users)
    },
    findByEmail: (email: string): User | undefined => {
      return storage.users.getAll().find((u) => u.email === email)
    },
    findById: (id: string): User | undefined => {
      return storage.users.getAll().find((u) => u.id === id)
    },
  },

  patients: {
    getAll: (): Patient[] => {
      if (typeof window === "undefined") return []
      const data = localStorage.getItem("patients")
      return data ? JSON.parse(data) : []
    },
    save: (patients: Patient[]) => {
      if (typeof window === "undefined") return
      localStorage.setItem("patients", JSON.stringify(patients))
    },
    add: (patient: Patient) => {
      const patients = storage.patients.getAll()
      patients.push(patient)
      storage.patients.save(patients)
    },
    findByCaseNumber: (caseNumber: string): Patient | undefined => {
      return storage.patients.getAll().find((p) => p.caseNumber === caseNumber)
    },
    update: (caseNumber: string, updatedPatient: Patient) => {
      const patients = storage.patients.getAll()
      const index = patients.findIndex((p) => p.caseNumber === caseNumber)
      if (index !== -1) {
        patients[index] = updatedPatient
        storage.patients.save(patients)
      }
    },
    delete: (caseNumber: string) => {
      const patients = storage.patients.getAll().filter((p) => p.caseNumber !== caseNumber)
      storage.patients.save(patients)
    },
  },

  logs: {
    getAll: (): AuditLog[] => {
      if (typeof window === "undefined") return []
      const data = localStorage.getItem("audit_logs")
      return data ? JSON.parse(data) : []
    },
    save: (logs: AuditLog[]) => {
      if (typeof window === "undefined") return
      localStorage.setItem("audit_logs", JSON.stringify(logs))
    },
    add: (log: AuditLog) => {
      const logs = storage.logs.getAll()
      logs.push(log)
      storage.logs.save(logs)
    },
  },

  scanHistory: {
    getAll: (): ScanHistory[] => {
      if (typeof window === "undefined") return []
      const data = localStorage.getItem("scan_history")
      return data ? JSON.parse(data) : []
    },
    save: (history: ScanHistory[]) => {
      if (typeof window === "undefined") return
      localStorage.setItem("scan_history", JSON.stringify(history))
    },
    add: (scan: ScanHistory) => {
      const history = storage.scanHistory.getAll()
      history.push(scan)
      storage.scanHistory.save(history)
    },
    getByNurse: (nurseName: string): ScanHistory[] => {
      return storage.scanHistory.getAll().filter((s) => s.scannedBy === nurseName)
    },
    getByPatient: (caseNumber: string): ScanHistory[] => {
      return storage.scanHistory.getAll().filter((s) => s.patientCaseNumber === caseNumber)
    },
  },
}
