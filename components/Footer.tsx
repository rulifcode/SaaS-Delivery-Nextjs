export default function CtaFooter() {
  return (
    <>
      {/* ── CTA Banner ── */}
      <section className="relative w-full overflow-hidden bg-[#5752DA] min-h-[360px] flex items-center">

        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Building silhouette */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
          <svg className="absolute bottom-0 left-1/4" width="700" height="320" viewBox="0 0 700 320" fill="none">
            <rect x="20"  y="80"  width="70"  height="240" fill="white" />
            <rect x="30"  y="95"  width="10"  height="14"  fill="#5752DA" />
            <rect x="48"  y="95"  width="10"  height="14"  fill="#5752DA" />
            <rect x="30"  y="118" width="10"  height="14"  fill="#5752DA" />
            <rect x="48"  y="118" width="10"  height="14"  fill="#5752DA" />
            <rect x="100" y="120" width="50"  height="200" fill="white" />
            <rect x="160" y="50"  width="90"  height="270" fill="white" />
            <rect x="170" y="68"  width="12"  height="16"  fill="#5752DA" />
            <rect x="192" y="68"  width="12"  height="16"  fill="#5752DA" />
            <rect x="214" y="68"  width="12"  height="16"  fill="#5752DA" />
            <rect x="170" y="94"  width="12"  height="16"  fill="#5752DA" />
            <rect x="192" y="94"  width="12"  height="16"  fill="#5752DA" />
            <rect x="214" y="94"  width="12"  height="16"  fill="#5752DA" />
            <rect x="260" y="90"  width="60"  height="230" fill="white" />
            <rect x="330" y="60"  width="80"  height="260" fill="white" />
            <rect x="340" y="78"  width="11"  height="14"  fill="#5752DA" />
            <rect x="360" y="78"  width="11"  height="14"  fill="#5752DA" />
            <rect x="380" y="78"  width="11"  height="14"  fill="#5752DA" />
            <rect x="420" y="100" width="55"  height="220" fill="white" />
            <rect x="485" y="70"  width="75"  height="250" fill="white" />
            <rect x="570" y="110" width="50"  height="210" fill="white" />
            <rect x="630" y="85"  width="65"  height="235" fill="white" />
          </svg>
        </div>

        {/* Teal circle */}
        <div className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full bg-[#3ECFCF]" />

        {/* Person silhouette */}
        <div className="pointer-events-none absolute right-[10%] bottom-0">
          <svg width="260" height="340" viewBox="0 0 260 340" fill="none">
            <ellipse cx="130" cy="65" rx="50" ry="56" fill="#1a1f3c" />
            <path d="M20 340 C20 220 65 175 130 168 C195 175 240 220 240 340Z" fill="#1a1f3c" />
          </svg>
        </div>

        {/* Location pin */}
        <div className="pointer-events-none absolute right-[5%] top-[12%]">
          <svg width="88" height="108" viewBox="0 0 88 108" fill="none">
            <circle cx="44" cy="42" r="40" fill="white" />
            <circle cx="44" cy="42" r="15" fill="#5752DA" />
            <circle cx="44" cy="42" r="7"  fill="white" />
            <path d="M44 82 L18 48 Q4 22 44 10 Q84 22 70 48 Z" fill="white" />
          </svg>
        </div>

        {/* Orange accent circle left */}
        <div className="pointer-events-none absolute -left-5 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#FF9B70]" />

        {/* CTA Text */}
        <div className="relative z-10 max-w-6xl mx-auto px-10 md:px-16 py-16 w-full">
          <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight mb-8 max-w-md">
            Advanced Fleet Tracking
            <br />
            Solution Tracker
          </h2>
          <div className="flex items-center gap-6 flex-wrap">
            <button className="px-7 py-3 bg-[#F6A623] hover:bg-[#e09610] transition-colors text-white font-semibold rounded-lg shadow-lg text-sm">
              Get Started
            </button>
            <button className="flex items-center gap-3 text-white text-sm font-medium hover:opacity-80 transition-opacity">
              <span className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                <svg viewBox="0 0 10 12" fill="white" className="w-3 h-3 ml-0.5">
                  <path d="M1 1L9 6L1 11V1Z" />
                </svg>
              </span>
              Watch how it works
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full bg-white px-6 md:px-16 py-14 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#5752DA] flex items-center justify-center">
                <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                  <path d="M4 10 C4 6 7 3 10 3 C13 3 17 6 16 10 C15 13 12 14 10 12 C8 14 5 13 4 10Z"
                    stroke="white" strokeWidth="1.5" fill="none" />
                  <path d="M10 12 L10 17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="10" cy="10" r="2" fill="white" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-800">SaaS</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-[200px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Product</h4>
            <ul className="space-y-3">
              {["Features", "API", "Solutions"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-[#5752DA] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Blog", "Contact us"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-[#5752DA] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support + Follow Us */}
          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-sm font-bold text-gray-800 mb-4">Support</h4>
              <ul className="space-y-3">
                {["Support center", "System status", "Languages"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-gray-500 hover:text-[#5752DA] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-800 mb-4">Follow Us</h4>
              <div className="flex gap-2">
                <a href="#" className="w-9 h-9 rounded-full bg-[#5752DA] flex items-center justify-center hover:opacity-80 transition-opacity">
                  <svg viewBox="0 0 10 18" fill="white" className="w-2.5 h-4">
                    <path d="M6.5 6H9V3H6.5C4.5 3 3 4.5 3 6.5V8H1V11H3V18H6V11H8.5L9 8H6V6.5C6 6.2 6.2 6 6.5 6Z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <svg viewBox="0 0 20 16" fill="#555" className="w-4 h-3">
                    <path d="M20 2C19.2 2.4 18.4 2.6 17.5 2.7C18.4 2.2 19.1 1.3 19.4 0.3C18.6 0.8 17.6 1.1 16.6 1.3C15.8 0.5 14.7 0 13.5 0C11.1 0 9.2 1.9 9.2 4.3C9.2 4.6 9.2 4.9 9.3 5.2C6.1 5 3.2 3.3 1.3 0.8C1 1.4 0.8 2.1 0.8 2.8C0.8 4.2 1.5 5.4 2.6 6.1C1.9 6.1 1.2 5.9 0.7 5.6V5.6C0.7 7.7 2.2 9.5 4.2 9.8C3.9 9.9 3.5 9.9 3.2 9.9C2.9 9.9 2.7 9.9 2.4 9.8C2.9 11.6 4.6 12.9 6.6 12.9C5.1 14.1 3.2 14.8 1.1 14.8C0.8 14.8 0.4 14.8 0 14.7C2 16 4.4 16.7 7 16.7C13.5 16.7 17 11.4 17 6.8V6.3C17.8 5.7 18.5 5 19.1 4.2L20 2Z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <svg viewBox="0 0 18 18" fill="none" className="w-4 h-4">
                    <rect x="1" y="1" width="16" height="16" rx="4" stroke="#555" strokeWidth="1.5" />
                    <circle cx="9" cy="9" r="3.5" stroke="#555" strokeWidth="1.5" />
                    <circle cx="13.5" cy="4.5" r="1" fill="#555" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-400">© 2022 Saas</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-400 hover:text-[#5752DA] transition-colors">Terms & Conditions</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-xs text-gray-400 hover:text-[#5752DA] transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </>
  );
}