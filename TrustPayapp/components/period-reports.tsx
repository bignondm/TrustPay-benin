"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer
} from "lucide-react"
import { getDailyReport, getWeeklyReport, getMonthlyReport, getYearlyReport } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function PeriodReports() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedWeek, setSelectedWeek] = useState(new Date())
  const [selectedMonth, setSelectedMonth] = useState({ month: new Date().getMonth(), year: new Date().getFullYear() })
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

  const dailyReport = getDailyReport(selectedDate)
  const weekStart = new Date(selectedWeek)
  weekStart.setDate(weekStart.getDate() - weekStart.getDay() + 1)
  const weeklyReport = getWeeklyReport(weekStart)
  const monthlyReport = getMonthlyReport(selectedMonth.month, selectedMonth.year)
  const yearlyReport = getYearlyReport(selectedYear)

  const formatCurrency = (amount: number) => `${amount.toLocaleString()} FCFA`

  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ]

  return (
    <Tabs defaultValue="daily" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <TabsList className="grid grid-cols-4 w-full sm:w-auto">
          <TabsTrigger value="daily">Jour</TabsTrigger>
          <TabsTrigger value="weekly">Semaine</TabsTrigger>
          <TabsTrigger value="monthly">Mois</TabsTrigger>
          <TabsTrigger value="yearly">Année</TabsTrigger>
        </TabsList>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Exporter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Printer className="w-4 h-4" />
            Imprimer
          </Button>
        </div>
      </div>

      {/* Daily Report */}
      <TabsContent value="daily" className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Bilan Journalier</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {selectedDate.toLocaleDateString("fr-FR", { 
                    weekday: "long", 
                    day: "numeric", 
                    month: "long", 
                    year: "numeric" 
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedDate)
                  newDate.setDate(newDate.getDate() - 1)
                  setSelectedDate(newDate)
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedDate)
                  newDate.setDate(newDate.getDate() + 1)
                  setSelectedDate(newDate)
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-success/5 border border-success/10">
                <p className="text-sm text-muted-foreground mb-2">Revenus</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(dailyReport.totalIncome)}</p>
              </div>
              <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/10">
                <p className="text-sm text-muted-foreground mb-2">Dépenses</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(dailyReport.totalExpense)}</p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                dailyReport.balance >= 0 
                  ? "bg-primary/5 border-primary/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Balance</p>
                <p className={cn(
                  "text-2xl font-bold",
                  dailyReport.balance >= 0 ? "text-primary" : "text-destructive"
                )}>
                  {formatCurrency(dailyReport.balance)}
                </p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Nombre de transactions</span>
                <Badge variant="secondary">{dailyReport.transactionCount}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Weekly Report */}
      <TabsContent value="weekly" className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Bilan Hebdomadaire</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {weeklyReport.weekStart.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })} - {weeklyReport.weekEnd.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedWeek)
                  newDate.setDate(newDate.getDate() - 7)
                  setSelectedWeek(newDate)
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  const newDate = new Date(selectedWeek)
                  newDate.setDate(newDate.getDate() + 7)
                  setSelectedWeek(newDate)
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-success/5 border border-success/10">
                <p className="text-sm text-muted-foreground mb-2">Revenus totaux</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(weeklyReport.totalIncome)}</p>
              </div>
              <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/10">
                <p className="text-sm text-muted-foreground mb-2">Dépenses totales</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(weeklyReport.totalExpense)}</p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                weeklyReport.balance >= 0 
                  ? "bg-primary/5 border-primary/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Balance</p>
                <p className={cn(
                  "text-2xl font-bold",
                  weeklyReport.balance >= 0 ? "text-primary" : "text-destructive"
                )}>
                  {formatCurrency(weeklyReport.balance)}
                </p>
              </div>
            </div>
            
            {/* Daily breakdown */}
            <div className="mt-6 pt-6 border-t">
              <h4 className="font-semibold mb-4">Détail par jour</h4>
              <div className="grid grid-cols-7 gap-2">
                {weeklyReport.dailyBreakdown.map((day, index) => (
                  <div 
                    key={index} 
                    className="p-3 rounded-xl bg-muted/50 text-center"
                  >
                    <p className="text-xs text-muted-foreground mb-1">
                      {day.date.toLocaleDateString("fr-FR", { weekday: "short" })}
                    </p>
                    <p className="text-sm font-semibold text-success">
                      +{(day.totalIncome / 1000).toFixed(0)}k
                    </p>
                    <p className="text-xs text-destructive">
                      -{(day.totalExpense / 1000).toFixed(0)}k
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Top categories */}
            {weeklyReport.topCategories.length > 0 && (
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold mb-4">Top catégories</h4>
                <div className="space-y-3">
                  {weeklyReport.topCategories.map((cat, index) => (
                    <div key={cat.category} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <span className="text-sm">{cat.category}</span>
                      </div>
                      <span className="font-medium">{formatCurrency(cat.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Monthly Report */}
      <TabsContent value="monthly" className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Bilan Mensuel</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {monthNames[selectedMonth.month]} {selectedMonth.year}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  if (selectedMonth.month === 0) {
                    setSelectedMonth({ month: 11, year: selectedMonth.year - 1 })
                  } else {
                    setSelectedMonth({ ...selectedMonth, month: selectedMonth.month - 1 })
                  }
                }}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {
                  if (selectedMonth.month === 11) {
                    setSelectedMonth({ month: 0, year: selectedMonth.year + 1 })
                  } else {
                    setSelectedMonth({ ...selectedMonth, month: selectedMonth.month + 1 })
                  }
                }}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-6 rounded-xl bg-success/5 border border-success/10">
                <p className="text-sm text-muted-foreground mb-2">Revenus totaux</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(monthlyReport.totalIncome)}</p>
              </div>
              <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/10">
                <p className="text-sm text-muted-foreground mb-2">Dépenses totales</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(monthlyReport.totalExpense)}</p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                monthlyReport.balance >= 0 
                  ? "bg-primary/5 border-primary/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Balance</p>
                <p className={cn(
                  "text-2xl font-bold",
                  monthlyReport.balance >= 0 ? "text-primary" : "text-destructive"
                )}>
                  {formatCurrency(monthlyReport.balance)}
                </p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                monthlyReport.growthRate >= 0 
                  ? "bg-success/5 border-success/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Croissance</p>
                <div className="flex items-center gap-2">
                  {monthlyReport.growthRate >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                  <p className={cn(
                    "text-2xl font-bold",
                    monthlyReport.growthRate >= 0 ? "text-success" : "text-destructive"
                  )}>
                    {monthlyReport.growthRate >= 0 ? "+" : ""}{monthlyReport.growthRate.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Nombre total de transactions</span>
                <Badge variant="secondary">{monthlyReport.transactionCount}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Yearly Report */}
      <TabsContent value="yearly" className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Bilan Annuel</CardTitle>
                <p className="text-sm text-muted-foreground">Année {selectedYear}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setSelectedYear(selectedYear - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setSelectedYear(selectedYear + 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="p-6 rounded-xl bg-success/5 border border-success/10">
                <p className="text-sm text-muted-foreground mb-2">Revenus totaux</p>
                <p className="text-2xl font-bold text-success">{formatCurrency(yearlyReport.totalIncome)}</p>
              </div>
              <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/10">
                <p className="text-sm text-muted-foreground mb-2">Dépenses totales</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(yearlyReport.totalExpense)}</p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                yearlyReport.balance >= 0 
                  ? "bg-primary/5 border-primary/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Balance annuelle</p>
                <p className={cn(
                  "text-2xl font-bold",
                  yearlyReport.balance >= 0 ? "text-primary" : "text-destructive"
                )}>
                  {formatCurrency(yearlyReport.balance)}
                </p>
              </div>
              <div className="p-6 rounded-xl bg-accent/10 border border-accent/20">
                <p className="text-sm text-muted-foreground mb-2">Moyenne mensuelle</p>
                <p className="text-2xl font-bold text-accent-foreground">{formatCurrency(yearlyReport.averageMonthlyIncome)}</p>
              </div>
              <div className={cn(
                "p-6 rounded-xl border",
                yearlyReport.growthRate >= 0 
                  ? "bg-success/5 border-success/10" 
                  : "bg-destructive/5 border-destructive/10"
              )}>
                <p className="text-sm text-muted-foreground mb-2">Croissance annuelle</p>
                <div className="flex items-center gap-2">
                  {yearlyReport.growthRate >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                  <p className={cn(
                    "text-2xl font-bold",
                    yearlyReport.growthRate >= 0 ? "text-success" : "text-destructive"
                  )}>
                    {yearlyReport.growthRate >= 0 ? "+" : ""}{yearlyReport.growthRate.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Monthly breakdown */}
            <div className="mt-6 pt-6 border-t">
              <h4 className="font-semibold mb-4">Détail par mois</h4>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {yearlyReport.monthlyBreakdown.map((month, index) => (
                  <div 
                    key={index} 
                    className="p-4 rounded-xl bg-muted/50 text-center"
                  >
                    <p className="text-xs text-muted-foreground mb-2">
                      {monthNames[month.month].slice(0, 3)}
                    </p>
                    <p className="text-sm font-semibold text-success">
                      +{(month.totalIncome / 1000000).toFixed(1)}M
                    </p>
                    <p className="text-xs text-destructive">
                      -{(month.totalExpense / 1000000).toFixed(1)}M
                    </p>
                    <div className={cn(
                      "text-xs mt-1 font-medium",
                      month.growthRate >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {month.growthRate >= 0 ? "+" : ""}{month.growthRate.toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Nombre total de transactions</span>
                <Badge variant="secondary">{yearlyReport.transactionCount}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
