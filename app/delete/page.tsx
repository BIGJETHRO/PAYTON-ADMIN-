"use client";
import { useState } from "react";
import Link from "next/link";
import { FaChevronLeft, FaExclamationTriangle } from "react-icons/fa";

export default function DeleteAccount() {
  const [confirmText, setConfirmText] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Function to handle deletion
  const handleDelete = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    // Show loading state
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
    }, 1500);
  };

  // Check if deletion can proceed
  const canDelete =
    confirmText.toLowerCase() === "delete my account" && isChecked;

  return (
    <div className="font-instrument-sans text-gray-800 bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-[#B48EF7] opacity-80">Pay</span>
              <span className="text-gray-600">ton</span>
            </Link>
            <Link
              href="/settings"
              className="flex items-center text-gray-500 hover:text-[#B48EF7] transition-colors"
            >
              <FaChevronLeft className="mr-2" />
              <span>Back to Settings</span>
            </Link>
          </div>
        </div>
      </header>

      {showSuccess ? (
        /* Success message */
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4">
                Account Deletion Initiated
              </h2>
              <p className="text-gray-600 mb-8">
                We&apos;ve started processing your account deletion request.
                Your data will be permanently removed within 30 days.
                You&apos;ll receive a confirmation email shortly.
              </p>
              <Link
                href="/"
                className="inline-block bg-[#B48EF7] text-white px-6 py-3 rounded-full font-semibold hover:shadow-md transition-all"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </section>
      ) : (
        /* Delete account form */
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-3xl font-bold mb-4">Delete Your Account</h1>
                <p className="text-gray-600">
                  We&apos;re sorry to see you go. Please read the information
                  below before proceeding.
                </p>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    <FaExclamationTriangle className="text-red-500 w-5 h-5" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-red-700">
                      Warning: This action cannot be undone
                    </h3>
                    <div className="mt-2 text-sm text-red-600">
                      <p className="mb-2">
                        When you delete your Payton account:
                      </p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>
                          All your payment history and saved bill information
                          will be permanently removed
                        </li>
                        <li>Any scheduled payments will be cancelled</li>
                        <li>
                          You will lose access to all account services
                          immediately
                        </li>
                        <li>This process cannot be reversed once completed</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleDelete} className="space-y-8">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Confirm Account Deletion
                  </h3>

                  <div className="mb-6">
                    <label className="block text-gray-700 mb-2">
                      Please type &quot;delete my account&quot; to confirm:
                    </label>
                    <input
                      type="text"
                      value={confirmText}
                      onChange={(e) => setConfirmText(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#B48EF7] focus:border-[#B48EF7] outline-none transition"
                      placeholder="delete my account"
                    />
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="terms"
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => setIsChecked(!isChecked)}
                        className="w-4 h-4 text-[#B48EF7] border-gray-300 rounded focus:ring-[#B48EF7]"
                      />
                    </div>
                    <div className="ml-3">
                      <label htmlFor="terms" className="text-sm text-gray-700">
                        I understand that this action is permanent and cannot be
                        reversed. All my data will be deleted according to the
                        Payton privacy policy.
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <Link
                    href="/settings"
                    className="w-full sm:w-auto px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-medium text-center hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={!canDelete || loading}
                    className={`w-full sm:w-auto px-6 py-3 rounded-full font-medium text-center ${
                      canDelete && !loading
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    } transition-colors flex justify-center items-center`}
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      "Delete Account Permanently"
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
                <p className="text-gray-600 mb-4">
                  If you&apos;re experiencing issues with our service or have
                  concerns, our support team is here to help before you make
                  this decision.
                </p>
                <Link
                  href="/contact"
                  className="text-[#B48EF7] font-medium hover:underline"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link href="/" className="text-2xl font-bold block mb-6">
              <span className="text-[#B48EF7]">Pay</span>
              <span className="text-gray-300">ton</span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              The smarter way to pay bills, recharge airtime, and manage all
              your payments in one secure app.
            </p>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Payton. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/contact"
                className="text-gray-400 hover:text-[#B48EF7] text-sm transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
