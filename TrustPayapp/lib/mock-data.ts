import type { Transaction, DailyReport, WeeklyReport, MonthlyReport, YearlyReport, FinancialScore, Merchant } from "./types"

// Generate random transactions for the past year
function generateTransactions(): Transaction[] {
  const categories = ["Ventes", "Services", "Produits", "Abonnements", "Fournitures", "Transport", "Autres"]
  const methods: Transaction["method"][] = ["qr_code", "momo_cash", "cash"]
  const transactions: Transaction[] = []
  
  const now = new Date()
  const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())
  
  for (let d = new Date(oneYearAgo); d <= now; d.setDate(d.getDate() + 1)) {
    const dailyTransactions = Math.floor(Math.random() * 8) + 3
    
    for (let i = 0; i < dailyTransactions; i++) {
      const isIncome = Math.random() > 0.3
      transactions.push({
        id: `txn_${d.getTime()}_${i}`,
        amount: isIncome 
          ? Math.floor(Math.random() * 50000) + 5000 
          : Math.floor(Math.random() * 20000) + 1000,
        type: isIncome ? "income" : "expense",
        method: methods[Math.floor(Math.random() * methods.length)],
        customerName: isIncome ? `Client ${Math.floor(Math.random() * 100)}` : undefined,
        customerPhone: isIncome ? `+229 ${Math.floor(Math.random() * 90000000) + 10000000}` : undefined,
        description: isIncome ? "Paiement reçu" : "Dépense",
        category: categories[Math.floor(Math.random() * categories.length)],
        date: new Date(d),
        status: Math.random() > 0.05 ? "completed" : Math.random() > 0.5 ? "pending" : "failed"
      })
    }
  }
  
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime())
}

export const transactions = generateTransactions()

export function getDailyReport(date: Date): DailyReport {
  const dayTransactions = transactions.filter(t => 
    t.date.toDateString() === date.toDateString()
  )
  
  const totalIncome = dayTransactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalExpense = dayTransactions
    .filter(t => t.type === "expense" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  return {
    date,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount: dayTransactions.length,
    transactions: dayTransactions
  }
}

export function getWeeklyReport(weekStart: Date): WeeklyReport {
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)
  
  const dailyBreakdown: DailyReport[] = []
  for (let d = new Date(weekStart); d <= weekEnd; d.setDate(d.getDate() + 1)) {
    dailyBreakdown.push(getDailyReport(new Date(d)))
  }
  
  const totalIncome = dailyBreakdown.reduce((sum, d) => sum + d.totalIncome, 0)
  const totalExpense = dailyBreakdown.reduce((sum, d) => sum + d.totalExpense, 0)
  
  // Calculate top categories
  const categoryTotals = new Map<string, number>()
  dailyBreakdown.forEach(day => {
    day.transactions.filter(t => t.type === "income").forEach(t => {
      categoryTotals.set(t.category, (categoryTotals.get(t.category) || 0) + t.amount)
    })
  })
  
  const topCategories = Array.from(categoryTotals.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)
  
  return {
    weekStart,
    weekEnd,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount: dailyBreakdown.reduce((sum, d) => sum + d.transactionCount, 0),
    dailyBreakdown,
    topCategories
  }
}

export function getMonthlyReport(month: number, year: number): MonthlyReport {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  
  const monthTransactions = transactions.filter(t => 
    t.date.getMonth() === month && t.date.getFullYear() === year
  )
  
  const totalIncome = monthTransactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalExpense = monthTransactions
    .filter(t => t.type === "expense" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  // Previous month for growth calculation
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  const prevMonthTransactions = transactions.filter(t => 
    t.date.getMonth() === prevMonth && t.date.getFullYear() === prevYear
  )
  const prevIncome = prevMonthTransactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const growthRate = prevIncome > 0 ? ((totalIncome - prevIncome) / prevIncome) * 100 : 0
  
  return {
    month,
    year,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount: monthTransactions.length,
    weeklyBreakdown: [],
    growthRate
  }
}

export function getYearlyReport(year: number): YearlyReport {
  const monthlyBreakdown: MonthlyReport[] = []
  for (let m = 0; m < 12; m++) {
    monthlyBreakdown.push(getMonthlyReport(m, year))
  }
  
  const totalIncome = monthlyBreakdown.reduce((sum, m) => sum + m.totalIncome, 0)
  const totalExpense = monthlyBreakdown.reduce((sum, m) => sum + m.totalExpense, 0)
  
  const prevYearReport = {
    totalIncome: transactions
      .filter(t => t.date.getFullYear() === year - 1 && t.type === "income" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0)
  }
  
  const growthRate = prevYearReport.totalIncome > 0 
    ? ((totalIncome - prevYearReport.totalIncome) / prevYearReport.totalIncome) * 100 
    : 0
  
  return {
    year,
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount: monthlyBreakdown.reduce((sum, m) => sum + m.transactionCount, 0),
    monthlyBreakdown,
    averageMonthlyIncome: totalIncome / 12,
    growthRate
  }
}

export function calculateFinancialScore(): FinancialScore {
  const now = new Date()
  const sixMonthsAgo = new Date(now)
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)
  
  const recentTransactions = transactions.filter(t => t.date >= sixMonthsAgo)
  
  const totalIncome = recentTransactions
    .filter(t => t.type === "income" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalExpense = recentTransactions
    .filter(t => t.type === "expense" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)
  
  const avgMonthlyIncome = totalIncome / 6
  const digitalPaymentRatio = recentTransactions
    .filter(t => t.method !== "cash" && t.type === "income")
    .length / recentTransactions.filter(t => t.type === "income").length
  
  const consistencyScore = Math.min(25, Math.floor(recentTransactions.length / 20) * 5)
  const incomeScore = Math.min(25, Math.floor(avgMonthlyIncome / 50000) * 5)
  const profitabilityScore = totalIncome > totalExpense 
    ? Math.min(25, Math.floor(((totalIncome - totalExpense) / totalIncome) * 100 / 4))
    : 0
  const digitalScore = Math.floor(digitalPaymentRatio * 25)
  
  const totalScore = consistencyScore + incomeScore + profitabilityScore + digitalScore
  
  let level: FinancialScore["level"]
  if (totalScore >= 80) level = "Excellent"
  else if (totalScore >= 60) level = "Bon"
  else if (totalScore >= 40) level = "Moyen"
  else level = "Faible"
  
  const eligibleLoanAmount = avgMonthlyIncome * (totalScore / 25)
  
  return {
    score: totalScore,
    maxScore: 100,
    level,
    factors: [
      {
        name: "Régularité des transactions",
        score: consistencyScore,
        maxScore: 25,
        description: "Basé sur le nombre de transactions par mois"
      },
      {
        name: "Volume des revenus",
        score: incomeScore,
        maxScore: 25,
        description: "Basé sur le revenu mensuel moyen"
      },
      {
        name: "Rentabilité",
        score: profitabilityScore,
        maxScore: 25,
        description: "Ratio bénéfice/revenu"
      },
      {
        name: "Paiements numériques",
        score: digitalScore,
        maxScore: 25,
        description: "Proportion de paiements via QR/MoMo"
      }
    ],
    recommendations: [
      totalScore < 80 ? "Augmentez l'utilisation des paiements numériques" : "",
      avgMonthlyIncome < 100000 ? "Travaillez à augmenter votre volume de ventes" : "",
      digitalPaymentRatio < 0.6 ? "Encouragez vos clients à payer par QR code ou MoMo" : "",
      totalExpense / totalIncome > 0.7 ? "Réduisez vos dépenses pour améliorer la rentabilité" : ""
    ].filter(Boolean),
    eligibleLoanAmount,
    lastUpdated: now
  }
}

export const merchant: Merchant = {
  id: "merch_001",
  businessName: "Boutique Mama Grace",
  ownerName: "Grace Ahouandjinou",
  phone: "+229 97 12 34 56",
  email: "grace.boutique@gmail.com",
  address: "Marché Dantokpa, Cotonou, Bénin",
  businessType: "Commerce de détail",
  registrationDate: new Date("2023-06-15"),
  qrCode: "QR_MAMA_GRACE_001"
}
