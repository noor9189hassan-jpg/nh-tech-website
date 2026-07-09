import { Metadata } from "next";
import { ServicesSection } from "@/components/sections/services";
import { ProcessSection } from "@/components/sections/process";

export const metadata: Metadata = {
  title: "Services | NH Tech",
  description: "Explore our comprehensive range of technology services including web development, mobile apps, cloud services, and AI solutions.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-cyan-500">Services</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs. 
              From concept to deployment, we have got you covered.
            </p>
          </div>
        </div>
      </section>
      
      <ServicesSection />
      <ProcessSection />
    </div>
  );
}
