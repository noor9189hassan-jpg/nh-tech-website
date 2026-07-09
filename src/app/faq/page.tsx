import { Metadata } from "next";
import { FAQSection } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "FAQ | NH Tech",
  description: "Find answers to frequently asked questions about our services, process, and technology solutions.",
};

export default function FAQPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Frequently Asked <span className="text-cyan-500">Questions</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Find answers to common questions about our services, 
              process, and how we can help your business.
            </p>
          </div>
        </div>
      </section>
      
      <FAQSection />
    </div>
  );
}
