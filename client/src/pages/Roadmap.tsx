import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter"; // Link renders as <a> internally

/**
 * Roadmap Page - Blackcell
 * Design: Minimalist Brutalism
 * - Timeline visualization
 * - Geometric layout
 * - Phase-based structure
 */

export default function Roadmap() {
  const phases = [
    {
      phase: "PHASE 1",
      title: "FOUNDATION",
      quarter: "Q2 2026",
      status: "In Progress",
      milestones: [
        "Core protocol development",
        "Smart contract audits",
        "Community building",
        "Testnet launch",
      ],
    },
    {
      phase: "PHASE 2",
      title: "LAUNCH",
      quarter: "Q3 2026",
      status: "Planned",
      milestones: [
        "Mainnet deployment",
        "Token generation event",
        "DEX platform launch",
        "Initial partnerships",
      ],
    },
    {
      phase: "PHASE 3",
      title: "EXPANSION",
      quarter: "Q4 2026",
      status: "Planned",
      milestones: [
        "Staking system launch",
        "Governance activation",
        "Bridge protocol deployment",
        "Ecosystem grants program",
      ],
    },
    {
      phase: "PHASE 4",
      title: "SCALE",
      quarter: "Q1 2027",
      status: "Planned",
      milestones: [
        "Layer 2 solutions",
        "Cross-chain integration",
        "Advanced analytics tools",
        "Enterprise partnerships",
      ],
    },
    {
      phase: "PHASE 5",
      title: "MATURITY",
      quarter: "Q2-Q4 2027",
      status: "Planned",
      milestones: [
        "Global expansion",
        "Institutional adoption",
        "Advanced features",
        "Sustainability focus",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      {/* Page Header */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-none mb-6">
            ROADMAP
          </h1>
          <div className="w-24 h-1 bg-black mb-8"></div>
          <p className="text-lg md:text-xl font-body max-w-2xl leading-relaxed">
            Our strategic vision and planned milestones for the development and growth of Blackcell over the coming years.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="space-y-12 md:space-y-16">
            {phases.map((phase, index) => (
              <div key={index} className="relative">
                {/* Timeline Connector */}
                {index < phases.length - 1 && (
                  <div className="hidden md:block absolute left-20 top-32 w-1 h-24 bg-black"></div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 items-start">
                  {/* Phase Indicator */}
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-black flex-shrink-0 flex items-center justify-center border-4 border-white">
                      <span className="text-white text-sm md:text-base font-bold font-display text-center">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="md:hidden">
                      <p className="text-sm font-display tracking-wider text-gray-600 mb-2">
                        {phase.quarter}
                      </p>
                      <p className="text-xs font-display tracking-wider text-gray-500">
                        {phase.status}
                      </p>
                    </div>
                  </div>

                  {/* Phase Content */}
                  <div className="md:col-span-3">
                    <div className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                        <div>
                          <p className="text-sm font-display tracking-wider text-gray-600 mb-2">
                            {phase.phase}
                          </p>
                          <h3 className="text-3xl md:text-4xl font-bold font-display tracking-wide">
                            {phase.title}
                          </h3>
                        </div>
                        <div className="hidden md:block text-right">
                          <p className="text-sm font-display tracking-wider text-gray-600 mb-2">
                            {phase.quarter}
                          </p>
                          <p
                            className={`text-sm font-bold font-display tracking-wider ${
                              phase.status === "In Progress"
                                ? "text-green-700"
                                : "text-gray-600"
                            }`}
                          >
                            {phase.status}
                          </p>
                        </div>
                      </div>

                      {/* Milestones */}
                      <div className="border-t border-gray-300 pt-6">
                        <p className="text-sm font-display tracking-wider text-gray-600 mb-4">
                          KEY MILESTONES
                        </p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {phase.milestones.map((milestone, idx) => (
                            <li
                              key={idx}
                              className="text-base font-body text-gray-700 flex items-start"
                            >
                              <span className="mr-3 mt-1 flex-shrink-0">✓</span>
                              <span>{milestone}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 md:py-32 bg-black text-white border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-12">
            OUR VISION
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                SHORT TERM
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-300">
                Establish a robust foundation with secure smart contracts, a thriving community, and successful mainnet launch. Focus on building trust and demonstrating technical excellence.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-6">
                LONG TERM
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-300">
                Become a leading ecosystem in the crypto space with global adoption, institutional partnerships, and sustainable growth. Pioneer advanced blockchain solutions and set industry standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Objectives */}
      <section className="py-20 md:py-32 bg-gray-50 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-12 md:mb-16">
            KEY OBJECTIVES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: "SECURITY",
                description: "Maintain highest security standards through audits and continuous monitoring",
              },
              {
                title: "SCALABILITY",
                description: "Implement layer 2 solutions and cross-chain bridges for global reach",
              },
              {
                title: "COMMUNITY",
                description: "Build engaged community through governance and rewards programs",
              },
              {
                title: "INNOVATION",
                description: "Continuously develop new features and ecosystem improvements",
              },
              {
                title: "PARTNERSHIPS",
                description: "Establish strategic partnerships with leading blockchain projects",
              },
              {
                title: "SUSTAINABILITY",
                description: "Ensure long-term viability through sustainable economic models",
              },
            ].map((objective, index) => (
              <div
                key={index}
                className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-100 transition-colors duration-200"
              >
                <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-4">
                  {objective.title}
                </h3>
                <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                  {objective.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation CTA */}
      <section className="py-16 md:py-20 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12">
            <Link href="/tokenomics" className="flex-1 border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200 block">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                PREVIOUS
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide">
                TOKENOMICS
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Back to tokenomics
              </p>
            </Link>
            <Link href="/" className="flex-1 border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200 block">
              <p className="text-sm font-display tracking-wider text-gray-600 mb-3">
                HOME
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide">
                BACK TO HOME
              </h3>
              <p className="text-base font-body text-gray-700 mt-4">
                Return to main page
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
