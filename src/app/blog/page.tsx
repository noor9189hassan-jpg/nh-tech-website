import { Metadata } from "next";
import { BlogList } from "@/components/blog/blog-list";

export const metadata: Metadata = {
  title: "Blog | NH Tech",
  description: "Insights, tutorials, and updates from the NH Tech team. Stay informed about the latest in technology and software development.",
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-16 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="text-cyan-500">Blog</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Insights, tutorials, and thoughts on technology, development, 
              and digital innovation.
            </p>
          </div>
        </div>
      </section>

      <BlogList />
    </div>
  );
}
