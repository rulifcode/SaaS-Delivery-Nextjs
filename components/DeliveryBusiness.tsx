"use client";

import { useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    title: "Real-time tracking",
    description: "By adopting real time delivery tracking software, final mile delivery management has become easier.",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
        <path d="M6 18 Q10 8 18 8 Q26 8 30 18" stroke="#3ECFCF" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 18 Q10 28 18 28 Q26 28 30 18" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3" />
        <circle cx="18" cy="18" r="3.5" fill="#3ECFCF" />
        <circle cx="9" cy="18" r="2" fill="rgba(255,255,255,0.5)" />
        <circle cx="27" cy="18" r="2" fill="rgba(255,255,255,0.5)" />
        <path d="M22 10 L26 6 M24 13 L29 11" stroke="rgba(62,207,207,0.6)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Proof of Delivery",
    description: "The system works with the electronic and digital signatures of the recipient on receiving the delivery item.",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
        <circle cx="18" cy="12" r="5" stroke="#3ECFCF" strokeWidth="2" />
        <path d="M8 28 C8 22 12 20 18 20 C24 20 28 22 28 28" stroke="#3ECFCF" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 28 L16 30 L22 24" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Smart Notification",
    description: "By adopting real time delivery tracking software, final mile delivery management has become easier.",
    icon: (
      <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
        <path d="M18 6 C14 6 11 9 11 13 C11 19 18 28 18 28 C18 28 25 19 25 13 C25 9 22 6 18 6Z" stroke="#3ECFCF" strokeWidth="2" />
        <circle cx="18" cy="13" r="3" fill="#3ECFCF" />
        <path d="M26 8 L29 5 M28 12 L32 11" stroke="rgba(62,207,207,0.6)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const tabs = [
  { id: "dashboard", label: "Dashboard" },
  { id: "customer", label: "Customer App" },
  { id: "agent", label: "Agent App" },
];

const tabGradients: Record<string, string> = {
  dashboard: "from-[#CE5BEB] to-[#5B61EB]",
  customer: "from-[#3ECFCF] to-[#5B61EB]",
  agent: "from-[#FF6584] to-[#5B61EB]",
};

const faqs = [
  {
    question: "What is SaaS?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    defaultOpen: true,
  },
  {
    question: "Lorem ipsum dolor sit amet, consectetur?",
    answer:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis.",
  },
  {
    question: "Duis aute irure dolor in reprehenderit in voluptate velit esse?",
    answer:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
  },
  {
    question: "Sed ut perspiciatis unde omnis iste natus error sit?",
    answer:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.",
  },
  {
    question: "Ut enim ad minima veniam, quis nostrum exercitationem?",
    answer:
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur vel illum qui dolorem eum fugiat.",
  },
];

export default function DeliveryBusiness() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* ── Section 1: Delivery Business ── */}
      <section className="relative w-full overflow-hidden bg-[#F1F6FF]">
        <div className="absolute bottom-0 left-0 w-full h-48 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1587 200" preserveAspectRatio="none">
            <path d="M0 200L1587 60V200H0Z" fill="#5752DA" />
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute right-10 top-[38%] w-52 h-52 rounded-full border border-[#3ECFCF]/30" />
          <div className="absolute right-20 top-[43%] w-32 h-32 rounded-full border border-[#3ECFCF]/20" />
          <div className="absolute left-16 top-[45%] w-24 h-24 rounded-full border border-[#FF9B70]/30" />
          <div className="absolute left-28 top-[52%] w-12 h-12 rounded-full border border-[#FF9B70]/20" />
          <div className="absolute -right-10 -top-10 w-72 h-72 rounded-full bg-purple-200/30 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center pt-20 pb-40">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-2">
            Delivery Business Interfaces
          </h2>
          <div className="w-10 h-[3px] bg-[#5752DA] rounded-full mb-10" />

          <div className="flex gap-3 mb-10 flex-wrap justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                  ${activeTab === tab.id
                    ? "bg-[#3ECFCF] text-white border-[#3ECFCF] shadow-md"
                    : "bg-white text-gray-500 border-gray-300 hover:border-[#5752DA]/40 hover:text-[#5752DA]"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full max-w-2xl">
            <div className="rounded-2xl overflow-hidden shadow-xl shadow-gray-200/80 border border-gray-100 bg-white p-2.5">
              <div className={`w-full aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br ${tabGradients[activeTab]} transition-all duration-500`} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: All in One ── */}
      <section className="relative w-full overflow-hidden bg-[#5752DA] py-20 px-6">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute w-52 h-52 rounded-full border border-white/10 -top-14 -right-10" />
          <div className="absolute w-32 h-32 rounded-full border border-white/10 top-4 right-8" />
          <div className="absolute w-20 h-20 rounded-full border border-white/10 bottom-8 left-6" />
        </div>

        {/* Diagonal to next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1587 130" preserveAspectRatio="none">
            <path d="M0 130L1587 40V130H0Z" fill="#F1F6FF" />
          </svg>
        </div>

        <div className="relative z-10 text-center mb-14">
          <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug mb-4">
            All in one proof for
            <br />
            final mile delivery solutions
          </h2>
          <div className="w-9 h-[3px] bg-white/40 rounded-full mx-auto" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col md:flex-row items-start justify-center pb-16">
          {features.map((feat, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center flex-1">
              <div className="flex flex-col items-center text-center px-6 flex-1 group">
                <div
                  className="w-20 h-20 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-5 transition-transform duration-300"
                  style={{ transform: "rotate(-8deg)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "rotate(0deg) scale(1.06)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "rotate(-8deg)")}
                >
                  {feat.icon}
                </div>
                <h3 className="text-white font-bold text-sm mb-2">{feat.title}</h3>
                <p className="text-white/65 text-xs leading-relaxed max-w-[170px]">{feat.description}</p>
              </div>
              {i < features.length - 1 && (
                <div className="hidden md:block w-12 shrink-0 border-t-2 border-dashed border-white/20 mb-16" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 3: FAQ ── */}
      <section className="relative w-full bg-[#F1F6FF] px-6 pt-20 pb-24">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#5752DA] mb-4">
            <span className="text-white text-xl font-bold">?</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            Frequently Asked Questions
          </h2>
          <div className="w-10 h-[3px] bg-[#5752DA] rounded-full mx-auto" />
        </div>

        {/* FAQ list */}
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className={`text-sm font-semibold ${isOpen ? "text-gray-800" : "text-gray-600"}`}>
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold transition-colors duration-200 ${
                      isOpen ? "bg-[#E53E3E]" : "bg-[#F6A623]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="text-xs text-gray-500 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}