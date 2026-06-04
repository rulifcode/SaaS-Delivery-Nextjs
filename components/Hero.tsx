import { Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-[#F3F3F3]">
            {/* Background diagonal */}
            <div className="absolute inset-0">
                <svg className="w-full h-full" viewBox="0 0 1553 942" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
                    <path d="M-49.9988 -4L-50 819L1542 402V-3.99974L-49.9988 -4Z" fill="#5752DA" />
                    <path d="M-47.4983 71.0006L-47.4983 842L1552.5 432.501L1552.5 71.0001L-47.4983 71.0006Z" fill="#474ED3" fillOpacity="0.2" />
                </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-8 pt-36 pb-20 flex flex-col lg:flex-row items-center gap-12">

                {/* Left: Text */}
                <div className="flex-1">
                    <h1 className="text-white font-bold text-5xl lg:text-6xl leading-tight mb-4">
                        SaaS Delivery<br />Management<br />Software
                    </h1>
                    <p className="text-white/70 text-lg mb-10">
                        Track and optimize routes in real-time
                    </p>
                    <div className="flex items-center gap-5 flex-wrap">
                        <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors">
                            Get Started
                        </button>
                        <button className="flex items-center gap-3 text-white font-medium hover:opacity-80 transition-opacity">
                            <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                <Play size={16} fill="white" color="white" />
                            </span>
                            Watch how it works
                        </button>
                    </div>
                </div>

                {/* Right: Mockup */}
                <div className="flex-1 flex justify-center items-center relative h-72">

                    {/* Avatar */}
                    <div className="absolute top-0 left-5 w-15 h-15 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 border-4 border-white z-30 shadow-lg overflow-hidden flex items-center justify-center text-white font-bold text-xl">
                        A
                    </div>

                    {/* Cart icon */}
                    <div className="absolute top-13 right-23 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shadow-lg z-30">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                    </div>

                    {/* Shield */}
                    <div className="absolute bottom-7 left-32 -translate-x-16 w-10 h-10 rounded-full bg-red-500 flex items-center justify-center shadow-lg z-30">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                            <path d="M12 2l7 4v6c0 5-3.5 9.74-7 11-3.5-1.26-7-6-7-11V6l7-4z" />
                        </svg>
                    </div>

                    {/* Macbook SVG */}
                    <div className="absolute left-0 bottom-0 z-10">
                        <svg width="560" height="280" viewBox="0 0 749 370" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M67.1237 0H501.451C508.832 0 514.815 5.98323 514.815 13.3639V303.726C514.815 311.106 508.832 317.089 501.451 317.089H67.1237C59.743 317.089 53.7598 311.106 53.7598 303.726V13.3639C53.7598 5.98323 59.743 0 67.1237 0Z" fill="#F0F0F0" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M67.1236 1.21484H501.451C508.161 1.21484 513.6 6.65415 513.6 13.3639V303.725C513.6 310.435 508.161 315.874 501.451 315.874H67.1236C60.4139 315.874 54.9746 310.435 54.9746 303.725V13.3639C54.9746 6.65415 60.4139 1.21484 67.1236 1.21484Z" fill="white" />

                            {/* ── HANYA INI YANG BERUBAH: iframe YouTube di layar laptop ── */}
                            {/* Laptop */}
                            <foreignObject x="70" y="15" width="430" height="284">
                                <div style={{ position: "relative", width: "100%", height: "100%" }}>
                                    <iframe
                                        src="https://www.youtube.com/embed/aSte18D2_YE?autoplay=1&mute=1&loop=1&playlist=aSte18D2_YE&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1"
                                        style={{ width: "100%", height: "100%", border: "none", borderRadius: "4px" }}
                                        allow="autoplay; fullscreen"
                                        allowFullScreen
                                    />
                                    {/* overlay biar tombol play YouTube tidak keliatan */}
                                    <div style={{ position: "absolute", inset: 0, zIndex: 1 }} />
                                </div>
                            </foreignObject>

                            <path fillRule="evenodd" clipRule="evenodd" d="M2.4298 307.674H566.752C568.094 307.674 569.182 308.762 569.182 310.104V316.786H0V310.104C0 308.762 1.08786 307.674 2.4298 307.674Z" fill="#F0F0F0" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M2.42979 308.889H566.752C567.423 308.889 567.967 309.433 567.967 310.104V315.571H1.21488V310.104C1.21488 309.433 1.75881 308.889 2.42979 308.889Z" fill="white" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 316.786H569.182L566.77 318.072C562.371 320.419 557.462 321.646 552.477 321.646H16.7049C11.7195 321.646 6.8108 320.419 2.41194 318.072L0 316.786Z" fill="#F0F0F0" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M243.892 307.674H325.594V307.978C325.594 311.333 322.874 314.053 319.519 314.053H249.966C246.611 314.053 243.892 311.333 243.892 307.978V307.674Z" fill="#F0F0F0" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M284.591 12.301C285.597 12.301 286.413 11.4851 286.413 10.4786C286.413 9.47215 285.597 8.65625 284.591 8.65625C283.584 8.65625 282.769 9.47215 282.769 10.4786C282.769 11.4851 283.584 12.301 284.591 12.301Z" fill="#F0F0F0" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M284.591 11.3897C285.094 11.3897 285.502 10.9818 285.502 10.4786C285.502 9.97533 285.094 9.56738 284.591 9.56738C284.088 9.56738 283.68 9.97533 283.68 10.4786C283.68 10.9818 284.088 11.3897 284.591 11.3897Z" fill="#E4E4E4" />
                        </svg>
                    </div>

                    {/* iPhone SVG */}
                    <div className="absolute right-20 bottom-0 z-20">
                        <svg width="150" height="250" viewBox="0 0 202 345" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_d_101_957)">
                                <path d="M34 76.2058C34 75.8387 34.2976 75.541 34.6648 75.541H35.9944V86.1776H34.6648C34.2976 86.1776 34 85.88 34 85.5129V76.2058Z" fill="white" />
                                <path d="M34 96.8142C34 96.4471 34.2976 96.1494 34.6648 96.1494H35.9944V117.423H34.6648C34.2976 117.423 34 117.125 34 116.758V96.8142Z" fill="white" />
                                <path d="M171.943 103.13H173.273C173.64 103.13 173.938 103.428 173.938 103.795V136.369C173.938 136.736 173.64 137.034 173.273 137.034H171.943V103.13Z" fill="white" />
                                <path d="M34 123.738C34 123.371 34.2976 123.073 34.6648 123.073H35.9944V144.346H34.6648C34.2976 144.346 34 144.049 34 143.682V123.738Z" fill="white" />
                                <path d="M34.9971 52.938C34.9971 40.822 44.8191 31 56.9351 31H151.003C163.119 31 172.941 40.822 172.941 52.938V291.597C172.941 303.713 163.119 313.535 151.003 313.535H56.9351C44.8191 313.535 34.9971 303.713 34.9971 291.597V52.938Z" fill="#F0F0F0" />
                                <path d="M36.6592 52.9382C36.6592 41.74 45.7371 32.6621 56.9352 32.6621H151.003C162.201 32.6621 171.279 41.74 171.279 52.9382V291.598C171.279 302.796 162.201 311.874 151.003 311.874H56.9353C45.7371 311.874 36.6592 302.796 36.6592 291.598V52.9382Z" fill="white" />

                                {/* ── HANYA INI YANG BERUBAH: iframe YouTube di layar HP ── */}
                                <foreignObject x="36.6592" y="52.9382" width="134.62" height="258.936">
                                    <div style={{ position: "relative", width: "100%", height: "100%" }}>
                                        <iframe
                                            src="https://www.youtube.com/embed/aSte18D2_YE?autoplay=1&mute=1&loop=1&playlist=aSte18D2_YE&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1"
                                            style={{ width: "100%", height: "100%", border: "none", borderRadius: "20px" }}
                                            allow="autoplay; fullscreen"
                                            allowFullScreen
                                        />
                                        <div style={{ position: "absolute", inset: 0, zIndex: 1 }} />
                                    </div>
                                </foreignObject>
                                
                                <path d="M95.8252 41.4155C95.8252 40.6812 96.4205 40.0859 97.1548 40.0859H110.451C111.185 40.0859 111.78 40.6812 111.78 41.4155C111.78 42.1498 111.185 42.7451 110.451 42.7451H97.1548C96.4205 42.7451 95.8252 42.1498 95.8252 41.4155Z" fill="#F0F0F0" />
                                <circle cx="117.985" cy="41.415" r="2.65916" fill="#F0F0F0" />
                                <circle cx="117.985" cy="41.4155" r="1.32958" fill="#E4E4E4" />
                            </g>
                            <defs>
                                <filter id="filter0_d_101_957" x="0" y="0" width="201.938" height="344.535" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                    <feOffset dx="-3" />
                                    <feGaussianBlur stdDeviation="15.5" />
                                    <feComposite in2="hardAlpha" operator="out" />
                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0" />
                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_101_957" />
                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_101_957" result="shape" />
                                </filter>
                            </defs>
                        </svg>
                    </div>

                </div>
            </div>
        </section>
    );
}