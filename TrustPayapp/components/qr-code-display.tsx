"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Share2, Copy, Check } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { merchant } from "@/lib/mock-data"

interface QRCodeDisplayProps {
  amount?: number
  reference?: string
}

export function QRCodeDisplay({ amount, reference }: QRCodeDisplayProps) {
  const [copied, setCopied] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Generate QR code pattern
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const size = 200
    canvas.width = size
    canvas.height = size

    // Clear canvas
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, size, size)

    // Generate a simple QR-like pattern
    const moduleSize = 8
    const modules = Math.floor(size / moduleSize)
    
    ctx.fillStyle = "#2d1f14" // Dark brown
    
    // Create QR pattern based on merchant data
    const data = `${merchant.id}|${amount || 0}|${reference || Date.now()}`
    const hash = data.split("").reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    
    // Position detection patterns (corners)
    const drawPositionPattern = (x: number, y: number) => {
      // Outer square
      ctx.fillRect(x * moduleSize, y * moduleSize, 7 * moduleSize, moduleSize)
      ctx.fillRect(x * moduleSize, (y + 6) * moduleSize, 7 * moduleSize, moduleSize)
      ctx.fillRect(x * moduleSize, y * moduleSize, moduleSize, 7 * moduleSize)
      ctx.fillRect((x + 6) * moduleSize, y * moduleSize, moduleSize, 7 * moduleSize)
      // Inner square
      ctx.fillRect((x + 2) * moduleSize, (y + 2) * moduleSize, 3 * moduleSize, 3 * moduleSize)
    }
    
    drawPositionPattern(1, 1)
    drawPositionPattern(modules - 8, 1)
    drawPositionPattern(1, modules - 8)
    
    // Data modules
    for (let i = 9; i < modules - 1; i++) {
      for (let j = 9; j < modules - 1; j++) {
        const val = (hash >> ((i * j) % 32)) & 1
        if (val || (i + j) % 3 === 0) {
          ctx.fillRect(i * moduleSize, j * moduleSize, moduleSize - 1, moduleSize - 1)
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < modules - 8; i += 2) {
      ctx.fillRect(i * moduleSize, 6 * moduleSize, moduleSize, moduleSize)
      ctx.fillRect(6 * moduleSize, i * moduleSize, moduleSize, moduleSize)
    }
  }, [amount, reference])

  const handleCopy = () => {
    navigator.clipboard.writeText(`payqr.bj/${merchant.id}${amount ? `?amount=${amount}` : ""}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const link = document.createElement("a")
    link.download = `qr-code-${reference || "payqr"}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "Mon QR Code PayQR",
        text: `Payez-moi via PayQR: ${amount ? amount.toLocaleString() + " FCFA" : ""}`,
        url: `https://payqr.bj/${merchant.id}`
      })
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-primary/5 border-b">
        <CardTitle className="text-center text-lg">Votre QR Code</CardTitle>
      </CardHeader>
      <CardContent className="p-6 flex flex-col items-center">
        <div className="bg-card p-4 rounded-2xl shadow-inner border-2 border-dashed border-primary/20 mb-4">
          <canvas 
            ref={canvasRef} 
            className="w-48 h-48"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
        
        {amount && (
          <div className="text-center mb-4">
            <p className="text-sm text-muted-foreground">Montant demandé</p>
            <p className="text-2xl font-bold text-primary">{amount.toLocaleString()} FCFA</p>
          </div>
        )}

        <div className="w-full space-y-3">
          <div className="flex items-center gap-2 p-3 bg-muted rounded-xl text-sm">
            <span className="flex-1 truncate font-mono text-muted-foreground">
              payqr.bj/{merchant.id.slice(0, 8)}...
            </span>
            <Button size="sm" variant="ghost" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={handleDownload} className="gap-2">
              <Download className="w-4 h-4" />
              Télécharger
            </Button>
            <Button variant="outline" onClick={handleShare} className="gap-2">
              <Share2 className="w-4 h-4" />
              Partager
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
