"use client";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay, FaUser } from "react-icons/fa";

export default function Home() {
  return (
    <div className="font-instrument-sans text-gray-800 bg-gray-50">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 bg-white overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full text-gray-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,117.3C672,139,768,213,864,229.3C960,245,1056,203,1152,170.7C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 pb-16 md:pb-0 md:pr-8">
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-8 text-gray-800">
                Pay Bills Smarter,{" "}
                <span className="text-[#B48EF7]">Live Easier</span>
              </h1>
              <p className="text-lg mb-10 text-gray-600">
                Payton lets you pay bills, recharge airtime, and manage all your
                payments in one secure, lightning-fast app.
              </p>
              <button className="bg-[#B48EF7] bg-opacity-70 text-white px-8 py-3 rounded-full font-semibold hover:shadow-md transform transition-all hover:-translate-y-1 mb-10">
                Get Started Today
              </button>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  href="#"
                  className="flex items-center gap-2 bg-gray-100 text-gray-800 px-6 py-3 rounded-xl font-medium hover:shadow-md transition-all"
                >
                  <FaApple className="text-2xl" />
                  <span>App Store</span>
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-2 bg-gray-100 text-gray-800 px-6 py-3 rounded-xl font-medium hover:shadow-md transition-all"
                >
                  <FaGooglePlay className="text-2xl" />
                  <span>Google Play</span>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-[500px] transform rotate-0 hover:rotate-3 transition-all duration-700 shadow-lg rounded-3xl overflow-hidden border-4 border-white">
                <Image
                  src="/Payton Phone Image.png"
                  alt="Payton App Interface"
                  width={300}
                  height={600}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-gray-100">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold text-center mb-24">
            Amazing <span className="text-[#B48EF7]">Features</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                  />
                  <path fill="#B48EF7" d="M13 5v6h5v2h-5v6h-2v-6H6v-2h5V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Quick Payments
              </h3>
              <p className="text-gray-600 text-center">
                Pay your bills in seconds with our lightning-fast payment
                processing system.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2z"
                  />
                  <path
                    fill="#B48EF7"
                    d="M12 19c.83 0 1.5-.67 1.5-1.5S12.83 16 12 16s-1.5.67-1.5 1.5.67 1.5 1.5 1.5z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Instant Airtime
              </h3>
              <p className="text-gray-600 text-center">
                Recharge your phone or buy data bundles with just a few taps.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Bill Reminders
              </h3>
              <p className="text-gray-600 text-center">
                Never miss a payment with smart notifications and reminders.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"
                  />
                  <path fill="#B48EF7" d="M11 7h2v6h-2zm0 8h2v2h-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Bank-Grade Security
              </h3>
              <p className="text-gray-600 text-center">
                Your transactions and data are protected with advanced
                encryption.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.1h-15V5h15v14.1z"
                  />
                  <path
                    fill="#B48EF7"
                    d="M19.5 3h-15c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16.1h-15V5h15v14.1z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Spending Insights
              </h3>
              <p className="text-gray-600 text-center">
                Track and analyze your spending habits with detailed reports.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-8 mx-auto">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#B48EF7"
                    opacity="0.3"
                    d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 12 7.4l3.38 4.6L17 10.83 14.92 8H20v6z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-center mb-4">
                Rewards & Cashback
              </h3>
              <p className="text-gray-600 text-center">
                Earn points and get cashback on eligible transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-bold text-center mb-24">
            How <span className="text-[#B48EF7]">It Works</span>
          </h2>
          <div className="relative">
            {/* Timeline line (desktop only) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

            <div className="grid md:grid-cols-4 gap-16">
              {/* Step 1 */}
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white border-2 border-[#B48EF7] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <span className="text-[#B48EF7] text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Download App</h3>
                <p className="text-gray-500">
                  Get Payton from App Store or Google Play for free.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white border-2 border-[#B48EF7] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <span className="text-[#B48EF7] text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Create Account</h3>
                <p className="text-gray-500">
                  Sign up in minutes with your email or phone number.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white border-2 border-[#B48EF7] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <span className="text-[#B48EF7] text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Link Payment Method
                </h3>
                <p className="text-gray-500">
                  Connect your bank account or card securely.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white border-2 border-[#B48EF7] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <span className="text-[#B48EF7] text-2xl font-bold">4</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Start Paying</h3>
                <p className="text-gray-500">
                  Pay bills, buy airtime, and manage all payments instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 bg-gray-50 relative">
        <svg
          className="absolute top-0 left-0 w-full text-white"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,160L48,149.3C96,139,192,117,288,133.3C384,149,480,203,576,224C672,245,768,235,864,202.7C960,171,1056,117,1152,106.7C1248,96,1344,128,1392,144L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-full text-white"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,160L48,165.3C96,171,192,181,288,202.7C384,224,480,256,576,245.3C672,235,768,181,864,165.3C960,149,1056,171,1152,176C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-20">
            What Our Users Say
          </h2>

          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-10 rounded-2xl shadow-sm">
              <svg
                className="w-12 h-12 text-[#B48EF7] opacity-30 mb-6"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6.5 10c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35.208-.086.39-.16.539-.222.302-.125.474-.197.474-.197L9.758 4.03c0 0-.218.052-.597.144C8.97 4.222 8.737 4.278 8.472 4.345c-.271.05-.56.187-.882.312C7.272 4.799 6.904 4.895 6.562 5.123c-.344.218-.741.4-1.091.692C5.132 6.116 4.723 6.377 4.421 6.76c-.33.358-.656.734-.909 1.162C3.219 8.33 3.02 8.778 2.81 9.221c-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539.017.109.025.168.025.168l.026-.006C2.535 17.474 4.338 19 6.5 19c2.485 0 4.5-2.015 4.5-4.5S8.985 10 6.5 10zM17.5 10c-.223 0-.437.034-.65.065.069-.232.14-.468.254-.68.114-.308.292-.575.469-.844.148-.291.409-.488.601-.737.201-.242.475-.403.692-.604.213-.21.492-.315.714-.463.232-.133.434-.28.65-.35.208-.086.39-.16.539-.222.302-.125.474-.197.474-.197L20.758 4.03c0 0-.218.052-.597.144-.191.048-.424.104-.689.171-.271.05-.56.187-.882.312-.317.143-.686.238-1.028.467-.344.218-.741.4-1.091.692-.339.301-.748.562-1.05.944-.33.358-.656.734-.909 1.162C14.219 8.33 14.02 8.778 13.81 9.221c-.19.443-.343.896-.468 1.336-.237.882-.343 1.72-.384 2.437-.034.718-.014 1.315.028 1.747.015.204.043.402.063.539.017.109.025.168.025.168l.026-.006C13.535 17.474 15.338 19 17.5 19c2.485 0 4.5-2.015 4.5-4.5S19.985 10 17.5 10z" />
              </svg>
              <p className="text-gray-600 text-lg italic mb-8">
                &quot;Payton has completely transformed how I manage my monthly
                bills. The interface is intuitive and I love getting reminders
                before due dates. The airtime recharge feature has saved me
                countless times!&quot;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                  <FaUser className="text-gray-400" />
                </div>
                <div>
                  <h4 className="text-gray-800 font-semibold">Sarah Johnson</h4>
                  <p className="text-gray-500 text-sm">
                    Payton User since 2023
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-32 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">
              Ready to <span className="text-[#B48EF7]">Simplify</span> Your
              Bill Payments?
            </h2>
            <p className="text-gray-600 text-lg mb-12">
              Download Payton today and experience the easiest way to manage all
              your payments in one place.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20">
              <Link
                href="#"
                className="flex items-center justify-center gap-2 bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-medium hover:border-[#B48EF7] hover:text-[#B48EF7] hover:shadow-md transition-all"
              >
                <FaApple className="text-2xl" />
                <span>Download on App Store</span>
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.payton.app&pcampaignid=web_share"
                className="flex items-center justify-center gap-2 bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-xl font-medium hover:border-[#B48EF7] hover:text-[#B48EF7] hover:shadow-md transition-all"
              >
                <FaGooglePlay className="text-2xl" />
                <span>Get it on Google Play</span>
              </Link>
            </div>

            {/* <div className="grid md:grid-cols-3 gap-10">
              <div className="p-8 bg-gray-50 rounded-xl">
                <div className="text-[#B48EF7] text-4xl font-bold mb-3 opacity-80">
                  500K+
                </div>
                <div className="text-gray-600">Downloads</div>
              </div>
              <div className="p-8 bg-gray-50 rounded-xl">
                <div className="text-[#B48EF7] text-4xl font-bold mb-3 opacity-80">
                  4.8
                </div>
                <div className="text-gray-600">App Store Rating</div>
              </div>
              <div className="p-8 bg-gray-50 rounded-xl">
                <div className="text-[#B48EF7] text-4xl font-bold mb-3 opacity-80">
                  $10M+
                </div>
                <div className="text-gray-600">Bills Paid Monthly</div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
