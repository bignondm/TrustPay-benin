"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { PeriodReports } from "@/components/period-reports"
import { RevenueChart, PaymentMethodsChart, CategoryBreakdown, DailyTransactionsChart } from "@/components/report-charts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getYearlyReport, getMonthlyReport } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, BarChart3, Target, Wallet, PiggyBank } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ReportsPage() {
  const now = new Date()
  const currentYear = now.getFullYear()
  const yearlyReport = getYearlyReport(currentYear)
  const monthlyReport = getMonthlyReport(now.getMonth(), currentYear)

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M FCFA`
    }
    return `${amount.toLocaleString()} FCFA`
  }

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Rapports financiers
            </h1>
            <p className="text-muted-foreground mt-1">
              Analysez vos performances avec des bilans détaillés
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Revenus annuels</p>
                    <p className="text-lg font-bold text-success">{formatCurrency(yearlyReport.totalIncome)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <PiggyBank className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Dépenses annuelles</p>
                    <p className="text-lg font-bold text-destructive">{formatCurrency(yearlyReport.totalExpense)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Marge bénéficiaire</p>
                    <p className="text-lg font-bold text-primary">
                      {((yearlyReport.balance / yearlyReport.totalIncome) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    yearlyReport.growthRate >= 0 ? "bg-success/10" : "bg-destructive/10"
                  )}>
                    {yearlyReport.growthRate >= 0 ? (
                      <TrendingUp className="w-5 h-5 text-success" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Croissance</p>
                    <p className={cn(
                      "text-lg font-bold",
                      yearlyReport.growthRate >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {yearlyReport.growthRate >= 0 ? "+" : ""}{yearlyReport.growthRate.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Period Reports */}
          <div className="mb-8">
            <PeriodReports />
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Analyses graphiques
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChart />
              <DailyTransactionsChart />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PaymentMethodsChart />
              <CategoryBreakdown />
            </div>
          </div>

          {/* Insights */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Insights et tendances</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-muted/50">
                  <h4 className="font-medium mb-2">Meilleur mois</h4>
                  <p className="text-2xl font-bold text-primary">
                    {["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", 
                      "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"][
                      yearlyReport.monthlyBreakdown.reduce((best, month, index, arr) => 
                        month.totalIncome > arr[best].totalIncome ? index : best, 0
                      )
                    ]}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatCurrency(Math.max(...yearlyReport.monthlyBreakdown.map(m => m.totalIncome)))}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <h4 className="font-medium mb-2">Moyenne journalière</h4>
                  <p className="text-2xl font-bold text-success">
                    {formatCurrency(Math.round(monthlyReport.totalIncome / 30))}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Ce mois-ci
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-muted/50">
                  <h4 className="font-medium mb-2">Transactions/jour</h4>
                  <p className="text-2xl font-bold text-accent-foreground">
                    {Math.round(monthlyReport.transactionCount / 30)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    En moyenne ce mois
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
