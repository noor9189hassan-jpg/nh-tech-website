import { Metadata } from "next";
import { PricingSection } from "@/components/sections/pricing";
import { FAQSection } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Pricing | NH Tech",
  description: "Transparent pricing for our technology services. Choose the plan that fits your business needs.",
};

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-cyan-500">Pricing</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Transparent, competitive pricing with no hidden fees. 
              Choose the plan that works best for your project.
            </p>
          </div>
        </div>
      </section>
      
      <PricingSection />
      <FAQSection />
    </div>
  );
}
