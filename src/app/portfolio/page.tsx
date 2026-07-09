import { Metadata } from "next";
import { PortfolioSection } from "@/components/sections/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | NH Tech",
  description: "Explore our portfolio of successful projects. See how we have helped businesses transform with innovative technology solutions.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-cyan-500">Portfolio</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A showcase of our best work. Each project represents our commitment 
              to excellence and innovation.
            </p>
          </div>
        </div>
      </section>
      
      <PortfolioSection />
    </div>
  );
}
