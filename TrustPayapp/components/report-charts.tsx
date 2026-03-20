"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"
import { getMonthlyReport, getYearlyReport, transactions } from "@/lib/mock-data"

const COLORS = ["#8B5A2B", "#D4A574", "#A0522D", "#CD853F", "#DEB887"]

export function RevenueChart() {
  const currentYear = new Date().getFullYear()
  const yearlyData = getYearlyReport(currentYear)
  
  const chartData = yearlyData.monthlyBreakdown.map(month => ({
    name: new Date(month.year, month.month).toLocaleDateString("fr-FR", { month: "short" }),
    revenus: month.totalIncome,
    depenses: month.totalExpense,
    balance: month.balance
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenus vs Dépenses ({currentYear})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5A2B" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8B5A2B" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorDepenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4A574" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4A574" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} />
              <YAxis 
                stroke="#888888" 
                fontSize={12}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                formatter={(value: number) => [`${value.toLocaleString()} FCFA`]}
                contentStyle={{ 
                  backgroundColor: "#fff", 
                  border: "1px solid #e5e5e5",
                  borderRadius: "8px"
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenus" 
                stroke="#8B5A2B" 
                fillOpacity={1} 
                fill="url(#colorRevenus)"
                name="Revenus"
              />
              <Area 
                type="monotone" 
                dataKey="depenses" 
                stroke="#D4A574" 
                fillOpacity={1} 
                fill="url(#colorDepenses)"
                name="Dépenses"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function PaymentMethodsChart() {
  const now = new Date()
  const monthTransactions = transactions.filter(t => 
    t.date.getMonth() === now.getMonth() && 
    t.date.getFullYear() === now.getFullYear() &&
    t.type === "income"
  )

  const methodCounts = {
    qr_code: 0,
    momo_cash: 0,
    cash: 0
  }

  monthTransactions.forEach(t => {
    methodCounts[t.method] += t.amount
  })

  const data = [
    { name: "QR Code", value: methodCounts.qr_code },
    { name: "MoMo Cash", value: methodCounts.momo_cash },
    { name: "Espèces", value: methodCounts.cash }
  ]

  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Méthodes de paiement</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => [`${value.toLocaleString()} FCFA (${((value / total) * 100).toFixed(1)}%)`]}
                contentStyle={{ 
                  backgroundColor: "#fff", 
                  border: "1px solid #e5e5e5",
                  borderRadius: "8px"
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function DailyTransactionsChart() {
  const now = new Date()
  const last7Days = []
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    const dayTransactions = transactions.filter(t => 
      t.date.toDateString() === date.toDateString() && t.type === "income"
    )
    
    last7Days.push({
      name: date.toLocaleDateString("fr-FR", { weekday: "short" }),
      transactions: dayTransactions.length,
      montant: dayTransactions.reduce((sum, t) => sum + t.amount, 0)
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions des 7 derniers jours</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} />
              <YAxis 
                stroke="#888888" 
                fontSize={12}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  name === "montant" ? `${value.toLocaleString()} FCFA` : value,
                  name === "montant" ? "Montant" : "Transactions"
                ]}
                contentStyle={{ 
                  backgroundColor: "#fff", 
                  border: "1px solid #e5e5e5",
                  borderRadius: "8px"
                }}
              />
              <Bar dataKey="montant" fill="#8B5A2B" radius={[4, 4, 0, 0]} name="Montant" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function CategoryBreakdown() {
  const now = new Date()
  const monthTransactions = transactions.filter(t => 
    t.date.getMonth() === now.getMonth() && 
    t.date.getFullYear() === now.getFullYear() &&
    t.type === "income"
  )

  const categoryTotals = new Map<string, number>()
  monthTransactions.forEach(t => {
    categoryTotals.set(t.category, (categoryTotals.get(t.category) || 0) + t.amount)
  })

  const data = Array.from(categoryTotals.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenus par catégorie</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => {
            const maxValue = Math.max(...data.map(d => d.value))
            const percentage = (item.value / maxValue) * 100
            
            return (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-muted-foreground">{item.value.toLocaleString()} FCFA</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: COLORS[index % COLORS.length]
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
