import { Link } from "wouter";

/**
 * Navigation Component
 * Design: Minimalist Brutalism
 * - Pure black on white background
 * - Sharp, geometric layout
 * - Asymmetric spacing
 */

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-black z-50">
      <div className="container max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663601251817/fHSYZqDfbusuD8ugrPaoVK/blackcell-logo-v1-ARzXAJGF8C8taNFudJAPpK.webp"
                alt="Blackcell Logo"
                className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-200 group-hover:scale-110"
              />
              <span className="text-lg md:text-xl font-bold font-display tracking-wider hidden sm:inline">
                BLACKCELL
              </span>
            </a>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8 md:gap-12">
            <Link href="/">
              <a className="text-sm md:text-base font-medium font-body tracking-wide hover:opacity-60 transition-opacity duration-200">
                HOME
              </a>
            </Link>
            <Link href="/ecosystem">
              <a className="text-sm md:text-base font-medium font-body tracking-wide hover:opacity-60 transition-opacity duration-200">
                ECOSYSTEM
              </a>
            </Link>
            <Link href="/tokenomics">
              <a className="text-sm md:text-base font-medium font-body tracking-wide hover:opacity-60 transition-opacity duration-200">
                TOKENOMICS
              </a>
            </Link>
            <Link href="/roadmap">
              <a className="text-sm md:text-base font-medium font-body tracking-wide hover:opacity-60 transition-opacity duration-200">
                ROADMAP
              </a>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
