"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QrCode, X, Camera, Upload } from "lucide-react"
import { Html5Qrcode } from "html5-qrcode"
import jsQR from "jsqr"

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void
  onClose: () => void
}

export function QRScanner({ onScanSuccess, onClose }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scanMode, setScanMode] = useState<"camera" | "upload">("camera")
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const scannerIdRef = useRef("qr-reader")
  const hasScannedRef = useRef(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scanMode === "camera") {
      startScanning()
    }

    return () => {
      if (scannerRef.current) {
        try {
          const state = scannerRef.current.getState()
          if (state === 2) {
            scannerRef.current
              .stop()
              .then(() => {
                scannerRef.current?.clear()
              })
              .catch(() => {
                console.log("[v0] Scanner cleanup: already stopped")
              })
          }
        } catch (err) {
          console.log("[v0] Scanner cleanup error:", err)
        }
      }
    }
  }, [scanMode])

  const startScanning = async () => {
    try {
      setError(null)
      hasScannedRef.current = false
      const html5QrCode = new Html5Qrcode(scannerIdRef.current)
      scannerRef.current = html5QrCode

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 30,
          qrbox: { width: 300, height: 300 },
          aspectRatio: 1.0,
          disableFlip: false,
        },
        (decodedText) => {
          if (!hasScannedRef.current) {
            hasScannedRef.current = true
            console.log("[v0] QR Code successfully scanned:", decodedText)
            stopScanning()
            onScanSuccess(decodedText)
          }
        },
        (errorMessage) => {
          // Scanning errors are normal, ignore them
        },
      )

      setIsScanning(true)
      console.log("[v0] Scanner started successfully")
    } catch (err) {
      console.error("[v0] Error starting scanner:", err)
      setError("Could not access camera. Please check permissions or try uploading a QR code image.")
    }
  }

  const stopScanning = async () => {
    if (scannerRef.current && isScanning) {
      try {
        const state = scannerRef.current.getState()
        if (state === 2) {
          await scannerRef.current.stop()
          scannerRef.current.clear()
        }
      } catch (err) {
        console.log("[v0] Scanner already stopped or not running")
      } finally {
        setIsScanning(false)
      }
    } else {
      setIsScanning(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      setError(null)
      console.log("[v0] Processing uploaded file:", file.name)

      // Create an image element
      const img = new Image()
      const reader = new FileReader()

      reader.onload = (e) => {
        img.onload = () => {
          // Create canvas to read image data
          const canvas = document.createElement("canvas")
          const ctx = canvas.getContext("2d")
          if (!ctx) {
            setError("Could not process image")
            return
          }

          canvas.width = img.width
          canvas.height = img.height
          ctx.drawImage(img, 0, 0)

          // Get image data
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

          // Scan for QR code using jsQR
          const code = jsQR(imageData.data, imageData.width, imageData.height)

          if (code) {
            console.log("[v0] QR Code found in uploaded image:", code.data)
            onScanSuccess(code.data)
          } else {
            setError("No QR code found in the image. Please try a clearer image.")
          }
        }

        img.src = e.target?.result as string
      }

      reader.readAsDataURL(file)
    } catch (err) {
      console.error("[v0] Error processing uploaded file:", err)
      setError("Error processing image. Please try again.")
    }
  }

  const handleClose = async () => {
    await stopScanning()
    onClose()
  }

  const switchToUpload = async () => {
    await stopScanning()
    setScanMode("upload")
  }

  const switchToCamera = () => {
    setScanMode("camera")
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              Scan Patient QR Code
            </CardTitle>
            <CardDescription>
              {scanMode === "camera"
                ? isScanning
                  ? "Scanning... Point camera at QR code"
                  : "Position the QR code within the frame"
                : "Upload a QR code image from your device"}
            </CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 p-1 bg-muted rounded-lg">
          <Button
            variant={scanMode === "camera" ? "default" : "ghost"}
            className="flex-1"
            onClick={switchToCamera}
            size="sm"
          >
            <Camera className="w-4 h-4 mr-2" />
            Camera
          </Button>
          <Button
            variant={scanMode === "upload" ? "default" : "ghost"}
            className="flex-1"
            onClick={switchToUpload}
            size="sm"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Image
          </Button>
        </div>

        {scanMode === "camera" ? (
          <>
            <div id={scannerIdRef.current} className="w-full rounded-lg overflow-hidden bg-black min-h-[400px]" />

            {isScanning && (
              <div className="flex items-center justify-center gap-2 text-sm text-primary">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="font-medium">Camera Active - Hold QR code steady</span>
              </div>
            )}

            <div className="flex gap-2">
              {!isScanning ? (
                <Button onClick={startScanning} className="flex-1">
                  <Camera className="w-4 h-4 mr-2" />
                  Start Camera
                </Button>
              ) : (
                <Button onClick={stopScanning} variant="outline" className="flex-1 bg-transparent">
                  Stop Scanning
                </Button>
              )}
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Hold the QR code 6-12 inches from the camera in good lighting
            </p>
          </>
        ) : (
          <>
            <div className="border-2 border-dashed border-border rounded-lg p-12 text-center bg-muted/30">
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-4">Upload a QR code image (PNG, JPG, or PDF screenshot)</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button onClick={() => fileInputRef.current?.click()}>
                <Upload className="w-4 h-4 mr-2" />
                Choose File
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Supported formats: PNG, JPG, JPEG. For PDF, take a screenshot of the QR code first.
            </p>
          </>
        )}

        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
            {error}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
