import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter"; // Link renders as <a> internally, don't nest <a> inside

/**
 * Ecosystem Page - Blackcell
 * Design: Minimalist Brutalism
 * - Grid-based layout with sharp dividers
 * - Bold typography hierarchy
 * - Geometric component cards
 */

export default function Ecosystem() {
  const ecosystemComponents = [
    {
      title: "CORE PROTOCOL",
      description:
        "The foundational blockchain protocol that powers all Blackcell operations with high performance and security.",
      features: ["High throughput", "Low latency", "Secure consensus"],
    },
    {
      title: "DEX PLATFORM",
      description:
        "Decentralized exchange enabling seamless token trading with minimal slippage and maximum liquidity.",
      features: ["AMM mechanism", "Liquidity pools", "Yield farming"],
    },
    {
      title: "STAKING SYSTEM",
      description:
        "Earn rewards by staking your tokens and participating in network validation and governance.",
      features: ["Variable APY", "Flexible lockup", "Governance rights"],
    },
    {
      title: "GOVERNANCE",
      description:
        "Community-driven governance allowing token holders to vote on protocol upgrades and changes.",
      features: ["DAO structure", "Voting rights", "Proposal system"],
    },
    {
      title: "BRIDGE PROTOCOL",
      description:
        "Cross-chain bridge enabling seamless asset transfers between different blockchain networks.",
      features: ["Multi-chain", "Atomic swaps", "Fast finality"],
    },
    {
      title: "ANALYTICS SUITE",
      description:
        "Comprehensive on-chain analytics and monitoring tools for tracking ecosystem metrics.",
      features: ["Real-time data", "Custom dashboards", "API access"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-none mb-6">
            ECOSYSTEM
          </h1>
          <div className="w-24 h-1 bg-black mb-8"></div>
          <p className="text-lg md:text-xl font-body max-w-2xl leading-relaxed">
            Explore the comprehensive ecosystem of Blackcell, featuring multiple integrated platforms and services designed for maximum utility and seamless user experience.
          </p>
        </div>
      </section>

      {/* Ecosystem Components Grid */}
      <section className="py-20 md:py-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {ecosystemComponents.map((component, index) => (
              <div
                key={index}
                className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide flex-1">
                    {component.title}
                  </h3>
                  <div className="w-12 h-12 bg-black flex-shrink-0 ml-4 flex items-center justify-center">
                    <span className="text-white text-lg font-bold font-display">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <p className="text-base md:text-lg font-body leading-relaxed text-gray-700 mb-6">
                  {component.description}
                </p>

                <div className="border-t border-gray-300 pt-6">
                  <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                    FEATURES
                  </p>
                  <ul className="space-y-2">
                    {component.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm md:text-base font-body text-gray-700 flex items-start"
                      >
                        <span className="mr-3 mt-1">▪</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 md:py-32 bg-gray-50 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-12 md:mb-16">
            INTEGRATION READY
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                DEVELOPER TOOLS
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700 mb-6">
                Comprehensive SDK and API documentation for seamless integration with your applications.
              </p>
              <ul className="space-y-3">
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  REST API
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  WebSocket Streams
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  JavaScript SDK
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  Python Library
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                SECURITY FIRST
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700 mb-6">
                Enterprise-grade security with multiple layers of protection and regular audits.
              </p>
              <ul className="space-y-3">
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  Smart Contract Audits
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  Multi-Signature Wallets
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  Rate Limiting
                </li>
                <li className="text-base font-body text-gray-700 flex items-center">
                  <span className="w-2 h-2 bg-black mr-4"></span>
                  Bug Bounty Program
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation CTA */}
      <section className="py-16 md:py-20 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            <Link href="/tokenomics" className="flex-1 border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200 block">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                NEXT
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide">
                TOKENOMICS
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Explore our token distribution and economic model
              </p>
            </Link>
            <Link href="/roadmap" className="flex-1 border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200 block">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                NEXT
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide">
                ROADMAP
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                View our strategic milestones and future plans
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
