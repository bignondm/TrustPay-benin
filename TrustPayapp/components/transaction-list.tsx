"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Transaction } from "@/lib/types"
import { ArrowDownLeft, ArrowUpRight, QrCode, Smartphone, Banknote } from "lucide-react"

interface TransactionListProps {
  transactions: Transaction[]
  showTitle?: boolean
  maxItems?: number
}

const methodIcons = {
  qr_code: QrCode,
  momo_cash: Smartphone,
  cash: Banknote
}

const methodLabels = {
  qr_code: "QR Code",
  momo_cash: "MoMo Cash",
  cash: "Espèces"
}

const statusColors = {
  completed: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20"
}

const statusLabels = {
  completed: "Terminé",
  pending: "En attente",
  failed: "Échoué"
}

export function TransactionList({ transactions, showTitle = true, maxItems }: TransactionListProps) {
  const displayTransactions = maxItems ? transactions.slice(0, maxItems) : transactions

  return (
    <Card>
      {showTitle && (
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Transactions récentes</CardTitle>
          <Badge variant="secondary" className="font-normal">
            {transactions.length} total
          </Badge>
        </CardHeader>
      )}
      <CardContent className={cn(!showTitle && "pt-6")}>
        <div className="space-y-3">
          {displayTransactions.map((transaction) => {
            const MethodIcon = methodIcons[transaction.method]
            const isIncome = transaction.type === "income"
            
            return (
              <div
                key={transaction.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  isIncome ? "bg-success/10" : "bg-destructive/10"
                )}>
                  {isIncome ? (
                    <ArrowDownLeft className="w-5 h-5 text-success" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-destructive" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground truncate">
                      {transaction.customerName || transaction.description}
                    </p>
                    <Badge variant="outline" className={statusColors[transaction.status]}>
                      {statusLabels[transaction.status]}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <MethodIcon className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {methodLabels[transaction.method]}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {transaction.date.toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className={cn(
                    "font-semibold",
                    isIncome ? "text-success" : "text-destructive"
                  )}>
                    {isIncome ? "+" : "-"}{transaction.amount.toLocaleString()} FCFA
                  </p>
                  <p className="text-xs text-muted-foreground">{transaction.category}</p>
                </div>
              </div>
            )
          })}

          {displayTransactions.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Aucune transaction trouvée
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
