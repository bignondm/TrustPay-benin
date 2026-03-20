"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { StatsCard } from "@/components/stats-card"
import { TransactionList } from "@/components/transaction-list"
import { FinancialScoreCard } from "@/components/financial-score-card"
import { QRCodeDisplay } from "@/components/qr-code-display"
import { RevenueChart, PaymentMethodsChart, DailyTransactionsChart } from "@/components/report-charts"
import { transactions, calculateFinancialScore, getDailyReport, getMonthlyReport } from "@/lib/mock-data"
import { Wallet, TrendingUp, QrCode, Users, ArrowRight, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Dashboard() {
  const today = new Date()
  const dailyReport = getDailyReport(today)
  const monthlyReport = getMonthlyReport(today.getMonth(), today.getFullYear())
  const financialScore = calculateFinancialScore()
  
  const qrPayments = transactions.filter(t => t.method === "qr_code" && t.type === "income").length
  const totalCustomers = new Set(transactions.filter(t => t.customerPhone).map(t => t.customerPhone)).size

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pt-12 lg:pt-0">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Tableau de bord
              </h1>
              <p className="text-muted-foreground mt-1">
                Bienvenue, Grace! Voici un aperçu de votre activité.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full" />
              </Button>
              <Button className="gap-2" asChild>
                <Link href="/payment">
                  <QrCode className="w-4 h-4" />
                  Recevoir un paiement
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Revenus du jour"
              value={`${dailyReport.totalIncome.toLocaleString()} FCFA`}
              change={12.5}
              icon={Wallet}
              variant="success"
            />
            <StatsCard
              title="Revenus du mois"
              value={`${monthlyReport.totalIncome.toLocaleString()} FCFA`}
              change={monthlyReport.growthRate}
              icon={TrendingUp}
              variant="accent"
            />
            <StatsCard
              title="Paiements QR"
              value={qrPayments.toString()}
              change={8.3}
              icon={QrCode}
            />
            <StatsCard
              title="Clients"
              value={totalCustomers.toString()}
              change={5.2}
              icon={Users}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Financial Score - Compact */}
            <div className="lg:col-span-2">
              <FinancialScoreCard score={financialScore} compact />
            </div>
            
            {/* Quick QR Code */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">QR Code rapide</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="w-32 h-32 bg-muted rounded-xl flex items-center justify-center mb-4">
                  <QrCode className="w-16 h-16 text-primary" />
                </div>
                <Button variant="outline" className="w-full gap-2" asChild>
                  <Link href="/payment">
                    Voir le QR Code
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <RevenueChart />
            <DailyTransactionsChart />
          </div>

          {/* Recent Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Transactions récentes</h2>
                <Button variant="ghost" size="sm" className="gap-1" asChild>
                  <Link href="/transactions">
                    Voir tout
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <TransactionList transactions={transactions} showTitle={false} maxItems={5} />
            </div>
            <PaymentMethodsChart />
          </div>
        </div>
      </main>
    </div>
  )
}
