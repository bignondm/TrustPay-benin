"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Bell, 
  Shield, 
  Globe, 
  Smartphone, 
  CreditCard,
  Moon,
  Sun,
  Lock,
  HelpCircle,
  FileText,
  LogOut
} from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8 max-w-4xl">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Paramètres
            </h1>
            <p className="text-muted-foreground mt-1">
              Gérez les préférences de votre compte
            </p>
          </div>

          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  Configurez vos préférences de notification
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifications de paiement</Label>
                    <p className="text-sm text-muted-foreground">
                      Recevez une notification pour chaque paiement reçu
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Résumé quotidien</Label>
                    <p className="text-sm text-muted-foreground">
                      Recevez un résumé de vos transactions chaque soir
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Alertes de score</Label>
                    <p className="text-sm text-muted-foreground">
                      Soyez notifié des changements de votre score financier
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notifications SMS</Label>
                    <p className="text-sm text-muted-foreground">
                      Recevez les notifications par SMS
                    </p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* Security */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Sécurité
                </CardTitle>
                <CardDescription>
                  Protégez votre compte
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Authentification à deux facteurs</Label>
                    <p className="text-sm text-muted-foreground">
                      Ajoutez une couche de sécurité supplémentaire
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Verrouillage biométrique</Label>
                    <p className="text-sm text-muted-foreground">
                      Utilisez votre empreinte ou Face ID
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="pt-2">
                  <Button variant="outline" className="gap-2">
                    <Lock className="w-4 h-4" />
                    Changer le mot de passe
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Préférences
                </CardTitle>
                <CardDescription>
                  Personnalisez votre expérience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Langue</Label>
                    <p className="text-sm text-muted-foreground">
                      Choisissez la langue de l{"'"}application
                    </p>
                  </div>
                  <Select defaultValue="fr">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fon">Fon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Devise</Label>
                    <p className="text-sm text-muted-foreground">
                      Devise par défaut pour les transactions
                    </p>
                  </div>
                  <Select defaultValue="xof">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="xof">FCFA (XOF)</SelectItem>
                      <SelectItem value="usd">Dollar (USD)</SelectItem>
                      <SelectItem value="eur">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Thème</Label>
                    <p className="text-sm text-muted-foreground">
                      Apparence de l{"'"}application
                    </p>
                  </div>
                  <Select defaultValue="light">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="w-4 h-4" />
                          Clair
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="w-4 h-4" />
                          Sombre
                        </div>
                      </SelectItem>
                      <SelectItem value="system">Système</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Payment Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Paiements
                </CardTitle>
                <CardDescription>
                  Configurez vos méthodes de paiement
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Confirmation automatique</Label>
                    <p className="text-sm text-muted-foreground">
                      Confirmer automatiquement les paiements reçus
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Montant minimum QR</Label>
                    <p className="text-sm text-muted-foreground">
                      Montant minimum pour les paiements QR
                    </p>
                  </div>
                  <Select defaultValue="500">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Pas de minimum</SelectItem>
                      <SelectItem value="500">500 FCFA</SelectItem>
                      <SelectItem value="1000">1 000 FCFA</SelectItem>
                      <SelectItem value="2000">2 000 FCFA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Help & Legal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  Aide et légal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <HelpCircle className="w-4 h-4" />
                  Centre d{"'"}aide
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <FileText className="w-4 h-4" />
                  Conditions d{"'"}utilisation
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Shield className="w-4 h-4" />
                  Politique de confidentialité
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:text-destructive">
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </Button>
              </CardContent>
            </Card>

            {/* App Info */}
            <div className="text-center text-sm text-muted-foreground py-4">
              <p>PayQR Benin v1.0.0</p>
              <p>© 2024 PayQR Solutions. Tous droits réservés.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
