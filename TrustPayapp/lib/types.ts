export interface Transaction {
  id: string
  amount: number
  type: "income" | "expense"
  method: "qr_code" | "momo_cash" | "cash"
  customerName?: string
  customerPhone?: string
  description: string
  category: string
  date: Date
  status: "completed" | "pending" | "failed"
}

export interface DailyReport {
  date: Date
  totalIncome: number
  totalExpense: number
  balance: number
  transactionCount: number
  transactions: Transaction[]
}

export interface WeeklyReport {
  weekStart: Date
  weekEnd: Date
  totalIncome: number
  totalExpense: number
  balance: number
  transactionCount: number
  dailyBreakdown: DailyReport[]
  topCategories: { category: string; amount: number }[]
}

export interface MonthlyReport {
  month: number
  year: number
  totalIncome: number
  totalExpense: number
  balance: number
  transactionCount: number
  weeklyBreakdown: WeeklyReport[]
  growthRate: number
}

export interface YearlyReport {
  year: number
  totalIncome: number
  totalExpense: number
  balance: number
  transactionCount: number
  monthlyBreakdown: MonthlyReport[]
  averageMonthlyIncome: number
  growthRate: number
}

export interface FinancialScore {
  score: number
  maxScore: number
  level: "Excellent" | "Bon" | "Moyen" | "Faible"
  factors: {
    name: string
    score: number
    maxScore: number
    description: string
  }[]
  recommendations: string[]
  eligibleLoanAmount: number
  lastUpdated: Date
}

export interface Merchant {
  id: string
  businessName: string
  ownerName: string
  phone: string
  email: string
  address: string
  businessType: string
  registrationDate: Date
  qrCode: string
}
