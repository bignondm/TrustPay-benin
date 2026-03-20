"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { QRCodeDisplay } from "@/components/qr-code-display"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  QrCode, 
  Smartphone, 
  Banknote, 
  Check, 
  Copy, 
  RefreshCw,
  Plus,
  History,
  TrendingUp,
  ArrowDownLeft
} from "lucide-react"
import { transactions } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const quickAmounts = [1000, 2000, 5000, 10000, 25000, 50000]

export default function PaymentPage() {
  const [amount, setAmount] = useState<number | undefined>(undefined)
  const [customAmount, setCustomAmount] = useState("")
  const [reference, setReference] = useState("")
  const [copied, setCopied] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const recentPayments = transactions
    .filter(t => t.type === "income" && t.status === "completed")
    .slice(0, 5)

  const todayPayments = transactions.filter(t => {
    const today = new Date()
    return t.type === "income" && 
           t.date.toDateString() === today.toDateString() &&
           t.status === "completed"
  })

  const todayTotal = todayPayments.reduce((sum, t) => sum + t.amount, 0)

  const handleQuickAmount = (value: number) => {
    setAmount(value)
    setCustomAmount(value.toString())
  }

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value)
    const numValue = parseInt(value)
    if (!isNaN(numValue) && numValue > 0) {
      setAmount(numValue)
    } else {
      setAmount(undefined)
    }
  }

  const handleCopyMoMo = () => {
    navigator.clipboard.writeText("+229 97 12 34 56")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const refreshQR = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Recevoir un paiement
            </h1>
            <p className="text-muted-foreground mt-1">
              Générez un QR code ou partagez vos coordonnées MoMo Cash
            </p>
          </div>

          {/* Today's Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <ArrowDownLeft className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{"Aujourd'hui"}</p>
                  <p className="text-xl font-bold text-success">{todayTotal.toLocaleString()} FCFA</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <History className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Transactions</p>
                  <p className="text-xl font-bold">{todayPayments.length}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Moyenne</p>
                  <p className="text-xl font-bold">
                    {todayPayments.length > 0 
                      ? Math.round(todayTotal / todayPayments.length).toLocaleString() 
                      : 0} FCFA
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="qr" className="space-y-6">
            <TabsList className="grid grid-cols-3 w-full max-w-md">
              <TabsTrigger value="qr" className="gap-2">
                <QrCode className="w-4 h-4" />
                QR Code
              </TabsTrigger>
              <TabsTrigger value="momo" className="gap-2">
                <Smartphone className="w-4 h-4" />
                MoMo Cash
              </TabsTrigger>
              <TabsTrigger value="manual" className="gap-2">
                <Banknote className="w-4 h-4" />
                Manuel
              </TabsTrigger>
            </TabsList>

            {/* QR Code Tab */}
            <TabsContent value="qr">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* QR Code Generation */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Montant (optionnel)</CardTitle>
                      <CardDescription>
                        Définissez un montant fixe ou laissez le client choisir
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Quick amounts */}
                      <div className="grid grid-cols-3 gap-2">
                        {quickAmounts.map((value) => (
                          <Button
                            key={value}
                            variant={amount === value ? "default" : "outline"}
                            className={cn(
                              "h-auto py-3",
                              amount === value && "ring-2 ring-primary ring-offset-2"
                            )}
                            onClick={() => handleQuickAmount(value)}
                          >
                            {value.toLocaleString()}
                          </Button>
                        ))}
                      </div>

                      {/* Custom amount */}
                      <div className="space-y-2">
                        <Label htmlFor="customAmount">Montant personnalisé (FCFA)</Label>
                        <div className="relative">
                          <Input
                            id="customAmount"
                            type="number"
                            placeholder="Entrez un montant"
                            value={customAmount}
                            onChange={(e) => handleCustomAmount(e.target.value)}
                            className="pr-16"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                            FCFA
                          </span>
                        </div>
                      </div>

                      {/* Reference */}
                      <div className="space-y-2">
                        <Label htmlFor="reference">Référence (optionnel)</Label>
                        <Input
                          id="reference"
                          placeholder="Ex: Facture #123"
                          value={reference}
                          onChange={(e) => setReference(e.target.value)}
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          className="flex-1 gap-2"
                          onClick={() => {
                            setAmount(undefined)
                            setCustomAmount("")
                            setReference("")
                          }}
                        >
                          Réinitialiser
                        </Button>
                        <Button 
                          className="flex-1 gap-2"
                          onClick={refreshQR}
                        >
                          <RefreshCw className="w-4 h-4" />
                          Générer nouveau
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* QR Code Display */}
                <QRCodeDisplay 
                  key={refreshKey}
                  amount={amount} 
                  reference={reference || undefined} 
                />
              </div>
            </TabsContent>

            {/* MoMo Cash Tab */}
            <TabsContent value="momo">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-warning" />
                      </div>
                      <div>
                        <CardTitle>MoMo Cash</CardTitle>
                        <CardDescription>Partagez votre numéro MoMo</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-6 rounded-xl bg-muted/50 text-center">
                      <p className="text-sm text-muted-foreground mb-2">Numéro MoMo</p>
                      <p className="text-3xl font-bold text-foreground">+229 97 12 34 56</p>
                      <p className="text-sm text-muted-foreground mt-2">Grace Ahouandjinou</p>
                    </div>

                    <Button 
                      className="w-full gap-2"
                      onClick={handleCopyMoMo}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copié!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copier le numéro
                        </>
                      )}
                    </Button>

                    <div className="pt-4 border-t space-y-3">
                      <p className="text-sm font-medium">Instructions pour le client:</p>
                      <ol className="text-sm text-muted-foreground space-y-2">
                        <li className="flex gap-2">
                          <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium shrink-0">1</span>
                          Ouvrez votre application MoMo
                        </li>
                        <li className="flex gap-2">
                          <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium shrink-0">2</span>
                          {"Sélectionnez \"Envoyer de l'argent\""}
                        </li>
                        <li className="flex gap-2">
                          <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium shrink-0">3</span>
                          Entrez le numéro ci-dessus
                        </li>
                        <li className="flex gap-2">
                          <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium shrink-0">4</span>
                          Confirmez le paiement
                        </li>
                      </ol>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent MoMo Payments */}
                <Card>
                  <CardHeader>
                    <CardTitle>Paiements MoMo récents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {transactions
                        .filter(t => t.method === "momo_cash" && t.type === "income")
                        .slice(0, 6)
                        .map((transaction) => (
                          <div 
                            key={transaction.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
                          >
                            <div>
                              <p className="font-medium text-sm">{transaction.customerName}</p>
                              <p className="text-xs text-muted-foreground">
                                {transaction.date.toLocaleDateString("fr-FR", {
                                  day: "numeric",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit"
                                })}
                              </p>
                            </div>
                            <p className="font-semibold text-success">
                              +{transaction.amount.toLocaleString()} FCFA
                            </p>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Manual Entry Tab */}
            <TabsContent value="manual">
              <Card className="max-w-lg">
                <CardHeader>
                  <CardTitle>Enregistrer un paiement manuel</CardTitle>
                  <CardDescription>
                    Pour les paiements en espèces ou autres méthodes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="manualAmount">Montant (FCFA)</Label>
                    <Input
                      id="manualAmount"
                      type="number"
                      placeholder="Entrez le montant"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerName">Nom du client</Label>
                    <Input
                      id="customerName"
                      placeholder="Entrez le nom du client"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerPhone">Téléphone (optionnel)</Label>
                    <Input
                      id="customerPhone"
                      placeholder="+229 XX XX XX XX"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      placeholder="Ex: Achat de produits"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Méthode de paiement</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="justify-start gap-2">
                        <Banknote className="w-4 h-4" />
                        Espèces
                      </Button>
                      <Button variant="outline" className="justify-start gap-2">
                        <Plus className="w-4 h-4" />
                        Autre
                      </Button>
                    </div>
                  </div>

                  <Button className="w-full gap-2">
                    <Check className="w-4 h-4" />
                    Enregistrer le paiement
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
