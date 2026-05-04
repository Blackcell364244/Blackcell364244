import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter"; // Link renders as <a> internally

/**
 * Tokenomics Page - Blackcell
 * Design: Minimalist Brutalism
 * - Clear data visualization
 * - Geometric layout
 * - Bold typography
 */

export default function Tokenomics() {
  const tokenData = {
    totalSupply: "1,000,000,000",
    symbol: "CELL",
    decimals: 18,
  };

  const distribution = [
    { name: "Community & Rewards", percentage: 40, color: "bg-black" },
    { name: "Team & Advisors", percentage: 20, color: "bg-gray-400" },
    { name: "Ecosystem Development", percentage: 20, color: "bg-gray-600" },
    { name: "Marketing & Partnerships", percentage: 15, color: "bg-gray-800" },
    { name: "Reserve", percentage: 5, color: "bg-gray-300" },
  ];

  const vesting = [
    {
      category: "Community",
      initial: "20%",
      vesting: "80% over 24 months",
      description: "Gradual release to ensure long-term community engagement",
    },
    {
      category: "Team",
      initial: "0%",
      vesting: "100% over 36 months",
      description: "Locked vesting to align team incentives with project success",
    },
    {
      category: "Investors",
      initial: "25%",
      vesting: "75% over 12 months",
      description: "Balanced release schedule for early supporters",
    },
    {
      category: "Ecosystem",
      initial: "50%",
      vesting: "50% over 18 months",
      description: "Flexible allocation for ecosystem development initiatives",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-none mb-6">
            TOKENOMICS
          </h1>
          <div className="w-24 h-1 bg-black mb-8"></div>
          <p className="text-lg md:text-xl font-body max-w-2xl leading-relaxed">
            Carefully designed token economics ensuring sustainable growth, fair distribution, and long-term value creation for all stakeholders.
          </p>
        </div>
      </section>

      {/* Token Overview */}
      <section className="py-20 md:py-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
            <div className="border-2 border-black p-8 md:p-10 bg-gray-50">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-4">
                TOTAL SUPPLY
              </p>
              <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight">
                {tokenData.totalSupply}
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Maximum supply of CELL tokens
              </p>
            </div>

            <div className="border-2 border-black p-8 md:p-10 bg-gray-50">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-4">
                TOKEN SYMBOL
              </p>
              <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight">
                {tokenData.symbol}
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Official ticker symbol
              </p>
            </div>

            <div className="border-2 border-black p-8 md:p-10 bg-gray-50">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-4">
                DECIMALS
              </p>
              <h3 className="text-4xl md:text-5xl font-bold font-display tracking-tight">
                {tokenData.decimals}
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Token precision standard
              </p>
            </div>
          </div>

          {/* Distribution Chart */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight mb-12">
              TOKEN DISTRIBUTION
            </h2>

            <div className="space-y-6">
              {distribution.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg md:text-xl font-body font-semibold">
                      {item.name}
                    </h3>
                    <span className="text-lg md:text-xl font-bold font-display">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 h-12 border-2 border-black overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vesting Schedule */}
      <section className="py-20 md:py-32 bg-gray-50 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-12 md:mb-16">
            VESTING SCHEDULE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {vesting.map((item, index) => (
              <div
                key={index}
                className="border-2 border-black p-8 md:p-10 bg-white"
              >
                <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                  {item.category}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm font-display tracking-wider text-gray-600 mb-2">
                      INITIAL RELEASE
                    </p>
                    <p className="text-xl md:text-2xl font-bold font-display">
                      {item.initial}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-display tracking-wider text-gray-600 mb-2">
                      VESTING
                    </p>
                    <p className="text-xl md:text-2xl font-bold font-display">
                      {item.vesting}
                    </p>
                  </div>
                </div>

                <p className="text-base font-body text-gray-700 border-t border-gray-300 pt-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Utility Section */}
      <section className="py-20 md:py-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-12 md:mb-16">
            TOKEN UTILITY
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="border-2 border-black p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                GOVERNANCE
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                CELL token holders can participate in protocol governance, voting on proposals and strategic decisions that shape the future of Blackcell.
              </p>
            </div>

            <div className="border-2 border-black p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                STAKING REWARDS
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Stake your CELL tokens to earn rewards and participate in network validation, with variable APY based on network activity.
              </p>
            </div>

            <div className="border-2 border-black p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                TRADING FEES
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Use CELL to pay trading fees on the DEX platform with discounts for long-term holders and active participants.
              </p>
            </div>

            <div className="border-2 border-black p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                ECOSYSTEM ACCESS
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Access premium features and services across the Blackcell ecosystem with CELL token holdings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation CTA */}
      <section className="py-16 md:py-20 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            <Link href="/ecosystem" className="flex-1 border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200 block">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                PREVIOUS
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide">
                ECOSYSTEM
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Back to ecosystem overview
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
                View our strategic milestones
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
