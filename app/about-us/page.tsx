"use client";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function AboutUs() {
  // Team members data
  const teamMembers = [
    {
      name: "Jethro Isiayei",
      role: "Founder & CEO",
      bio: "Passionate founder and business person with a vision to simplify bill payments and improve financial access for everyone.",
      image: "/api/placeholder/400/400",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Oriasotie Emmanuel",
      role: "Developer",
      bio: "Skilled developer who has successfully led and delivered multiple projects across fintech and technology sectors.",
      image: "/api/placeholder/400/400",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Duke Flames",
      role: "Head of Product",
      bio: "Experienced product leader with a background in UX/UI and consumer finance. Previously worked with Ticketzap and other startups, helping them scale and optimize their products.",
      image: "/api/placeholder/400/400",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Oriasotie Paul",
      role: "Social Media Manager",
      bio: "Creative social media manager with a strong background in building online communities and engaging audiences for brands and startups.",
      image: "/api/placeholder/400/400",
      linkedin: "#",
      twitter: "#",
    },
  ];

  // Company values
  const values = [
    {
      title: "Simplicity",
      description:
        "We believe financial tools should be easy to use and understand for everyone.",
    },
    {
      title: "Security",
      description:
        "We implement bank-grade security to protect your data and transactions.",
    },
    {
      title: "Innovation",
      description:
        "We continuously improve our technology to provide the best payment experience.",
    },
    {
      title: "Inclusivity",
      description:
        "We design our services to be accessible to users from all backgrounds.",
    },
  ];

  return (
    <div className="font-instrument-sans pt-[30px]  text-gray-800 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-24 relative overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full text-gray-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="currentColor"
            fillOpacity="1"
            d="M0,128L48,117.3C96,107,192,85,288,90.7C384,96,480,128,576,149.3C672,171,768,181,864,165.3C960,149,1056,107,1152,90.7C1248,75,1344,85,1392,90.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-8">
              About <span className="text-[#B48EF7]">Payton</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              We&apos;re on a mission to simplify financial management and make
              bill payments effortless for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-8">Our Story</h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Payton was founded in 2024 by Jethro Isiayei, who recognized
                  the challenges people face when juggling bills across multiple
                  platforms. Determined to simplify this process, Jethro brought
                  together a team of specialists in finance, technology, and
                  user experience to design a streamlined solution. Their
                  efforts led to the creation of Payton — a unified platform
                  that brings together bills, utilities, and subscriptions into
                  one seamless app. Today, Payton continues to grow, driven by a
                  commitment to making financial management simpler and more
                  efficient for everyone.
                </p>
              </div>
              <div className="md:w-1/2">
                <div className="relative bg-white p-4 rounded-2xl shadow-md">
                  <Image
                    src="/api/placeholder/600/400"
                    alt="Payton office"
                    width={600}
                    height={400}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {values.map((value, index) => (
                <div key={index} className="flex">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-6 mt-1 flex-shrink-0">
                    <span className="text-[#B48EF7] font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">
              Meet Our Team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="h-64 relative overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill={true}
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#B48EF7] mb-4">{member.role}</p>
                    <p className="text-gray-600 mb-6">{member.bio}</p>
                    <div className="flex space-x-3">
                      <a
                        href={member.linkedin}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#B48EF7] hover:text-white transition-colors"
                      >
                        <FaLinkedinIn />
                      </a>
                      <a
                        href={member.twitter}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#B48EF7] hover:text-white transition-colors"
                      >
                        <FaTwitter />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
            <p className="text-lg text-gray-700 mb-8">
              We&apos;re always looking for talented individuals who are
              passionate about simplifying financial management through
              technology.
            </p>
            <Link
              href="/careers"
              className="inline-block bg-[#B48EF7] text-white px-8 py-3 rounded-full font-semibold hover:shadow-md transform transition-all hover:-translate-y-1"
            >
              View Open Positions
            </Link>
          </div>
        </div>
      </section>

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
