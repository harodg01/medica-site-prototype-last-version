"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, QrCode } from "lucide-react"
import QRCodeStyling from "qr-code-styling"

interface QRCodeGeneratorProps {
  data: string
  patientName: string
  caseNumber: string
}

export function QRCodeGenerator({ data, patientName, caseNumber }: QRCodeGeneratorProps) {
  const qrCodeRef = useRef<HTMLDivElement>(null)
  const qrCodeInstanceRef = useRef<QRCodeStyling | null>(null)
  const [isGenerated, setIsGenerated] = useState(false)

  useEffect(() => {
    if (!qrCodeRef.current) return

    const qrData = JSON.stringify({ caseNumber, type: "patient" })

    const qrCode = new QRCodeStyling({
      width: 300,
      height: 300,
      data: qrData,
      margin: 10,
      qrOptions: {
        typeNumber: 0,
        mode: "Byte",
        errorCorrectionLevel: "H",
      },
      imageOptions: {
        hideBackgroundDots: true,
        imageSize: 0.4,
        margin: 5,
      },
      dotsOptions: {
        color: "#0ea5e9",
        type: "rounded",
      },
      backgroundOptions: {
        color: "#ffffff",
      },
      cornersSquareOptions: {
        color: "#0ea5e9",
        type: "extra-rounded",
      },
      cornersDotOptions: {
        color: "#0ea5e9",
        type: "dot",
      },
    })

    qrCodeInstanceRef.current = qrCode
    qrCode.append(qrCodeRef.current)
    setIsGenerated(true)

    return () => {
      if (qrCodeRef.current) {
        qrCodeRef.current.innerHTML = ""
      }
    }
  }, [caseNumber])

  const downloadPNG = () => {
    if (qrCodeInstanceRef.current) {
      qrCodeInstanceRef.current.download({
        name: `patient-qr-${caseNumber}`,
        extension: "png",
      })
    }
  }

  const downloadPDF = async () => {
    if (!qrCodeInstanceRef.current) return

    try {
      const canvas = qrCodeRef.current?.querySelector("canvas")
      if (!canvas) return

      const imgData = canvas.toDataURL("image/png")

      // Dynamically import jsPDF
      const { jsPDF } = await import("jspdf")
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      // Add title
      pdf.setFontSize(20)
      pdf.setFont("helvetica", "bold")
      pdf.text("Patient QR Code", 105, 30, { align: "center" })

      // Add patient info
      pdf.setFontSize(14)
      pdf.setFont("helvetica", "normal")
      pdf.text(patientName, 105, 45, { align: "center" })

      pdf.setFontSize(12)
      pdf.setTextColor(100, 100, 100)
      pdf.text(`Case Number: ${caseNumber}`, 105, 55, { align: "center" })

      // Add QR code image
      pdf.addImage(imgData, "PNG", 55, 70, 100, 100)

      // Add instructions
      pdf.setFontSize(10)
      pdf.setTextColor(100, 100, 100)
      pdf.text("Scan this code with the nurse app to access patient information", 105, 185, { align: "center" })

      // Save PDF
      pdf.save(`patient-qr-${caseNumber}.pdf`)
    } catch (error) {
      console.error("[v0] Error generating PDF:", error)
      alert("Error generating PDF. Please try PNG download instead.")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="w-5 h-5" />
          Patient QR Code
        </CardTitle>
        <CardDescription>Scan this code to access patient information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center p-6 bg-muted/30 rounded-lg">
          <div ref={qrCodeRef} />
        </div>

        {isGenerated && (
          <div className="flex gap-2">
            <Button type="button" onClick={downloadPNG} variant="outline" className="flex-1 bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Download PNG
            </Button>
            <Button type="button" onClick={downloadPDF} variant="outline" className="flex-1 bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
