/**
 * IPO Worth Valuation Engine
 *
 * Calculates a personalized P/E ratio based on growth potential,
 * financial health, industry, and ambitions - similar to how
 * investors value companies using DCF models.
 *
 * The P/E ratio is then multiplied by "earnings" (income - expenses)
 * to determine the user's "IPO Worth" or market valuation.
 */

// Type definitions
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

/**
 * Parse currency string to number
 * Removes commas and converts to float
 */
function parseCurrency(value: string): number {
  if (!value) return 0;
  return parseFloat(value.replace(/,/g, "")) || 0;
}

/**
 * Calculate Compound Annual Growth Rate (CAGR)
 */
function calculateCAGR(startValue: number, endValue: number, years: number): number {
  if (startValue <= 0 || endValue <= 0 || years <= 0) return 0;
  return (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
}

/**
 * Calculate income growth score (0-30 points)
 * Based on historical 3-year income growth rate
 */
function calculateIncomeGrowthScore(
  incomeYear1: number,
  incomeYear2: number,
  incomeYear3: number,
  currentIncome: number
): { score: number; percentage: number } {
  // Calculate 3-year CAGR
  const cagr = calculateCAGR(incomeYear1, currentIncome, 3);

  let score = 0;
  if (cagr >= 30) score = 30;
  else if (cagr >= 15) score = 25;
  else if (cagr >= 5) score = 15;
  else if (cagr >= 0) score = 5;
  else score = 0; // Negative growth

  return { score, percentage: cagr };
}

/**
 * Calculate future growth potential score (0-25 points)
 * Based on expected income changes
 */
function calculateFutureGrowthScore(
  currentIncome: number,
  newIncome: number,
  hasChanges: boolean
): { score: number; percentage: number } {
  if (!hasChanges || newIncome <= 0) {
    return { score: 10, percentage: 0 }; // Baseline for stability
  }

  const growthPercentage = ((newIncome - currentIncome) / currentIncome) * 100;

  let score = 0;
  if (growthPercentage >= 50) score = 25;
  else if (growthPercentage >= 20) score = 15;
  else if (growthPercentage > 0) score = 5;
  else score = 0; // Negative growth expected

  return { score, percentage: growthPercentage };
}

/**
 * Calculate industry score (0-15 points)
 * Different industries have different typical P/E ratios
 */
function calculateIndustryScore(industry: string): { score: number; name: string } {
  const highGrowthIndustries = ["Technology", "Finance", "Consulting"];
  const mediumGrowthIndustries = ["Healthcare", "Real Estate", "Legal", "Energy"];

  let score = 8; // Default

  if (highGrowthIndustries.includes(industry)) {
    score = 15;
  } else if (mediumGrowthIndustries.includes(industry)) {
    score = 12;
  }

  return { score, name: industry };
}

/**
 * Calculate financial health score (0-15 points)
 * Based on net worth, savings rate, and debt ratio
 */
function calculateFinancialHealthScore(
  income: number,
  expenses: number,
  assets: number,
  liabilities: number
): { score: number; savingsRate: number; debtRatio: number } {
  // Calculate key metrics
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  const netWorth = assets - liabilities;
  const debtRatio = assets > 0 ? (liabilities / assets) * 100 : 0;

  let score = 0;

  // Savings rate component (0-7 points)
  if (savingsRate >= 30) score += 7;
  else if (savingsRate >= 20) score += 5;
  else if (savingsRate >= 10) score += 3;
  else if (savingsRate >= 0) score += 1;

  // Debt ratio component (0-5 points)
  if (debtRatio <= 20) score += 5;
  else if (debtRatio <= 40) score += 4;
  else if (debtRatio <= 60) score += 2;
  else if (debtRatio <= 80) score += 1;

  // Net worth component (0-3 points)
  if (netWorth > income * 5) score += 3;
  else if (netWorth > income * 2) score += 2;
  else if (netWorth > 0) score += 1;

  return { score, savingsRate, debtRatio };
}

/**
 * Calculate ambitions score (0-15 points)
 * More ambitious goals indicate higher growth mindset
 */
function calculateAmbitionsScore(ambitions: string[]): { score: number; count: number } {
  let score = 0;

  // High-value ambitions
  if (ambitions.includes("top-0.1")) score += 5;
  if (ambitions.includes("top-1")) score += 4;
  if (ambitions.includes("top-10")) score += 3;

  // Growth ambitions
  if (ambitions.includes("business")) score += 3;
  if (ambitions.includes("generational-wealth")) score += 2;
  if (ambitions.includes("financial-freedom")) score += 2;
  if (ambitions.includes("career-mastery")) score += 2;

  // Stability ambitions
  if (ambitions.includes("financial-stability")) score += 1;
  if (ambitions.includes("early-retirement")) score += 1;

  // Cap at 15 points
  score = Math.min(score, 15);

  return { score, count: ambitions.length };
}

/**
 * Convert growth score to P/E ratio
 * Score range: 0-100
 * P/E range: 5x to 50x
 */
function calculatePERatio(growthScore: number): number {
  // Normalize score to 0-1
  const normalizedScore = Math.max(0, Math.min(100, growthScore)) / 100;

  // Map to P/E range using exponential curve for more realistic distribution
  // Low scores get lower P/E, high scores get much higher P/E
  const minPE = 5;
  const maxPE = 50;

  // Use exponential curve to favor higher scores
  const peRatio = minPE + (maxPE - minPE) * Math.pow(normalizedScore, 1.5);

  return Math.round(peRatio * 10) / 10; // Round to 1 decimal
}

/**
 * Main valuation calculation function
 * Takes survey data and returns complete valuation result
 */
export function calculateValuation(data: SurveyData): ValuationResult {
  // Parse all currency values
  const annualIncome = parseCurrency(data.annualIncome);
  const annualExpenses = parseCurrency(data.annualExpenses);
  const assetsAndCash = parseCurrency(data.assetsAndCash);
  const liabilities = parseCurrency(data.liabilities);
  const incomeYear1 = parseCurrency(data.incomeYear1);
  const incomeYear2 = parseCurrency(data.incomeYear2);
  const incomeYear3 = parseCurrency(data.incomeYear3);
  const newAnnualIncome = parseCurrency(data.newAnnualIncome);

  // Check if user has income changes
  const hasIncomeChanges = data.expectedChanges.length > 0 &&
    !data.expectedChanges.every(change => change === "none");

  // Calculate each component of the growth score
  const incomeGrowth = calculateIncomeGrowthScore(
    incomeYear1,
    incomeYear2,
    incomeYear3,
    annualIncome
  );

  const futureGrowth = calculateFutureGrowthScore(
    annualIncome,
    newAnnualIncome,
    hasIncomeChanges
  );

  const industry = calculateIndustryScore(data.industry);

  const financialHealth = calculateFinancialHealthScore(
    annualIncome,
    annualExpenses,
    assetsAndCash,
    liabilities
  );

  const ambitions = calculateAmbitionsScore(data.personalAmbitions);

  // Calculate total growth score (0-100)
  const growthScore =
    incomeGrowth.score +
    futureGrowth.score +
    industry.score +
    financialHealth.score +
    ambitions.score;

  // Convert growth score to P/E ratio
  const peRatio = calculatePERatio(growthScore);

  // Calculate "earnings" - using total annual income instead of free cash flow
  // This values the person's earning power, not just current savings
  const earnings = annualIncome;

  // Calculate IPO Worth
  const ipoWorth = earnings * peRatio;

  // Calculate net worth
  const netWorth = assetsAndCash - liabilities;

  // Additional metrics
  const metrics = {
    historicalGrowthRate: incomeGrowth.percentage,
    projectedGrowthRate: futureGrowth.percentage,
    savingsRate: financialHealth.savingsRate,
    netWorthToIncome: annualIncome > 0 ? netWorth / annualIncome : 0,
  };

  return {
    ipoWorth,
    peRatio,
    growthScore,
    earnings,
    netWorth,
    breakdown: {
      incomeGrowth,
      futureGrowth,
      industry,
      financialHealth,
      ambitions,
    },
    metrics,
  };
}

/**
 * Format number as currency
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format number as percentage
 */
export function formatPercentage(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}
