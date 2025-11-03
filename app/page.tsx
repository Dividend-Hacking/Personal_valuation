import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Landing page for the IPO Worth Calculator
 *
 * This page serves as the main entry point where users can:
 * 1. Start the survey to calculate their personal IPO worth
 * 2. Learn about how the calculator works behind the scenes
 *
 * Design follows clean, minimal aesthetic with:
 * - Single accent color (professional blue)
 * - 8px grid spacing system
 * - Clear visual hierarchy
 * - Prominent CTAs with proper interactive states
 */
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 relative">
      {/* Theme Toggle - Fixed in top-right corner */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Hero container with max width for optimal readability */}
      <div className="max-w-4xl w-full">

        {/* Main hero content */}
        <div className="text-center">

          {/* Pre-headline badge */}
          <div className="inline-flex items-center px-4 py-2 bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 rounded-full mb-8">
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Personal Valuation Tool
            </span>
          </div>

          {/* Main headline with clear hierarchy */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-gray-50 mb-6 leading-tight">
            What&apos;s Your
            <span className="text-primary-500 dark:text-primary-400"> IPO Worth</span>?
          </h1>

          {/* Supporting description */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Ever wondered what you&apos;d be worth if you were a publicly traded company?
            Take our survey to calculate your personal P/E ratio and discover your market valuation.
          </p>

          {/* CTA buttons with proper spacing and hierarchy */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            {/* Primary CTA - Start Survey */}
            <Link
              href="/survey"
              className="w-full sm:w-auto px-8 py-4 bg-primary-500 text-white font-medium text-lg rounded-lg
                       shadow-sm hover:bg-primary-600 hover:shadow-md
                       active:bg-primary-700 active:translate-y-px
                       transition-all duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Start Survey
            </Link>

            {/* Secondary CTA - How It Works */}
            <Link
              href="/how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-medium text-lg rounded-lg
                       border border-gray-300 dark:border-gray-600 shadow-sm
                       hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 hover:shadow-md
                       active:bg-gray-100 dark:active:bg-gray-600 active:translate-y-px
                       transition-all duration-150 ease-in-out
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
            >
              How It Works
            </Link>
          </div>

          {/* Feature highlights with icons */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Feature 1 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 mb-2">
                Quick Survey
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Answer a few simple questions about your metrics and performance
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 mb-2">
                P/E Calculation
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We calculate your personal Price-to-Earnings ratio based on your responses
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50 mb-2">
                Your Valuation
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Discover your IPO worth and see how you stack up as a public company
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
