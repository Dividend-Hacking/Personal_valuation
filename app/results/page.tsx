'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatCurrency, formatPercentage } from "@/lib/valuation";

/**
 * Results page displaying IPO Worth calculation
 *
 * Shows:
 * - Main IPO worth valuation
 * - P/E ratio with explanation
 * - Growth score breakdown
 * - Key financial metrics
 * - Comparison insights
 */

interface ValuationResult {
  ipoWorth: number;
  peRatio: number;
  growthScore: number;
  earnings: number;
  netWorth: number;
  breakdown: {
    incomeGrowth: { score: number; percentage: number };
    futureGrowth: { score: number; percentage: number };
    industry: { score: number; name: string };
    financialHealth: { score: number; savingsRate: number; debtRatio: number };
    ambitions: { score: number; count: number };
  };
  metrics: {
    historicalGrowthRate: number;
    projectedGrowthRate: number;
    savingsRate: number;
    netWorthToIncome: number;
  };
}

export default function Results() {
  const [results, setResults] = useState<ValuationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load results from localStorage
    const storedResults = localStorage.getItem("valuationResults");
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Calculating your IPO worth...</p>
        </div>
      </main>
    );
  }

  if (!results) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">No Results Found</h1>
          <p className="text-gray-600 mb-8">
            Please complete the survey first to see your IPO worth calculation.
          </p>
          <Link
            href="/survey"
            className="inline-block px-8 py-4 bg-primary-500 text-white font-medium rounded-lg
                     shadow-sm hover:bg-primary-600 hover:shadow-md
                     active:bg-primary-700 active:translate-y-px
                     transition-all duration-150"
          >
            Take Survey
          </Link>
        </div>
      </main>
    );
  }

  /**
   * Get descriptive text for P/E ratio range
   */
  const getPERatioDescription = (peRatio: number): string => {
    if (peRatio >= 35) return "Exceptional Growth Potential";
    if (peRatio >= 25) return "High Growth Trajectory";
    if (peRatio >= 15) return "Solid Growth Profile";
    if (peRatio >= 10) return "Steady Value";
    return "Stable Foundation";
  };

  /**
   * Get color class for score
   */
  const getScoreColor = (score: number, max: number): string => {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-gray-600";
  };

  return (
    <main className="min-h-screen py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">

        {/* Hero Section - IPO Worth */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-100 rounded-full mb-6">
            <span className="text-sm font-medium text-green-700">
              Your Valuation is Ready
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            {formatCurrency(results.ipoWorth)}
          </h1>

          <p className="text-xl text-gray-600 mb-2">
            Your Personal IPO Worth
          </p>

          <p className="text-lg text-gray-500">
            Based on a <span className="font-semibold text-primary-600">{results.peRatio}x</span> P/E ratio
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

          {/* P/E Ratio Card */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">P/E Ratio</p>
            <p className="text-3xl font-bold text-gray-900 mb-2">{results.peRatio}x</p>
            <p className="text-sm text-primary-600 font-medium">
              {getPERatioDescription(results.peRatio)}
            </p>
          </div>

          {/* Annual Earnings Card */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Annual Income</p>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              {formatCurrency(results.earnings)}
            </p>
            <p className="text-sm text-gray-500">
              Your total earning power
            </p>
          </div>

          {/* Net Worth Card */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Net Worth</p>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              {formatCurrency(results.netWorth)}
            </p>
            <p className="text-sm text-gray-500">
              Assets minus liabilities
            </p>
          </div>

        </div>

        {/* Growth Score Breakdown */}
        <div className="bg-white rounded-lg p-8 border border-gray-200 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Growth Score Breakdown
          </h2>
          <p className="text-gray-600 mb-8">
            Your overall growth score is <span className="font-semibold text-primary-600">{results.growthScore}/100</span>,
            which determines your P/E ratio similar to how investors value companies.
          </p>

          <div className="space-y-6">

            {/* Income Growth */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Income Growth</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.incomeGrowth.score, 30)}`}>
                  {results.breakdown.incomeGrowth.score}/30
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.incomeGrowth.score / 30) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Historical growth rate: {formatPercentage(results.breakdown.incomeGrowth.percentage)}
              </p>
            </div>

            {/* Future Growth */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Future Growth Potential</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.futureGrowth.score, 25)}`}>
                  {results.breakdown.futureGrowth.score}/25
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.futureGrowth.score / 25) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {results.breakdown.futureGrowth.percentage > 0
                  ? `Projected growth: ${formatPercentage(results.breakdown.futureGrowth.percentage)}`
                  : "Stable income trajectory"}
              </p>
            </div>

            {/* Industry */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Industry Multiple</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.industry.score, 15)}`}>
                  {results.breakdown.industry.score}/15
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.industry.score / 15) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {results.breakdown.industry.name} sector
              </p>
            </div>

            {/* Financial Health */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Financial Health</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.financialHealth.score, 15)}`}>
                  {results.breakdown.financialHealth.score}/15
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.financialHealth.score / 15) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Savings rate: {results.breakdown.financialHealth.savingsRate.toFixed(1)}% |
                Debt ratio: {results.breakdown.financialHealth.debtRatio.toFixed(1)}%
              </p>
            </div>

            {/* Ambitions */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900">Ambition Level</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.ambitions.score, 15)}`}>
                  {results.breakdown.ambitions.score}/15
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.ambitions.score / 15) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {results.breakdown.ambitions.count} ambitions selected
              </p>
            </div>

          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-primary-50 rounded-lg p-8 border border-primary-100 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What This Means
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              • Your <strong>IPO Worth of {formatCurrency(results.ipoWorth)}</strong> represents
              how much you&apos;d be valued if you were a publicly traded company.
            </p>
            <p>
              • A <strong>{results.peRatio}x P/E ratio</strong> indicates {getPERatioDescription(results.peRatio).toLowerCase()},
              similar to {results.peRatio >= 25 ? "high-growth tech companies" :
                         results.peRatio >= 15 ? "solid growth companies" :
                         "stable value companies"}.
            </p>
            <p>
              • Your annual income of <strong>{formatCurrency(results.earnings)}</strong> multiplied
              by your P/E ratio determines your total valuation - we value your earning power, not just savings.
            </p>
            {results.metrics.historicalGrowthRate > 10 && (
              <p>
                • Strong historical growth of {formatPercentage(results.metrics.historicalGrowthRate)} shows
                excellent income trajectory.
              </p>
            )}
            {results.metrics.savingsRate >= 20 && (
              <p>
                • Your {results.metrics.savingsRate.toFixed(1)}% savings rate demonstrates
                strong financial discipline.
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/survey"
            className="px-8 py-4 bg-primary-500 text-white font-medium rounded-lg text-center
                     shadow-sm hover:bg-primary-600 hover:shadow-md
                     active:bg-primary-700 active:translate-y-px
                     transition-all duration-150"
          >
            Retake Survey
          </Link>
          <Link
            href="/"
            className="px-8 py-4 bg-white text-gray-700 font-medium rounded-lg text-center
                     border border-gray-300 shadow-sm
                     hover:bg-gray-50 hover:border-gray-400
                     active:bg-gray-100 active:translate-y-px
                     transition-all duration-150"
          >
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
