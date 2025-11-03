import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * How It Works page
 *
 * Explains the methodology behind the IPO Worth Calculator:
 * - How the survey questions relate to business metrics
 * - The P/E ratio calculation approach
 * - Why this is a fun way to think about personal valuation
 * - Supports dark mode with theme toggle
 */
export default function HowItWorks() {
  return (
    <main className="min-h-screen py-16 px-4">
      {/* Theme Toggle - Fixed in top-right corner */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <div className="max-w-3xl mx-auto">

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

        {/* Page header */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-6">
          How It Works
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
          The science (and fun) behind calculating your personal IPO worth
        </p>

        {/* Content sections */}
        <div className="space-y-12">

          {/* Section 1: The Concept */}
          <section className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
              The Concept
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
              Just like publicly traded companies are valued based on their earnings and growth potential,
              we can apply similar metrics to individuals. This tool calculates your &quot;personal valuation&quot;
              by determining your unique P/E (Price-to-Earnings) ratio and multiplying it by your earnings.
            </p>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              Think of it as a fun, thought-provoking way to quantify your personal and professional value
              using the same principles that Wall Street uses to value companies.
            </p>
          </section>

          {/* Section 2: The P/E Ratio */}
          <section className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
              Understanding P/E Ratios
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
              A Price-to-Earnings (P/E) ratio measures how much investors are willing to pay for each
              dollar of a company&apos;s earnings. High-growth tech companies might have P/E ratios of 30-50x
              or higher, while mature companies might be valued at 10-15x earnings.
            </p>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              Your personal P/E ratio is determined by factors like your skills, growth potential,
              stability, and unique value proposition—similar to how company valuations work.
            </p>
          </section>

          {/* Section 3: The Survey */}
          <section className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
              The Survey Questions
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
              Our survey asks strategic questions designed to assess:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-200">
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span><strong>Growth potential:</strong> How quickly are you developing new skills?</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span><strong>Stability:</strong> How reliable and consistent are you?</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span><strong>Unique value:</strong> What differentiates you in the market?</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span><strong>Market demand:</strong> How in-demand are your skills?</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span><strong>Current earnings:</strong> Your baseline financial metric</span>
              </li>
            </ul>
          </section>

          {/* Section 4: The Calculation */}
          <section className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
              The Calculation
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
              Your IPO worth is calculated using this formula:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 mb-4 border border-gray-200 dark:border-gray-700">
              <p className="text-center font-mono text-lg text-gray-900 dark:text-gray-50">
                IPO Worth = Your Annual Earnings × Personal P/E Ratio
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              The survey determines your P/E ratio based on your responses, typically ranging from 5x
              (stable, traditional roles) to 50x+ (high-growth, in-demand, unique skill sets).
            </p>
          </section>

          {/* Section 5: Why We Built This */}
          <section className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
              Why We Built This
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">
              This tool was created to spark interesting conversations about personal value and
              professional development. It&apos;s a lighthearted way to think about:
            </p>
            <ul className="space-y-2 text-gray-700 dark:text-gray-200 mb-4">
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span>What makes someone valuable in the modern economy</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span>How growth potential affects perceived value</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 dark:text-primary-400 mr-2">•</span>
                <span>The importance of unique skills and adaptability</span>
              </li>
            </ul>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              Remember: this is meant to be fun and thought-provoking, not a serious financial assessment!
            </p>
          </section>

        </div>

        {/* CTA to start survey */}
        <div className="mt-12 text-center">
          <Link
            href="/survey"
            className="inline-block px-8 py-4 bg-primary-500 text-white font-medium text-lg rounded-lg
                     shadow-sm hover:bg-primary-600 hover:shadow-md
                     active:bg-primary-700 active:translate-y-px
                     transition-all duration-150 ease-in-out
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
          >
            Calculate Your IPO Worth
          </Link>
        </div>

      </div>
    </main>
  );
}
