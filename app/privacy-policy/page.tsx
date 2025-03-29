"use client";
import Image from "next/image";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="font-instrument-sans w-full pt-[30px] text-gray-800 bg-gray-50 min-h-screen">
      {/* Privacy Policy Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last Updated: March 29, 2025</p>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="text-gray-700 mb-6">
              At Payton, we take your privacy seriously. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your
              information when you use our mobile application and website.
              Please read this privacy policy carefully. If you do not agree
              with the terms of this privacy policy, please do not access the
              application.
            </p>
            <p className="text-gray-700 mb-6">
              We reserve the right to make changes to this Privacy Policy at any
              time and for any reason. We will alert you about any changes by
              updating the &quot;Last Updated$&quot; date of this Privacy
              Policy. You are encouraged to periodically review this Privacy
              Policy to stay informed of updates.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Information We Collect
            </h2>

            <h3 className="text-xl font-medium mb-3">Personal Data</h3>
            <p className="text-gray-700 mb-6">
              We may collect personal information that you voluntarily provide
              to us when you register with the Application, express an interest
              in obtaining information about us or our products and services, or
              otherwise contact us. The personal information we collect may
              include:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Billing information</li>
              <li>Transaction history</li>
              <li>User preferences</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Device Data</h3>
            <p className="text-gray-700 mb-6">
              We may collect data about your device and how you interact with
              our app. This includes:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Device type and model</li>
              <li>Operating system</li>
              <li>Unique device identifiers</li>
              <li>IP address</li>
              <li>Mobile network information</li>
              <li>Browser type</li>
              <li>App usage statistics</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              How We Use Your Information
            </h2>
            <p className="text-gray-700 mb-6">
              Having accurate information about you enables us to provide you
              with a smooth, efficient, and customized experience. Specifically,
              we may use information collected about you via the Application to:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>Create and manage your account</li>
              <li>Process payments and transactions</li>
              <li>Send you alerts and reminders about bill payments</li>
              <li>Provide and maintain our services</li>
              <li>Respond to customer service requests</li>
              <li>Improve user experience and app functionality</li>
              <li>
                Develop new products, services, features, and functionality
              </li>
              <li>Prevent fraudulent transactions and monitor against theft</li>
              <li>Send you updates about new features or products</li>
              <li>Administer promotions, surveys, and contests</li>
              <li>Compile anonymous statistical data for research purposes</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Disclosure of Your Information
            </h2>
            <p className="text-gray-700 mb-6">
              We may share information we have collected about you in certain
              situations. Your information may be disclosed as follows:
            </p>

            <h3 className="text-xl font-medium mb-3">
              By Law or to Protect Rights
            </h3>
            <p className="text-gray-700 mb-6">
              If we believe the release of information about you is necessary to
              respond to legal process, to investigate or remedy potential
              violations of our policies, or to protect the rights, property,
              and safety of others, we may share your information as permitted
              or required by any applicable law, rule, or regulation.
            </p>

            <h3 className="text-xl font-medium mb-3">
              Third-Party Service Providers
            </h3>
            <p className="text-gray-700 mb-6">
              We may share your information with third parties that perform
              services for us or on our behalf, including payment processing,
              data analysis, email delivery, hosting services, customer service,
              and marketing assistance.
            </p>

            <h3 className="text-xl font-medium mb-3">Business Transfers</h3>
            <p className="text-gray-700 mb-6">
              If we are involved in a merger, acquisition, financing due
              diligence, reorganization, bankruptcy, receivership, sale of all
              or a portion of our assets, or transition of service to another
              provider, your information may be transferred as part of such a
              transaction.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Security of Your Information
            </h2>
            <p className="text-gray-700 mb-6">
              We use administrative, technical, and physical security measures
              to help protect your personal information. While we have taken
              reasonable steps to secure the personal information you provide to
              us, please be aware that despite our efforts, no security measures
              are perfect or impenetrable, and no method of data transmission
              can be guaranteed against any interception or other type of
              misuse.
            </p>
            <p className="text-gray-700 mb-6">
              We implement a variety of security measures to maintain the safety
              of your personal information when you make a transaction or enter,
              submit, or access your personal information, including:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>
                All sensitive information is transmitted via Secure Socket Layer
                (SSL) technology
              </li>
              <li>
                All payments are processed through secure payment gateway
                providers
              </li>
              <li>
                We implement multi-factor authentication for account access
              </li>
              <li>Regular security assessments and penetration testing</li>
              <li>Data encryption at rest and in transit</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Privacy Rights</h2>
            <p className="text-gray-700 mb-6">
              You have rights regarding the personal information we collect
              about you. Depending on your location, these may include:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li>
                The right to access personal information we hold about you
              </li>
              <li>
                The right to request correction of inaccurate personal
                information
              </li>
              <li>
                The right to request deletion of your personal information
              </li>
              <li>
                The right to withdraw consent where processing is based on
                consent
              </li>
              <li>
                The right to object to processing of your personal information
              </li>
              <li>The right to data portability</li>
            </ul>
            <p className="text-gray-700 mb-6">
              To exercise these rights, please contact us using the contact
              information provided below.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-gray-700 mb-6">
              If you have questions or comments about this Privacy Policy,
              please contact us at:
            </p>
            <p className="text-gray-700 mb-2">Payton Jit Technologies Ltd.</p>
            <p className="text-gray-700 mb-2">Delta, Nigeria</p>
            <p className="text-gray-700 mb-2">Email: support@payton.com.ng</p>
            <p className="text-gray-700">Phone: +234 808 798 6234</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center flex flex-col items-center justify-center">
            <Image src={"/Payton Logo.svg"} alt="Logo" height={50} width={50} />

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
