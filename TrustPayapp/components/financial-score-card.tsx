"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { FinancialScore } from "@/lib/types"
import { TrendingUp, Award, AlertCircle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface FinancialScoreCardProps {
  score: FinancialScore
  compact?: boolean
}

const levelColors = {
  Excellent: "bg-success/10 text-success border-success/20",
  Bon: "bg-primary/10 text-primary border-primary/20",
  Moyen: "bg-warning/10 text-warning border-warning/20",
  Faible: "bg-destructive/10 text-destructive border-destructive/20"
}

const levelIcons = {
  Excellent: Award,
  Bon: CheckCircle2,
  Moyen: AlertCircle,
  Faible: AlertCircle
}

export function FinancialScoreCard({ score, compact = false }: FinancialScoreCardProps) {
  const LevelIcon = levelIcons[score.level]
  const percentage = (score.score / score.maxScore) * 100

  const getScoreColor = () => {
    if (percentage >= 80) return "text-success"
    if (percentage >= 60) return "text-primary"
    if (percentage >= 40) return "text-warning"
    return "text-destructive"
  }

  const getProgressColor = () => {
    if (percentage >= 80) return "bg-success"
    if (percentage >= 60) return "bg-primary"
    if (percentage >= 40) return "bg-warning"
    return "bg-destructive"
  }

  if (compact) {
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center",
                levelColors[score.level]
              )}>
                <span className={cn("text-2xl font-bold", getScoreColor())}>
                  {score.score}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Score Financier</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className={levelColors[score.level]}>
                    <LevelIcon className="w-3 h-3 mr-1" />
                    {score.level}
                  </Badge>
                  <span className="text-xs text-muted-foreground">/ {score.maxScore} pts</span>
                </div>
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-muted-foreground/30" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progression</span>
              <span className={cn("font-medium", getScoreColor())}>{percentage.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-500", getProgressColor())}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Score Financier
          </CardTitle>
          <Badge variant="outline" className={levelColors[score.level]}>
            <LevelIcon className="w-3 h-3 mr-1" />
            {score.level}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Score */}
        <div className="flex items-center justify-center">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-muted"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * percentage) / 100}
                strokeLinecap="round"
                className={getScoreColor()}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-4xl font-bold", getScoreColor())}>
                {score.score}
              </span>
              <span className="text-sm text-muted-foreground">/ {score.maxScore}</span>
            </div>
          </div>
        </div>

        {/* Eligible Loan Amount */}
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
          <p className="text-sm text-muted-foreground mb-1">Montant de prêt éligible</p>
          <p className="text-2xl font-bold text-primary">
            {score.eligibleLoanAmount.toLocaleString()} FCFA
          </p>
        </div>

        {/* Score Factors */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Facteurs de score</h4>
          {score.factors.map((factor) => (
            <div key={factor.name} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{factor.name}</span>
                <span className="font-medium">{factor.score}/{factor.maxScore}</span>
              </div>
              <Progress 
                value={(factor.score / factor.maxScore) * 100} 
                className="h-2"
              />
              <p className="text-xs text-muted-foreground">{factor.description}</p>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        {score.recommendations.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Recommandations</h4>
            {score.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{rec}</span>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center">
          Dernière mise à jour: {score.lastUpdated.toLocaleDateString("fr-FR")}
        </p>
      </CardContent>
    </Card>
  )
}
