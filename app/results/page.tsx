'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatCurrency, formatPercentage, calculateValuation } from "@/lib/valuation";
import ThemeToggle from "@/components/ThemeToggle";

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

interface SurveyData {
  annualIncome: string;
  annualExpenses: string;
  assetsAndCash: string;
  liabilities: string;
  industry: string;
  incomeYear1: string;
  incomeYear2: string;
  incomeYear3: string;
  expectedChanges: string[];
  yearsUntilChange: string;
  newAnnualIncome: string;
  personalAmbitions: string[];
}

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

// Industry options (same as survey)
const INDUSTRIES = [
  "Technology", "Healthcare", "Finance", "Education", "Real Estate",
  "Manufacturing", "Retail", "Consulting", "Legal", "Creative/Arts",
  "Hospitality", "Transportation", "Agriculture", "Energy", "Government",
  "Non-Profit", "Other"
];

// Expected income change options
const INCOME_CHANGES = [
  { id: "college", label: "Starting college or higher education" },
  { id: "job-change", label: "Job change or promotion" },
  { id: "business", label: "Starting a business" },
  { id: "career-transition", label: "Career transition" },
  { id: "retirement", label: "Approaching retirement" },
  { id: "major-event", label: "Major life event" },
  { id: "none", label: "No major changes expected" },
];

// Personal ambition options
const AMBITIONS = [
  { id: "top-10", label: "Reach top 10% of income earners" },
  { id: "top-1", label: "Reach top 1% of income earners" },
  { id: "top-0.1", label: "Reach top 0.1% of income earners" },
  { id: "financial-freedom", label: "Achieve financial freedom" },
  { id: "early-retirement", label: "Early retirement" },
  { id: "financial-stability", label: "Financial stability" },
  { id: "generational-wealth", label: "Build generational wealth" },
  { id: "business", label: "Start or scale a business" },
  { id: "career-mastery", label: "Career mastery and recognition" },
];

export default function Results() {
  const [results, setResults] = useState<ValuationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [originalSurveyData, setOriginalSurveyData] = useState<SurveyData | null>(null);
  const [editableSurveyData, setEditableSurveyData] = useState<SurveyData | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Load results and survey data from localStorage
    const storedResults = localStorage.getItem("valuationResults");
    const storedSurveyData = localStorage.getItem("surveyData");

    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }

    if (storedSurveyData) {
      const surveyData = JSON.parse(storedSurveyData);
      setOriginalSurveyData(surveyData);
      setEditableSurveyData(surveyData);
    }

    setLoading(false);
  }, []);

  /**
   * Format currency input with $ and commas
   */
  const formatCurrencyInput = (value: string): string => {
    const digits = value.replace(/\D/g, "");
    if (!digits) return "";
    const number = parseInt(digits, 10);
    return number.toLocaleString("en-US");
  };

  /**
   * Handle currency input changes
   */
  const handleCurrencyChange = (field: keyof SurveyData, value: string) => {
    if (!editableSurveyData) return;
    const formatted = formatCurrencyInput(value);
    const updated = { ...editableSurveyData, [field]: formatted };
    setEditableSurveyData(updated);

    // Recalculate immediately
    const newResults = calculateValuation(updated);
    setResults(newResults);
  };

  /**
   * Handle text/number input changes
   */
  const handleInputChange = (field: keyof SurveyData, value: string) => {
    if (!editableSurveyData) return;
    const updated = { ...editableSurveyData, [field]: value };
    setEditableSurveyData(updated);

    // Recalculate immediately
    const newResults = calculateValuation(updated);
    setResults(newResults);
  };

  /**
   * Handle checkbox toggle
   */
  const toggleCheckbox = (field: "expectedChanges" | "personalAmbitions", value: string) => {
    if (!editableSurveyData) return;
    const current = editableSurveyData[field];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    const newSurveyData = { ...editableSurveyData, [field]: updated };
    setEditableSurveyData(newSurveyData);

    // Recalculate immediately
    const newResults = calculateValuation(newSurveyData);
    setResults(newResults);
  };

  /**
   * Save changes to localStorage
   * Recalculates valuation before saving to ensure fresh results
   */
  const saveChanges = () => {
    if (!editableSurveyData) return;

    // Recalculate with current data
    const newResults = calculateValuation(editableSurveyData);
    setResults(newResults);

    // Save both survey data and fresh results
    localStorage.setItem("surveyData", JSON.stringify(editableSurveyData));
    localStorage.setItem("valuationResults", JSON.stringify(newResults));
    setOriginalSurveyData(editableSurveyData);
    alert("Changes saved!");
  };

  /**
   * Reset to original values
   */
  const resetToOriginal = () => {
    if (!originalSurveyData) return;
    setEditableSurveyData(originalSurveyData);
    const newResults = calculateValuation(originalSurveyData);
    setResults(newResults);
  };

  // Check if user has income changes
  const hasIncomeChanges = editableSurveyData?.expectedChanges.length > 0 &&
    !editableSurveyData.expectedChanges.every(change => change === "none");

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-white dark:bg-gray-950">
        <ThemeToggle />
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Calculating your IPO worth...</p>
        </div>
      </main>
    );
  }

  if (!results) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-white dark:bg-gray-950">
        <ThemeToggle />
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">No Results Found</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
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
    <main className="min-h-screen py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <ThemeToggle />
      <div className="max-w-4xl mx-auto">

        {/* Hero Section - IPO Worth */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-50 dark:bg-green-900/30 border border-green-100 dark:border-green-800 rounded-full mb-6">
            <span className="text-sm font-medium text-green-700 dark:text-green-300">
              Your Valuation is Ready
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            {formatCurrency(results.ipoWorth)}
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Your Personal IPO Worth
          </p>

          <p className="text-lg text-gray-500 dark:text-gray-400">
            Based on a <span className="font-semibold text-primary-600">{results.peRatio}x</span> P/E ratio
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

          {/* P/E Ratio Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">P/E Ratio</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">{results.peRatio}x</p>
            <p className="text-sm text-primary-600 font-medium">
              {getPERatioDescription(results.peRatio)}
            </p>
          </div>

          {/* Annual Earnings Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Annual Income</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              {formatCurrency(results.earnings)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your total earning power
            </p>
          </div>

          {/* Net Worth Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Net Worth</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">
              {formatCurrency(results.netWorth)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Assets minus liabilities
            </p>
          </div>

        </div>

        {/* Growth Score Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            Growth Score Breakdown
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Your overall growth score is <span className="font-semibold text-primary-600">{results.growthScore}/100</span>,
            which determines your P/E ratio similar to how investors value companies.
          </p>

          <div className="space-y-6">

            {/* Income Growth */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900 dark:text-gray-50">Income Growth</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.incomeGrowth.score, 20)}`}>
                  {results.breakdown.incomeGrowth.score}/20
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.incomeGrowth.score / 20) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                Historical growth rate: {formatPercentage(results.breakdown.incomeGrowth.percentage)}
              </p>
            </div>

            {/* Future Growth */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900 dark:text-gray-50">Future Growth Potential (Primary Factor)</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.futureGrowth.score, 45)}`}>
                  {results.breakdown.futureGrowth.score}/45
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.futureGrowth.score / 45) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                {results.breakdown.futureGrowth.percentage > 0
                  ? `Projected growth: ${formatPercentage(results.breakdown.futureGrowth.percentage)}`
                  : "Stable income trajectory"}
              </p>
            </div>

            {/* Industry */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900 dark:text-gray-50">Industry Multiple</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.industry.score, 12)}`}>
                  {results.breakdown.industry.score}/12
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.industry.score / 12) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                {results.breakdown.industry.name} sector
              </p>
            </div>

            {/* Financial Health */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900 dark:text-gray-50">Financial Health</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.financialHealth.score, 13)}`}>
                  {results.breakdown.financialHealth.score}/13
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.financialHealth.score / 13) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                Savings rate: {results.breakdown.financialHealth.savingsRate.toFixed(1)}% |
                Debt ratio: {results.breakdown.financialHealth.debtRatio.toFixed(1)}%
              </p>
            </div>

            {/* Ambitions */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-900 dark:text-gray-50">Ambition Level</span>
                <span className={`font-semibold ${getScoreColor(results.breakdown.ambitions.score, 10)}`}>
                  {results.breakdown.ambitions.score}/10
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500 transition-all"
                  style={{ width: `${(results.breakdown.ambitions.score / 10) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                {results.breakdown.ambitions.count} ambitions selected
              </p>
            </div>

          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-primary-50 dark:bg-primary-900/30 rounded-lg p-8 border border-primary-100 dark:border-primary-800 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            What This Means
          </h2>
          <div className="space-y-3 text-gray-700 dark:text-gray-200">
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

        {/* Adjust Your Inputs Section */}
        {editableSurveyData && (
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mb-12">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
                Adjust Your Inputs
              </h2>
              <svg
                className={`w-6 h-6 text-gray-600 dark:text-gray-300 transition-transform ${isEditing ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isEditing && (
              <div className="p-6 pt-0 border-t border-gray-200 dark:border-gray-700">
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Edit your responses below to see how changes affect your IPO worth in real-time.
                </p>

                <div className="space-y-6">
                  {/* Financial Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                        Annual Income
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                        <input
                          type="text"
                          value={editableSurveyData.annualIncome}
                          onChange={(e) => handleCurrencyChange("annualIncome", e.target.value)}
                          className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                        Annual Expenses
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                        <input
                          type="text"
                          value={editableSurveyData.annualExpenses}
                          onChange={(e) => handleCurrencyChange("annualExpenses", e.target.value)}
                          className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                        Assets & Cash
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                        <input
                          type="text"
                          value={editableSurveyData.assetsAndCash}
                          onChange={(e) => handleCurrencyChange("assetsAndCash", e.target.value)}
                          className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                        Liabilities
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                        <input
                          type="text"
                          value={editableSurveyData.liabilities}
                          onChange={(e) => handleCurrencyChange("liabilities", e.target.value)}
                          className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                      Industry
                    </label>
                    <select
                      value={editableSurveyData.industry}
                      onChange={(e) => handleInputChange("industry", e.target.value)}
                      className="w-full px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                    >
                      <option value="">Select an industry...</option>
                      {INDUSTRIES.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Income History */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-3">
                      Income History (Last 3 Years)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-gray-600 dark:text-gray-300 mb-1">3 Years Ago</label>
                        <div className="relative">
                          <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                          <input
                            type="text"
                            value={editableSurveyData.incomeYear1}
                            onChange={(e) => handleCurrencyChange("incomeYear1", e.target.value)}
                            className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 dark:text-gray-300 mb-1">2 Years Ago</label>
                        <div className="relative">
                          <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                          <input
                            type="text"
                            value={editableSurveyData.incomeYear2}
                            onChange={(e) => handleCurrencyChange("incomeYear2", e.target.value)}
                            className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 dark:text-gray-300 mb-1">1 Year Ago</label>
                        <div className="relative">
                          <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                          <input
                            type="text"
                            value={editableSurveyData.incomeYear3}
                            onChange={(e) => handleCurrencyChange("incomeYear3", e.target.value)}
                            className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expected Changes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-3">
                      Expected Income Changes
                    </label>
                    <div className="space-y-2">
                      {INCOME_CHANGES.map((change) => (
                        <label
                          key={change.id}
                          className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <input
                            type="checkbox"
                            checked={editableSurveyData.expectedChanges.includes(change.id)}
                            onChange={() => toggleCheckbox("expectedChanges", change.id)}
                            className="h-4 w-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500"
                          />
                          <span className="ml-3 text-sm text-gray-900 dark:text-gray-50">{change.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Conditional Income Change Details */}
                  {hasIncomeChanges && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                          Years Until Change
                        </label>
                        <input
                          type="number"
                          value={editableSurveyData.yearsUntilChange}
                          onChange={(e) => handleInputChange("yearsUntilChange", e.target.value)}
                          min="0"
                          step="0.5"
                          className="w-full px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-2">
                          New Annual Income
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400">$</span>
                          <input
                            type="text"
                            value={editableSurveyData.newAnnualIncome}
                            onChange={(e) => handleCurrencyChange("newAnnualIncome", e.target.value)}
                            className="w-full pl-8 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 dark:focus:ring-offset-gray-950 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Personal Ambitions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-3">
                      Personal Financial Ambitions
                    </label>
                    <div className="space-y-2">
                      {AMBITIONS.map((ambition) => (
                        <label
                          key={ambition.id}
                          className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <input
                            type="checkbox"
                            checked={editableSurveyData.personalAmbitions.includes(ambition.id)}
                            onChange={() => toggleCheckbox("personalAmbitions", ambition.id)}
                            className="h-4 w-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded focus:ring-primary-500"
                          />
                          <span className="ml-3 text-sm text-gray-900 dark:text-gray-50">{ambition.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={saveChanges}
                      className="flex-1 px-6 py-3 bg-primary-500 text-white font-medium rounded-lg
                               shadow-sm hover:bg-primary-600 hover:shadow-md
                               active:bg-primary-700 active:translate-y-px
                               transition-all duration-150"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={resetToOriginal}
                      className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium rounded-lg
                               border border-gray-300 dark:border-gray-600 shadow-sm
                               hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500
                               active:bg-gray-100 dark:active:bg-gray-600 active:translate-y-px
                               transition-all duration-150"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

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
            className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium rounded-lg text-center
                     border border-gray-300 dark:border-gray-600 shadow-sm
                     hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500
                     active:bg-gray-100 dark:active:bg-gray-600 active:translate-y-px
                     transition-all duration-150"
          >
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
