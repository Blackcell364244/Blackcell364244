import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter"; // Link component renders as <a> internally

/**
 * Home Page - Blackcell
 * Design: Minimalist Brutalism with Geometric Precision
 * - Asymmetric layout
 * - Pure black and white
 * - Sharp typography hierarchy
 * - Geometric dividers with sharp angles
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight leading-none mb-6">
                  BLACK
                  <br />
                  CELL
                </h1>
                <div className="w-24 h-1 bg-black"></div>
              </div>

              <p className="text-lg md:text-xl font-body leading-relaxed max-w-md">
                A revolutionary cryptocurrency project built on precision, clarity, and technical excellence. Explore our advanced ecosystem, tokenomics, and vision for the future.
              </p>

              <div className="flex gap-6 pt-4">
                <Link href="/ecosystem">
                  <Button
                    className="bg-black text-white hover:bg-black hover:opacity-80 px-8 py-3 text-base font-body font-semibold tracking-wide border-2 border-black"
                    variant="default"
                  >
                    EXPLORE
                  </Button>
                </Link>
                <Button
                  onClick={() => window.open('https://x.com/Blackcell364244', '_blank')}
                  className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-base font-body font-semibold tracking-wide border-2 border-black"
                  variant="outline"
                >
                  TWITTER
                </Button>
              </div>
            </div>

            {/* Right: Logo Display */}
            <div className="flex items-center justify-center md:justify-end">
              <div className="w-64 h-64 md:w-80 md:h-80 border-4 border-black flex items-center justify-center bg-gray-50">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663601251817/fHSYZqDfbusuD8ugrPaoVK/blackcell-logo-v1-ARzXAJGF8C8taNFudJAPpK.webp"
                  alt="Blackcell Logo"
                  className="w-48 h-48 md:w-64 md:h-64"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-16 md:mb-24">
            KEY FEATURES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Feature 1 */}
            <div className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200">
              <div className="w-16 h-16 bg-black mb-8 flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-display">01</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-4">
                ECOSYSTEM
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Comprehensive blockchain ecosystem with multiple integrated platforms and services.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200">
              <div className="w-16 h-16 bg-black mb-8 flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-display">02</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-4">
                TOKENOMICS
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Carefully designed token distribution and economic model for sustainable growth.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="border-2 border-black p-8 md:p-10 bg-white hover:bg-gray-50 transition-colors duration-200">
              <div className="w-16 h-16 bg-black mb-8 flex items-center justify-center">
                <span className="text-white text-2xl font-bold font-display">03</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-display tracking-wide mb-4">
                ROADMAP
              </h3>
              <p className="text-base md:text-lg font-body leading-relaxed text-gray-700">
                Clear vision and strategic milestones for the future development of Blackcell.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-black text-white border-b-2 border-black">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-6xl font-bold font-display tracking-tight mb-8">
              READY TO JOIN?
            </h2>
            <p className="text-lg md:text-xl font-body leading-relaxed mb-12">
              Connect with our community on Twitter and Telegram to stay updated with the latest news and developments.
            </p>
            <div className="flex gap-6 flex-wrap">
              <Button
                onClick={() => window.open('https://x.com/Blackcell364244', '_blank')}
                className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-base font-body font-semibold tracking-wide border-2 border-white"
              >
                FOLLOW ON TWITTER
              </Button>
              <Button
                onClick={() => window.open('https://t.me/Blackcell364244', '_blank')}
                className="bg-transparent text-white hover:bg-white hover:text-black px-8 py-3 text-base font-body font-semibold tracking-wide border-2 border-white transition-all duration-200"
              >
                JOIN TELEGRAM
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
