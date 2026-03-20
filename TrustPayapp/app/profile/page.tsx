"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { merchant, transactions, calculateFinancialScore } from "@/lib/mock-data"
import { 
  User, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Edit2, 
  Camera,
  CheckCircle2,
  TrendingUp,
  QrCode,
  Save
} from "lucide-react"

export default function ProfilePage() {
  const financialScore = calculateFinancialScore()
  const totalTransactions = transactions.length
  const totalIncome = transactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)

  const qrCodePayments = transactions.filter(t => t.method === "qr_code").length
  const momoPayments = transactions.filter(t => t.method === "momo_cash").length

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Profil
            </h1>
            <p className="text-muted-foreground mt-1">
              Gérez les informations de votre entreprise
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="lg:col-span-1">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      <span className="text-3xl font-bold text-primary">
                        {merchant.ownerName.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <h2 className="text-xl font-bold mt-4">{merchant.ownerName}</h2>
                  <p className="text-muted-foreground">{merchant.businessName}</p>
                  
                  <Badge className="mt-3 bg-success/10 text-success border-success/20">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Compte vérifié
                  </Badge>
                </div>

                <div className="mt-6 pt-6 border-t space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Building2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{merchant.businessType}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{merchant.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{merchant.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{merchant.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Membre depuis {merchant.registrationDate.toLocaleDateString("fr-FR", { 
                        month: "long", 
                        year: "numeric" 
                      })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats & Edit Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{financialScore.score}</p>
                    <p className="text-xs text-muted-foreground">Score financier</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-success">F</span>
                    </div>
                    <p className="text-2xl font-bold">{(totalIncome / 1000000).toFixed(1)}M</p>
                    <p className="text-xs text-muted-foreground">Total revenus</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-2">
                      <QrCode className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <p className="text-2xl font-bold">{qrCodePayments}</p>
                    <p className="text-xs text-muted-foreground">Paiements QR</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center mx-auto mb-2">
                      <Phone className="w-5 h-5 text-warning" />
                    </div>
                    <p className="text-2xl font-bold">{momoPayments}</p>
                    <p className="text-xs text-muted-foreground">Paiements MoMo</p>
                  </CardContent>
                </Card>
              </div>

              {/* Edit Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Edit2 className="w-5 h-5 text-primary" />
                    Modifier les informations
                  </CardTitle>
                  <CardDescription>
                    Mettez à jour les informations de votre entreprise
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Nom de l{"'"}entreprise</Label>
                      <Input 
                        id="businessName" 
                        defaultValue={merchant.businessName}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ownerName">Nom du propriétaire</Label>
                      <Input 
                        id="ownerName" 
                        defaultValue={merchant.ownerName}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input 
                        id="phone" 
                        defaultValue={merchant.phone}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email"
                        defaultValue={merchant.email}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address">Adresse</Label>
                      <Input 
                        id="address" 
                        defaultValue={merchant.address}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessType">Type d{"'"}activité</Label>
                      <Input 
                        id="businessType" 
                        defaultValue={merchant.businessType}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="momoNumber">Numéro MoMo</Label>
                      <Input 
                        id="momoNumber" 
                        defaultValue={merchant.phone}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline">Annuler</Button>
                    <Button className="gap-2">
                      <Save className="w-4 h-4" />
                      Enregistrer
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Documents */}
              <Card>
                <CardHeader>
                  <CardTitle>Documents</CardTitle>
                  <CardDescription>
                    Documents d{"'"}identité et justificatifs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border-2 border-dashed border-muted-foreground/20 text-center">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                        <User className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-sm">Carte d{"'"}identité</p>
                      <Badge className="mt-2 bg-success/10 text-success border-success/20">
                        Vérifié
                      </Badge>
                    </div>
                    <div className="p-4 rounded-xl border-2 border-dashed border-muted-foreground/20 text-center">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                        <Building2 className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-sm">Registre de commerce</p>
                      <Badge className="mt-2 bg-success/10 text-success border-success/20">
                        Vérifié
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
