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
  basePE: number;
  growthMultiplier: number;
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
 * Calculate income growth score (0-20 points)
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
  if (cagr >= 30) score = 20;
  else if (cagr >= 15) score = 16;
  else if (cagr >= 5) score = 10;
  else if (cagr >= 0) score = 3;
  else score = 0; // Negative growth

  return { score, percentage: cagr };
}

/**
 * Calculate future growth potential score (0-45 points)
 * Based on expected income changes - DOMINANT FACTOR in valuation
 */
function calculateFutureGrowthScore(
  currentIncome: number,
  newIncome: number,
  hasChanges: boolean
): { score: number; percentage: number } {
  if (!hasChanges || newIncome <= 0) {
    return { score: 20, percentage: 0 }; // Baseline for stability - higher to reward consistency
  }

  const growthPercentage = ((newIncome - currentIncome) / currentIncome) * 100;

  let score = 0;
  if (growthPercentage >= 100) score = 45; // Doubling or more income
  else if (growthPercentage >= 50) score = 38;
  else if (growthPercentage >= 30) score = 30;
  else if (growthPercentage >= 20) score = 25;
  else if (growthPercentage > 0) score = 15;
  else score = 5; // Negative growth expected

  return { score, percentage: growthPercentage };
}

/**
 * Calculate industry score (0-12 points)
 * Different industries have different typical P/E ratios
 */
function calculateIndustryScore(industry: string): { score: number; name: string } {
  const highGrowthIndustries = ["Technology", "Finance", "Consulting"];
  const mediumGrowthIndustries = ["Healthcare", "Real Estate", "Legal", "Energy"];

  let score = 6; // Default

  if (highGrowthIndustries.includes(industry)) {
    score = 12;
  } else if (mediumGrowthIndustries.includes(industry)) {
    score = 9;
  }

  return { score, name: industry };
}

/**
 * Calculate financial health score (0-13 points)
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

  // Savings rate component (0-6 points)
  if (savingsRate >= 30) score += 6;
  else if (savingsRate >= 20) score += 4;
  else if (savingsRate >= 10) score += 2;
  else if (savingsRate >= 0) score += 1;

  // Debt ratio component (0-4 points)
  if (debtRatio <= 20) score += 4;
  else if (debtRatio <= 40) score += 3;
  else if (debtRatio <= 60) score += 2;
  else if (debtRatio <= 80) score += 1;

  // Net worth component (0-3 points)
  if (netWorth > income * 5) score += 3;
  else if (netWorth > income * 2) score += 2;
  else if (netWorth > 0) score += 1;

  return { score, savingsRate, debtRatio };
}

/**
 * Calculate ambitions score (0-10 points)
 * More ambitious goals indicate higher growth mindset
 */
function calculateAmbitionsScore(ambitions: string[]): { score: number; count: number } {
  let score = 0;

  // High-value ambitions
  if (ambitions.includes("top-0.1")) score += 3;
  if (ambitions.includes("top-1")) score += 2.5;
  if (ambitions.includes("top-10")) score += 2;

  // Growth ambitions
  if (ambitions.includes("business")) score += 2;
  if (ambitions.includes("generational-wealth")) score += 1.5;
  if (ambitions.includes("financial-freedom")) score += 1.5;
  if (ambitions.includes("career-mastery")) score += 1;

  // Stability ambitions
  if (ambitions.includes("financial-stability")) score += 0.5;
  if (ambitions.includes("early-retirement")) score += 0.5;

  // Cap at 10 points
  score = Math.min(score, 10);

  return { score, count: ambitions.length };
}

/**
 * Calculate base P/E ratio from historical/current factors
 * Based on income growth, industry, financial health, and ambitions
 * Score range: 0-55 points (excludes future growth)
 * Base P/E range: 10x to 30x
 */
function calculateBasePERatio(baseScore: number): number {
  // Normalize score to 0-1, with max score of 55
  const maxBaseScore = 55;
  const normalizedScore = Math.max(0, Math.min(maxBaseScore, baseScore)) / maxBaseScore;

  // Map to base P/E range
  const minBasePE = 10;
  const maxBasePE = 30;

  // Use slightly curved distribution
  const basePE = minBasePE + (maxBasePE - minBasePE) * Math.pow(normalizedScore, 0.8);

  return Math.round(basePE * 10) / 10;
}

/**
 * Calculate growth multiplier from projected income growth percentage
 * Uses DCF-style valuation: higher future growth = higher multiplier
 * Growth percentage → Multiplier mapping (logarithmic curve for extreme values)
 *
 * Examples:
 * - 0% growth → 1.0x (no change)
 * - 20% growth → ~1.2x
 * - 50% growth → ~1.5x
 * - 100% growth → ~2.0x
 * - 500% growth → ~2.8x
 * - 6,500% growth → ~3.5x (near max)
 */
function calculateGrowthMultiplier(growthPercentage: number): number {
  // Handle negative or no growth
  if (growthPercentage <= 0) {
    return 0.5; // Penalty for declining income
  }

  // Use logarithmic scaling for extreme growth values
  // This prevents unrealistic multipliers while still rewarding high growth
  const minMultiplier = 1.0;
  const maxMultiplier = 4.0;

  // Logarithmic curve: log(1 + x/100) gives smooth scaling
  // At 100% growth: log(2) ≈ 0.69 → ~2x multiplier
  // At 6,500% growth: log(66) ≈ 4.19 → ~3.5x multiplier
  const logValue = Math.log(1 + growthPercentage / 100);
  const maxLogValue = Math.log(1 + 10000 / 100); // Cap at 10,000% growth

  const normalizedLog = Math.min(logValue / maxLogValue, 1);
  const multiplier = minMultiplier + (maxMultiplier - minMultiplier) * normalizedLog;

  return Math.round(multiplier * 10) / 10;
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

  // DCF-style valuation: separate base P/E from growth multiplier
  // Base score from historical/current factors (max 55 points)
  const baseScore =
    incomeGrowth.score +
    industry.score +
    financialHealth.score +
    ambitions.score;

  // Calculate base P/E ratio from current factors (10x-30x range)
  const basePE = calculateBasePERatio(baseScore);

  // Calculate growth multiplier from projected growth percentage (0.5x-4.0x range)
  const growthMultiplier = calculateGrowthMultiplier(futureGrowth.percentage);

  // Final P/E = Base P/E × Growth Multiplier
  // Example: 25x base × 3.5x growth = 87.5x → capped at 50x
  const uncappedPE = basePE * growthMultiplier;
  const peRatio = Math.min(uncappedPE, 50); // Cap at 50x for realism

  // Growth score is now just for display purposes (shows relative strength)
  const growthScore = baseScore + futureGrowth.score;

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
    basePE,
    growthMultiplier,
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
