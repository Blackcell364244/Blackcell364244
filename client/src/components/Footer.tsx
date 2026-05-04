/**
 * Footer Component
 * Design: Minimalist Brutalism
 * - Pure black background with white text
 * - Sharp horizontal divider
 * - Social links with geometric precision
 */

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-2 border-black">
      <div className="container max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl md:text-2xl font-bold font-display tracking-wider mb-4">
              BLACKCELL
            </h3>
            <p className="text-sm md:text-base font-body text-gray-300 leading-relaxed">
              A revolutionary crypto project with advanced ecosystem, tokenomics, and roadmap.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold font-display tracking-wider mb-6">
              NAVIGATION
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/ecosystem"
                  className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
                >
                  Ecosystem
                </a>
              </li>
              <li>
                <a
                  href="/tokenomics"
                  className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
                >
                  Tokenomics
                </a>
              </li>
              <li>
                <a
                  href="/roadmap"
                  className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
                >
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-bold font-display tracking-wider mb-6">
              CONNECT
            </h4>
            <div className="flex gap-6">
              <a
                href="https://x.com/Blackcell364244"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
              >
                Twitter
              </a>
              <a
                href="https://t.me/Blackcell364244"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base font-body hover:opacity-60 transition-opacity duration-200"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs md:text-sm font-body text-gray-400">
            © 2026 Blackcell. All rights reserved.
          </p>
          <p className="text-xs md:text-sm font-body text-gray-400">
            Built with precision and clarity.
          </p>
        </div>
      </div>
    </footer>
  );
}
