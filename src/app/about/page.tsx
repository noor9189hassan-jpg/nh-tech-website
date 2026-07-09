import { Metadata } from "next";
import { AboutSection } from "@/components/sections/about";
import { TeamSection } from "@/components/sections/team";

export const metadata: Metadata = {
  title: "About Us | NH Tech",
  description: "Learn about NH Tech's mission, vision, and the team behind our innovative technology solutions.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              About <span className="text-cyan-500">NH Tech</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We are a team of passionate technologists dedicated to building 
              innovative solutions that transform businesses.
            </p>
          </div>
        </div>
      </section>
      
      <AboutSection />
      <TeamSection />
    </div>
  );
}
