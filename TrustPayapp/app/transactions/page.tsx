"use client"

import { useState, useMemo } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { TransactionList } from "@/components/transaction-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Search, 
  Filter, 
  Download, 
  ArrowDownLeft, 
  ArrowUpRight,
  Calendar,
  X
} from "lucide-react"
import { transactions } from "@/lib/mock-data"
import type { Transaction } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [methodFilter, setMethodFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateRange, setDateRange] = useState<string>("all")

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      // Search filter
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch = searchQuery === "" || 
        t.customerName?.toLowerCase().includes(searchLower) ||
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)

      // Type filter
      const matchesType = typeFilter === "all" || t.type === typeFilter

      // Method filter
      const matchesMethod = methodFilter === "all" || t.method === methodFilter

      // Status filter
      const matchesStatus = statusFilter === "all" || t.status === statusFilter

      // Date range filter
      let matchesDate = true
      const now = new Date()
      if (dateRange === "today") {
        matchesDate = t.date.toDateString() === now.toDateString()
      } else if (dateRange === "week") {
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)
        matchesDate = t.date >= weekAgo
      } else if (dateRange === "month") {
        const monthAgo = new Date(now)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        matchesDate = t.date >= monthAgo
      } else if (dateRange === "year") {
        const yearAgo = new Date(now)
        yearAgo.setFullYear(yearAgo.getFullYear() - 1)
        matchesDate = t.date >= yearAgo
      }

      return matchesSearch && matchesType && matchesMethod && matchesStatus && matchesDate
    })
  }, [searchQuery, typeFilter, methodFilter, statusFilter, dateRange])

  const stats = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === "income" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0)
    
    const expense = filteredTransactions
      .filter(t => t.type === "expense" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0)

    return {
      total: filteredTransactions.length,
      income,
      expense,
      balance: income - expense
    }
  }, [filteredTransactions])

  const clearFilters = () => {
    setSearchQuery("")
    setTypeFilter("all")
    setMethodFilter("all")
    setStatusFilter("all")
    setDateRange("all")
  }

  const hasActiveFilters = searchQuery || typeFilter !== "all" || methodFilter !== "all" || statusFilter !== "all" || dateRange !== "all"

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <main className="lg:pl-72">
        <div className="p-4 md:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 pt-12 lg:pt-0">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Historique des transactions
              </h1>
              <p className="text-muted-foreground mt-1">
                Consultez et filtrez toutes vos transactions
              </p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Exporter
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">transactions</p>
              </CardContent>
            </Card>
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowDownLeft className="w-4 h-4 text-success" />
                  <p className="text-sm text-muted-foreground">Revenus</p>
                </div>
                <p className="text-xl font-bold text-success">{stats.income.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">FCFA</p>
              </CardContent>
            </Card>
            <Card className="bg-destructive/5 border-destructive/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowUpRight className="w-4 h-4 text-destructive" />
                  <p className="text-sm text-muted-foreground">Dépenses</p>
                </div>
                <p className="text-xl font-bold text-destructive">{stats.expense.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">FCFA</p>
              </CardContent>
            </Card>
            <Card className={cn(
              stats.balance >= 0 ? "bg-primary/5 border-primary/20" : "bg-destructive/5 border-destructive/20"
            )}>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Balance</p>
                <p className={cn(
                  "text-xl font-bold",
                  stats.balance >= 0 ? "text-primary" : "text-destructive"
                )}>
                  {stats.balance.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">FCFA</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher par client, description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-[140px]">
                      <Calendar className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Période" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      <SelectItem value="today">{"Aujourd'hui"}</SelectItem>
                      <SelectItem value="week">7 derniers jours</SelectItem>
                      <SelectItem value="month">30 derniers jours</SelectItem>
                      <SelectItem value="year">Cette année</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous types</SelectItem>
                      <SelectItem value="income">Revenus</SelectItem>
                      <SelectItem value="expense">Dépenses</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={methodFilter} onValueChange={setMethodFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Méthode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes méthodes</SelectItem>
                      <SelectItem value="qr_code">QR Code</SelectItem>
                      <SelectItem value="momo_cash">MoMo Cash</SelectItem>
                      <SelectItem value="cash">Espèces</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[130px]">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous statuts</SelectItem>
                      <SelectItem value="completed">Terminé</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="failed">Échoué</SelectItem>
                    </SelectContent>
                  </Select>

                  {hasActiveFilters && (
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={clearFilters}
                      className="text-muted-foreground"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Active filters badges */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
                  {searchQuery && (
                    <Badge variant="secondary" className="gap-1">
                      Recherche: {searchQuery}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setSearchQuery("")}
                      />
                    </Badge>
                  )}
                  {dateRange !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      {dateRange === "today" && "Aujourd'hui"}
                      {dateRange === "week" && "7 derniers jours"}
                      {dateRange === "month" && "30 derniers jours"}
                      {dateRange === "year" && "Cette année"}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setDateRange("all")}
                      />
                    </Badge>
                  )}
                  {typeFilter !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      {typeFilter === "income" ? "Revenus" : "Dépenses"}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setTypeFilter("all")}
                      />
                    </Badge>
                  )}
                  {methodFilter !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      {methodFilter === "qr_code" && "QR Code"}
                      {methodFilter === "momo_cash" && "MoMo Cash"}
                      {methodFilter === "cash" && "Espèces"}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setMethodFilter("all")}
                      />
                    </Badge>
                  )}
                  {statusFilter !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      {statusFilter === "completed" && "Terminé"}
                      {statusFilter === "pending" && "En attente"}
                      {statusFilter === "failed" && "Échoué"}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setStatusFilter("all")}
                      />
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Transactions List */}
          <TransactionList 
            transactions={filteredTransactions} 
            showTitle={false}
          />

          {filteredTransactions.length === 0 && (
            <Card className="mt-4">
              <CardContent className="p-12 text-center">
                <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Aucune transaction trouvée</h3>
                <p className="text-muted-foreground mb-4">
                  Essayez de modifier vos critères de recherche
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Réinitialiser les filtres
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
