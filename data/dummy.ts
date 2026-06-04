// ============================================
// DUMMY DATA — saas-delivery landing page
// ============================================

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const stats = [
  { value: "50K+", label: "Active Businesses" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "2.4M+", label: "Deliveries / Month" },
  { value: "28min", label: "Avg. Delivery Time" },
];

export const features = [
  { icon: "Zap", title: "AI Route Optimization", description: "Our AI engine analyzes real-time traffic, weather, and order volume to compute the fastest delivery routes automatically." },
  { icon: "MapPin", title: "Live GPS Tracking", description: "Track every driver and package in real-time on an interactive map. Customers get live ETAs sent straight to their phone." },
  { icon: "Bell", title: "Smart Notifications", description: "Automated SMS, WhatsApp, and email updates keep customers informed at every stage — from order placed to delivered." },
  { icon: "BarChart2", title: "Analytics Dashboard", description: "Deep-dive into delivery performance, driver efficiency, and customer satisfaction with beautiful, actionable reports." },
  { icon: "ShieldCheck", title: "Proof of Delivery", description: "Digital signatures, photo capture, and OTP verification ensure every delivery is confirmed and dispute-free." },
  { icon: "Plug", title: "API & Integrations", description: "Connect seamlessly with Shopify, WooCommerce, Tokopedia, and 50+ platforms via our REST API or ready-made plugins." },
];

export const howItWorks = [
  { step: "01", title: "Import Your Orders", description: "Connect your store or upload a CSV. Orders sync instantly — no manual entry needed." },
  { step: "02", title: "AI Assigns Routes", description: "Our engine groups orders by zone and builds optimal multi-stop routes in seconds." },
  { step: "03", title: "Drivers Get Dispatched", description: "Drivers receive routes on the mobile app with turn-by-turn navigation built in." },
  { step: "04", title: "Customers Are Delighted", description: "Real-time tracking links and instant delivery notifications keep customers happy." },
];

export const testimonials = [
  { name: "Rina Susanti", role: "Ops Manager, FreshMart", avatar: "RS", rating: 5, text: "DeliverAI cut our average delivery time by 34%. Our customers love the live tracking and we've seen complaint tickets drop by half." },
  { name: "Budi Hartono", role: "CEO, QuickBox Logistics", avatar: "BH", rating: 5, text: "We went from managing 200 orders/day manually to 1,200 orders with the same team. The ROI was visible within the first month." },
  { name: "Siti Rahayu", role: "Founder, Bloom Florist", avatar: "SR", rating: 5, text: "The WhatsApp notifications are a game-changer. Customers know exactly when to expect their flowers. Returns are almost zero now." },
  { name: "Ahmad Fauzi", role: "CTO, Kirim.in", avatar: "AF", rating: 5, text: "Integration with our existing stack took less than a day. The API docs are excellent and the support team is incredibly responsive." },
  { name: "Dewi Lestari", role: "Head of Delivery, GrocerGo", avatar: "DL", rating: 5, text: "Proof of delivery photos have eliminated all disputes. Our drivers love the app and route suggestions are spot-on even in Jakarta traffic." },
  { name: "Reza Pratama", role: "Co-founder, SwiftSend", avatar: "RP", rating: 5, text: "Scaled from 5 to 60 drivers without hiring an operations team. The automation just handles everything. Absolutely recommend." },
];

export const pricingPlans = [
  {
    name: "Starter", price: "299", period: "/ month",
    description: "Perfect for small businesses just getting started with delivery.",
    features: ["Up to 500 deliveries / month", "5 driver accounts", "Basic route optimization", "Email & SMS notifications", "Standard support", "CSV import"],
    cta: "Start Free Trial", popular: false,
  },
  {
    name: "Growth", price: "799", period: "/ month",
    description: "For growing businesses that need more power and automation.",
    features: ["Up to 5,000 deliveries / month", "25 driver accounts", "AI route optimization", "WhatsApp + SMS + Email alerts", "Analytics dashboard", "API access", "Priority support", "Shopify & WooCommerce integration"],
    cta: "Start Free Trial", popular: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    description: "For large operations with complex requirements and high volume.",
    features: ["Unlimited deliveries", "Unlimited drivers", "Custom AI models", "Dedicated account manager", "White-label customer portal", "SLA guarantee (99.9%)", "On-premise deployment option", "Custom integrations"],
    cta: "Contact Sales", popular: false,
  },
];

export const faqs = [
  { question: "Is there a free trial available?", answer: "Yes! All plans come with a 14-day free trial — no credit card required. You can explore all features and import up to 100 real orders during your trial." },
  { question: "Can I integrate DeliverAI with my existing e-commerce store?", answer: "Absolutely. We have native plugins for Shopify, WooCommerce, and Tokopedia, plus a full REST API for custom integrations. Setup typically takes under an hour." },
  { question: "How does the AI route optimization work?", answer: "Our engine considers live traffic data, delivery time windows, vehicle capacity, and driver locations to build optimal multi-stop routes. It re-optimizes automatically when new orders come in." },
  { question: "Do drivers need a special device?", answer: "Drivers only need a smartphone with our free iOS or Android app. No special hardware required. The app works offline for areas with poor connectivity." },
  { question: "What happens if I exceed my delivery limit?", answer: "We'll notify you at 80% usage. You can upgrade your plan anytime or purchase top-up packs. We never cut off your service mid-month." },
  { question: "Is customer data safe?", answer: "Yes. We are ISO 27001 certified, all data is encrypted at rest and in transit, and we are fully PDPA compliant. Your data is never shared with third parties." },
];