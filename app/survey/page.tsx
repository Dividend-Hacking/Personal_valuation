import Link from "next/link";

/**
 * Survey page placeholder
 *
 * This will eventually contain the interactive survey to calculate
 * the user's personal P/E ratio and IPO worth.
 */
export default function Survey() {
  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-primary-600 mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Placeholder content */}
        <div className="text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Survey Coming Soon
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            The IPO Worth Calculator survey is currently being built.
            Check back soon to discover your personal valuation!
          </p>

          <Link
            href="/"
            className="inline-block px-8 py-4 bg-primary-500 text-white font-medium text-lg rounded-lg
                     shadow-sm hover:bg-primary-600 hover:shadow-md
                     active:bg-primary-700 active:translate-y-px
                     transition-all duration-150 ease-in-out
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Return Home
          </Link>
        </div>

      </div>
    </main>
  );
}
