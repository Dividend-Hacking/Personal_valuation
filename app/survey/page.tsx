'use client';

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { calculateValuation } from "@/lib/valuation";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Survey page for IPO Worth Calculator
 *
 * Multi-step survey that collects:
 * - Financial data (income, expenses, assets, liabilities)
 * - Income history (last 3 years)
 * - Industry information
 * - Expected life changes
 * - Personal ambitions
 *
 * Data is stored locally in React state for calculation.
 * No backend integration in this phase.
 */

// Type definition for survey data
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

// Industry options
const INDUSTRIES = [
  "Technology",
  "Healthcare",
  "Finance",
  "Education",
  "Real Estate",
  "Manufacturing",
  "Retail",
  "Consulting",
  "Legal",
  "Creative/Arts",
  "Hospitality",
  "Transportation",
  "Agriculture",
  "Energy",
  "Government",
  "Non-Profit",
  "Other",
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

export default function Survey() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [surveyData, setSurveyData] = useState<SurveyData>({
    annualIncome: "",
    annualExpenses: "",
    assetsAndCash: "",
    liabilities: "",
    industry: "",
    incomeYear1: "",
    incomeYear2: "",
    incomeYear3: "",
    expectedChanges: [],
    yearsUntilChange: "",
    newAnnualIncome: "",
    personalAmbitions: [],
  });

  // Check if user selected any income changes (excluding "none")
  const hasIncomeChanges = surveyData.expectedChanges.length > 0 &&
    !surveyData.expectedChanges.every(change => change === "none");

  // Dynamic total steps based on whether income change details are needed
  const totalSteps = hasIncomeChanges ? 10 : 9;

  /**
   * Format currency input with $ and commas
   */
  const formatCurrency = (value: string): string => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, "");
    if (!digits) return "";

    // Add commas for thousands
    const number = parseInt(digits, 10);
    return number.toLocaleString("en-US");
  };

  /**
   * Handle currency input changes
   */
  const handleCurrencyChange = (field: keyof SurveyData, value: string) => {
    const formatted = formatCurrency(value);
    setSurveyData({ ...surveyData, [field]: formatted });
  };

  /**
   * Handle checkbox toggle for multi-select questions
   */
  const toggleCheckbox = (field: "expectedChanges" | "personalAmbitions", value: string) => {
    const current = surveyData[field];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    setSurveyData({ ...surveyData, [field]: updated });
  };

  /**
   * Navigate to next step
   */
  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  /**
   * Navigate to previous step
   */
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  /**
   * Handle final submission - Calculate valuation and navigate to results
   */
  const handleSubmit = () => {
    // Calculate IPO worth and valuation metrics
    const valuationResults = calculateValuation(surveyData);

    // Store both survey data and results in localStorage
    localStorage.setItem("surveyData", JSON.stringify(surveyData));
    localStorage.setItem("valuationResults", JSON.stringify(valuationResults));

    // Navigate to results page
    router.push("/results");
  };

  /**
   * Render current step content
   */
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What&apos;s your total annual income?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Include all sources: salary, bonuses, side income, investments, etc.
            </p>
            <div className="relative">
              <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
              <input
                type="text"
                value={surveyData.annualIncome}
                onChange={(e) => handleCurrencyChange("annualIncome", e.target.value)}
                placeholder="0"
                className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                         focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                         transition-all"
              />
            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What are your total annual expenses?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Estimate your yearly spending: housing, food, transportation, entertainment, etc.
            </p>
            <div className="relative">
              <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
              <input
                type="text"
                value={surveyData.annualExpenses}
                onChange={(e) => handleCurrencyChange("annualExpenses", e.target.value)}
                placeholder="0"
                className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                         focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                         transition-all"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What are your total assets and cash?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Include savings, investments, property equity, retirement accounts, etc.
            </p>
            <div className="relative">
              <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
              <input
                type="text"
                value={surveyData.assetsAndCash}
                onChange={(e) => handleCurrencyChange("assetsAndCash", e.target.value)}
                placeholder="0"
                className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                         focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                         transition-all"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What are your total liabilities?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Include debt, loans, mortgages, credit cards, student loans, etc.
            </p>
            <div className="relative">
              <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
              <input
                type="text"
                value={surveyData.liabilities}
                onChange={(e) => handleCurrencyChange("liabilities", e.target.value)}
                placeholder="0"
                className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                         focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                         transition-all"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What industry is your main income from?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Select the industry that best describes your primary source of income.
            </p>
            <select
              value={surveyData.industry}
              onChange={(e) => setSurveyData({ ...surveyData, industry: e.target.value })}
              className="w-full px-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                       focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                       transition-all"
            >
              <option value="">Select an industry...</option>
              {INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>
        );

      case 5:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What was your income for the last 3 years?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              This helps us understand your income trajectory and growth potential.
            </p>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  3 Years Ago
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
                  <input
                    type="text"
                    value={surveyData.incomeYear1}
                    onChange={(e) => handleCurrencyChange("incomeYear1", e.target.value)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                             bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                             focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                             transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  2 Years Ago
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
                  <input
                    type="text"
                    value={surveyData.incomeYear2}
                    onChange={(e) => handleCurrencyChange("incomeYear2", e.target.value)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                             bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                             focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                             transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                  1 Year Ago
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
                  <input
                    type="text"
                    value={surveyData.incomeYear3}
                    onChange={(e) => handleCurrencyChange("incomeYear3", e.target.value)}
                    placeholder="0"
                    className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                             bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                             focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                             transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              Are you expecting any major income changes?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Select all that apply. These factors can significantly impact your valuation.
            </p>
            <div className="space-y-3">
              {INCOME_CHANGES.map((change) => (
                <label
                  key={change.id}
                  className="flex items-start p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer
                           bg-white dark:bg-gray-800
                           hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
                >
                  <input
                    type="checkbox"
                    checked={surveyData.expectedChanges.includes(change.id)}
                    onChange={() => toggleCheckbox("expectedChanges", change.id)}
                    className="mt-1 h-5 w-5 text-primary-600 border-gray-300 dark:border-gray-600 rounded
                             focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20"
                  />
                  <span className="ml-3 text-lg text-gray-900 dark:text-gray-50">{change.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 7:
        // Conditional step: only show if user has income changes selected
        if (hasIncomeChanges) {
          return (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
                When will these changes occur?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Tell us more about the timing and expected income impact of your anticipated changes.
              </p>
              <div className="space-y-8">
                <div>
                  <label className="block text-lg font-medium text-gray-900 dark:text-gray-50 mb-2">
                    How many years until these changes take effect?
                  </label>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    You can use decimals (e.g., 0.5 for 6 months, 1.5 for 18 months)
                  </p>
                  <input
                    type="number"
                    value={surveyData.yearsUntilChange}
                    onChange={(e) => setSurveyData({ ...surveyData, yearsUntilChange: e.target.value })}
                    placeholder="0"
                    min="0"
                    step="0.5"
                    className="w-full px-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                             bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                             focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                             transition-all"
                  />
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-900 dark:text-gray-50 mb-2">
                    What will your new annual income be after these changes?
                  </label>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    Your best estimate of annual income after the changes take effect
                  </p>
                  <div className="relative">
                    <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 text-lg">$</span>
                    <input
                      type="text"
                      value={surveyData.newAnnualIncome}
                      onChange={(e) => handleCurrencyChange("newAnnualIncome", e.target.value)}
                      placeholder="0"
                      className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg
                               bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50
                               focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20
                               transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        }
        // If no income changes, fall through to ambitions
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              What are your personal financial ambitions?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Select all that resonate with you. Your ambitions affect your growth potential.
            </p>
            <div className="space-y-3">
              {AMBITIONS.map((ambition) => (
                <label
                  key={ambition.id}
                  className="flex items-start p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer
                           bg-white dark:bg-gray-800
                           hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
                >
                  <input
                    type="checkbox"
                    checked={surveyData.personalAmbitions.includes(ambition.id)}
                    onChange={() => toggleCheckbox("personalAmbitions", ambition.id)}
                    className="mt-1 h-5 w-5 text-primary-600 border-gray-300 dark:border-gray-600 rounded
                             focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20"
                  />
                  <span className="ml-3 text-lg text-gray-900 dark:text-gray-50">{ambition.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 8:
        // If hasIncomeChanges, this is ambitions; otherwise it's review
        if (hasIncomeChanges) {
          return (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
                What are your personal financial ambitions?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Select all that resonate with you. Your ambitions affect your growth potential.
              </p>
              <div className="space-y-3">
                {AMBITIONS.map((ambition) => (
                  <label
                    key={ambition.id}
                    className="flex items-start p-4 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer
                             bg-white dark:bg-gray-800
                             hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={surveyData.personalAmbitions.includes(ambition.id)}
                      onChange={() => toggleCheckbox("personalAmbitions", ambition.id)}
                      className="mt-1 h-5 w-5 text-primary-600 border-gray-300 dark:border-gray-600 rounded
                               focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20"
                    />
                    <span className="ml-3 text-lg text-gray-900 dark:text-gray-50">{ambition.label}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        }
        // Fall through to review if no income changes
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              Review Your Information
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Take a moment to review your responses before we calculate your IPO worth.
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Annual Income:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.annualIncome || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Annual Expenses:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.annualExpenses || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Assets & Cash:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.assetsAndCash || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Liabilities:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.liabilities || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Industry:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.industry || "Not selected"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Income History:</span>
                <span className="text-gray-900 dark:text-gray-50 text-right">
                  ${surveyData.incomeYear1 || "0"} → ${surveyData.incomeYear2 || "0"} → ${surveyData.incomeYear3 || "0"}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Expected Changes:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.expectedChanges.length} selected</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="font-medium text-gray-700 dark:text-gray-200">Ambitions:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.personalAmbitions.length} selected</span>
              </div>
            </div>
          </div>
        );

      case 9:
        // Final review step when hasIncomeChanges is true
        return (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4">
              Review Your Information
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Take a moment to review your responses before we calculate your IPO worth.
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4">
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Annual Income:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.annualIncome || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Annual Expenses:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.annualExpenses || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Assets & Cash:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.assetsAndCash || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Liabilities:</span>
                <span className="text-gray-900 dark:text-gray-50">${surveyData.liabilities || "0"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Industry:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.industry || "Not selected"}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Income History:</span>
                <span className="text-gray-900 dark:text-gray-50 text-right">
                  ${surveyData.incomeYear1 || "0"} → ${surveyData.incomeYear2 || "0"} → ${surveyData.incomeYear3 || "0"}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="font-medium text-gray-700 dark:text-gray-200">Expected Changes:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.expectedChanges.length} selected</span>
              </div>
              {hasIncomeChanges && (
                <>
                  <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="font-medium text-gray-700 dark:text-gray-200">Years Until Change:</span>
                    <span className="text-gray-900 dark:text-gray-50">{surveyData.yearsUntilChange || "0"} years</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                    <span className="font-medium text-gray-700 dark:text-gray-200">New Annual Income:</span>
                    <span className="text-gray-900 dark:text-gray-50">${surveyData.newAnnualIncome || "0"}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between py-3">
                <span className="font-medium text-gray-700 dark:text-gray-200">Ambitions:</span>
                <span className="text-gray-900 dark:text-gray-50">{surveyData.personalAmbitions.length} selected</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen py-8 px-4 bg-gray-50 dark:bg-gray-900">
      {/* Theme toggle in fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Progress bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Step {currentStep + 1} of {totalSteps}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {Math.round(((currentStep + 1) / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all duration-300 ease-out"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Question content */}
        <div className="mb-12">
          {renderStep()}
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-4">
          {currentStep > 0 && (
            <button
              onClick={prevStep}
              className="px-6 py-3 text-gray-700 dark:text-gray-200 font-medium border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800
                       hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500
                       active:bg-gray-100 dark:active:bg-gray-600 active:translate-y-px
                       transition-all duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
            >
              Back
            </button>
          )}
          {currentStep < totalSteps - 1 ? (
            <button
              onClick={nextStep}
              className="flex-1 px-6 py-3 bg-primary-500 text-white font-medium rounded-lg
                       shadow-sm hover:bg-primary-600 hover:shadow-md
                       active:bg-primary-700 active:translate-y-px
                       transition-all duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-primary-500 text-white font-medium rounded-lg
                       shadow-sm hover:bg-primary-600 hover:shadow-md
                       active:bg-primary-700 active:translate-y-px
                       transition-all duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
            >
              Calculate My IPO Worth
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
