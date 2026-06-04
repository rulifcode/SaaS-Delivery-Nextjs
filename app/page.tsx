import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import DeliveryBusiness from "@/components/DeliveryBusiness";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Solutions />
      <DeliveryBusiness />
      <Footer />
    </main>
  );
}