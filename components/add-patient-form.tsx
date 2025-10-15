"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { storage } from "@/lib/storage"
import { auth } from "@/lib/auth"
import type { Patient, Prescription } from "@/lib/types"
import { COMMON_SYMPTOMS, BLOOD_TYPES, GENDERS } from "@/lib/constants"
import { Plus, Trash2, Save } from "lucide-react"
import { VoiceRecorder } from "./voice-recorder"

export function AddPatientForm() {
  const router = useRouter()
  const { user } = auth.getSession()

  // Patient basic info
  const [fullName, setFullName] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [bloodType, setBloodType] = useState("")
  const [gender, setGender] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [medicalHistory, setMedicalHistory] = useState("")
  const [allergies, setAllergies] = useState("")

  // Symptoms
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])

  // Prescriptions
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    { medicineName: "", dosage: "", interval: "", duration: "" },
  ])

  // Notes
  const [doctorNotes, setDoctorNotes] = useState("")

  // Voice recording state
  const [voiceNoteUrl, setVoiceNoteUrl] = useState<string | undefined>(undefined)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms((prev) => (prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]))
  }

  const addPrescription = () => {
    setPrescriptions([...prescriptions, { medicineName: "", dosage: "", interval: "", duration: "" }])
  }

  const removePrescription = (index: number) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index))
  }

  const updatePrescription = (index: number, field: keyof Prescription, value: string) => {
    const updated = [...prescriptions]
    updated[index][field] = value
    setPrescriptions(updated)
  }

  const generateCaseNumber = (): string => {
    const patients = storage.patients.getAll()
    const nextNumber = patients.length + 1
    return `P-${String(nextNumber).padStart(4, "0")}`
  }

  const handleRecordingComplete = (audioBlob: Blob, audioUrl: string) => {
    setVoiceNoteUrl(audioUrl)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!fullName || !dateOfBirth || !bloodType || !gender || !phone) {
        setError("Please fill in all required fields")
        setLoading(false)
        return
      }

      const validPrescriptions = prescriptions.filter((p) => p.medicineName && p.dosage && p.interval && p.duration)

      const caseNumber = generateCaseNumber()

      const newPatient: Patient = {
        caseNumber,
        fullName,
        dateOfBirth,
        bloodType,
        gender,
        phone,
        email,
        address,
        medicalHistory,
        allergies,
        symptoms: selectedSymptoms,
        prescriptions: validPrescriptions,
        doctorNotes,
        voiceNote: voiceNoteUrl,
        createdBy: user?.fullName || "Unknown",
        createdAt: new Date().toISOString(),
      }

      storage.patients.add(newPatient)

      if (user) {
        storage.logs.add({
          id: crypto.randomUUID(),
          action: "Patient Created",
          userRole: user.role,
          userId: user.id,
          userName: user.fullName,
          timestamp: new Date().toISOString(),
          affectedPatientId: caseNumber,
          details: `Created patient: ${fullName}`,
        })
      }

      router.push(`/doctor/patients/${caseNumber}`)
    } catch (err) {
      setError("Failed to create patient. Please try again.")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Enter patient's personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullName"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">
                Date of Birth <span className="text-destructive">*</span>
              </Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodType">
                Blood Type <span className="text-destructive">*</span>
              </Label>
              <Select value={bloodType} onValueChange={setBloodType} required>
                <SelectTrigger id="bloodType">
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">
                Gender <span className="text-destructive">*</span>
              </Label>
              <Select value={gender} onValueChange={setGender} required>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  {GENDERS.map((g) => (
                    <SelectItem key={g} value={g}>
                      {g}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Phone <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="patient@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              placeholder="123 Main Street, City, State, ZIP"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea
              id="medicalHistory"
              placeholder="Previous conditions, surgeries, chronic illnesses..."
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Allergies</Label>
            <Textarea
              id="allergies"
              placeholder="Known allergies to medications, foods, etc."
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Symptoms */}
      <Card>
        <CardHeader>
          <CardTitle>Symptoms</CardTitle>
          <CardDescription>Select all applicable symptoms</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {COMMON_SYMPTOMS.map((symptom) => (
              <div key={symptom} className="flex items-center space-x-2">
                <Checkbox
                  id={symptom}
                  checked={selectedSymptoms.includes(symptom)}
                  onCheckedChange={() => handleSymptomToggle(symptom)}
                />
                <Label htmlFor={symptom} className="text-sm font-normal cursor-pointer">
                  {symptom}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions */}
      <Card>
        <CardHeader>
          <CardTitle>Prescriptions</CardTitle>
          <CardDescription>Add medications and dosage instructions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {prescriptions.map((prescription, index) => (
            <div key={index} className="p-4 border border-border rounded-lg space-y-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">Medicine {index + 1}</h4>
                {prescriptions.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removePrescription(index)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`medicine-${index}`}>Medicine Name</Label>
                  <Input
                    id={`medicine-${index}`}
                    placeholder="e.g., Paracetamol"
                    value={prescription.medicineName}
                    onChange={(e) => updatePrescription(index, "medicineName", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`dosage-${index}`}>Dosage</Label>
                  <Input
                    id={`dosage-${index}`}
                    placeholder="e.g., 500mg"
                    value={prescription.dosage}
                    onChange={(e) => updatePrescription(index, "dosage", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`interval-${index}`}>Time Interval</Label>
                  <Input
                    id={`interval-${index}`}
                    placeholder="e.g., Every 8 hours"
                    value={prescription.interval}
                    onChange={(e) => updatePrescription(index, "interval", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`duration-${index}`}>Duration</Label>
                  <Input
                    id={`duration-${index}`}
                    placeholder="e.g., 7 days"
                    value={prescription.duration}
                    onChange={(e) => updatePrescription(index, "duration", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addPrescription} className="w-full bg-transparent">
            <Plus className="w-4 h-4 mr-2" />
            Add Medicine
          </Button>
        </CardContent>
      </Card>

      {/* Doctor's Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor's Notes</CardTitle>
          <CardDescription>Additional observations and instructions</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Enter your notes, observations, and instructions for the nursing staff..."
            value={doctorNotes}
            onChange={(e) => setDoctorNotes(e.target.value)}
            rows={5}
          />
        </CardContent>
      </Card>

      {/* Voice Recorder */}
      <VoiceRecorder onRecordingComplete={handleRecordingComplete} />

      {error && (
        <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={loading} className="flex-1">
          <Save className="w-4 h-4 mr-2" />
          {loading ? "Creating Patient..." : "Create Patient"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
