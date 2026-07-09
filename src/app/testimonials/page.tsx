import { Metadata } from "next";
import { TestimonialsSection } from "@/components/sections/testimonials";

export const metadata: Metadata = {
  title: "Testimonials | NH Tech",
  description: "Read what our clients say about working with NH Tech. Discover success stories from businesses we have helped transform.",
};

export default function TestimonialsPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Client <span className="text-cyan-500">Testimonials</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Do not just take our word for it. Here is what our clients 
              have to say about their experience working with us.
            </p>
          </div>
        </div>
      </section>
      
      <TestimonialsSection />
    </div>
  );
}
