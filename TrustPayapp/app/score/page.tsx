"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { FinancialScoreCard } from "@/components/financial-score-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { calculateFinancialScore, transactions, getMonthlyReport } from "@/lib/mock-data"
import { 
  TrendingUp, 
  Award, 
  Building2, 
  CreditCard, 
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Info,
  Banknote,
  Target,
  BarChart3
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function ScorePage() {
  const financialScore = calculateFinancialScore()
  const now = new Date()
  const monthlyReport = getMonthlyReport(now.getMonth(), now.getFullYear())
  
  // Calculate some metrics
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date(now)
    date.setMonth(date.getMonth() - i)
    return getMonthlyReport(date.getMonth(), date.getFullYear())
  }).reverse()

  const avgMonthlyIncome = last6Months.reduce((sum, m) => sum + m.totalIncome, 0) / 6
  const consistencyScore = last6Months.filter(m => m.totalIncome > avgMonthlyIncome * 0.8).length / 6 * 100

  const partnerBanks = [
    { name: "Ecobank", logo: "EB", eligible: financialScore.score >= 60 },
    { name: "BOA Bénin", logo: "BA", eligible: financialScore.score >= 50 },
    { name: "UBA", logo: "UB", eligible: financialScore.score >= 55 },
    { name: "Coris Bank", logo: "CB", eligible: financialScore.score >= 45 },
    { name: "PAPME", logo: "PM", eligible: financialScore.score >= 40 },
  ]

  const eligibleBanks = partnerBanks.filter(b => b.eligible)

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Score Financier
            </h1>
            <p className="text-muted-foreground mt-1">
              Votre profil financier pour accéder aux crédits bancaires
            </p>
          </div>

          {/* Main Score Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <FinancialScoreCard score={financialScore} />
            </div>

            {/* Loan Eligibility */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" />
                  Éligibilité au crédit
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-sm text-muted-foreground mb-2">Montant maximum éligible</p>
                  <p className="text-3xl font-bold text-primary">
                    {financialScore.eligibleLoanAmount.toLocaleString()} FCFA
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Basé sur vos 6 derniers mois d{"'"}activité
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Taux estimé</span>
                    <span className="font-medium">
                      {financialScore.score >= 80 ? "12-15%" : 
                       financialScore.score >= 60 ? "15-18%" : 
                       financialScore.score >= 40 ? "18-22%" : "22-25%"} /an
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Durée suggérée</span>
                    <span className="font-medium">6-24 mois</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Garantie requise</span>
                    <span className="font-medium">
                      {financialScore.score >= 70 ? "Aucune" : "Caution solidaire"}
                    </span>
                  </div>
                </div>

                <Button className="w-full gap-2">
                  Demander un crédit
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {financialScore.factors.map((factor, index) => {
              const percentage = (factor.score / factor.maxScore) * 100
              const icons = [BarChart3, Banknote, Target, CreditCard]
              const Icon = icons[index]
              
              return (
                <Card key={factor.name}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        percentage >= 80 ? "bg-success/10" :
                        percentage >= 60 ? "bg-primary/10" :
                        percentage >= 40 ? "bg-warning/10" : "bg-destructive/10"
                      )}>
                        <Icon className={cn(
                          "w-5 h-5",
                          percentage >= 80 ? "text-success" :
                          percentage >= 60 ? "text-primary" :
                          percentage >= 40 ? "text-warning" : "text-destructive"
                        )} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{factor.name}</p>
                        <p className="text-lg font-bold">{factor.score}/{factor.maxScore}</p>
                      </div>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">{factor.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Partner Banks */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Banques et microfinances partenaires
              </CardTitle>
              <CardDescription>
                Institutions financières qui acceptent votre score PayQR
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {partnerBanks.map((bank) => (
                  <div 
                    key={bank.name}
                    className={cn(
                      "p-4 rounded-xl border-2 text-center transition-all",
                      bank.eligible 
                        ? "bg-success/5 border-success/20" 
                        : "bg-muted/50 border-transparent opacity-60"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center font-bold text-lg",
                      bank.eligible ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                    )}>
                      {bank.logo}
                    </div>
                    <p className="font-medium text-sm">{bank.name}</p>
                    {bank.eligible ? (
                      <Badge className="mt-2 bg-success/10 text-success border-success/20">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Éligible
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="mt-2">
                        <Clock className="w-3 h-3 mr-1" />
                        Non éligible
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-muted/50 flex items-start gap-3">
                <Info className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    Vous êtes éligible auprès de <strong>{eligibleBanks.length}</strong> institutions partenaires. 
                    Améliorez votre score pour accéder à plus d{"'"}options et de meilleurs taux.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How to Improve */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Comment améliorer votre score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Utilisez plus de paiements numériques</h4>
                  <p className="text-sm text-muted-foreground">
                    Encouragez vos clients à payer par QR code ou MoMo Cash plutôt qu{"'"}en espèces.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">Maintenez une activité régulière</h4>
                  <p className="text-sm text-muted-foreground">
                    Des transactions régulières chaque jour montrent la stabilité de votre activité.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Augmentez votre chiffre d{"'"}affaires</h4>
                  <p className="text-sm text-muted-foreground">
                    Un volume de ventes plus élevé améliore votre score de revenus.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">4</span>
                  </div>
                  <h4 className="font-semibold mb-2">Contrôlez vos dépenses</h4>
                  <p className="text-sm text-muted-foreground">
                    Une marge bénéficiaire saine améliore votre score de rentabilité.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">5</span>
                  </div>
                  <h4 className="font-semibold mb-2">Enregistrez toutes vos transactions</h4>
                  <p className="text-sm text-muted-foreground">
                    Plus vous avez d{"'"}historique, plus votre profil est fiable.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-lg font-bold text-primary">6</span>
                  </div>
                  <h4 className="font-semibold mb-2">Fidélisez vos clients</h4>
                  <p className="text-sm text-muted-foreground">
                    Des clients réguliers démontrent la solidité de votre business.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Notice */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Vos données sont protégées</h4>
                  <p className="text-sm text-muted-foreground">
                    Votre score financier et vos données de transaction sont cryptés et partagés uniquement 
                    avec les institutions financières que vous autorisez. Nous ne vendons jamais vos données 
                    à des tiers et respectons les normes de protection des données.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
