"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const blogPosts = [
  {
    title: "The Future of Web Development in 2025",
    excerpt: "Explore the emerging trends and technologies shaping the future of web development, from AI integration to edge computing.",
    category: "Technology",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    slug: "future-of-web-development-2025",
  },
  {
    title: "Building Scalable Cloud Architecture",
    excerpt: "Learn best practices for designing cloud infrastructure that can grow with your business needs and handle traffic spikes.",
    category: "Cloud",
    date: "Jan 10, 2025",
    readTime: "8 min read",
    slug: "scalable-cloud-architecture",
  },
  {
    title: "AI in Business: Practical Applications",
    excerpt: "Discover how businesses are leveraging artificial intelligence to improve operations, customer experience, and decision-making.",
    category: "AI",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    slug: "ai-business-applications",
  },
];

export function BlogPreviewSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">
              Our Blog
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              Latest Insights
            </h2>
          </div>
          <Link href="/blog" className="mt-4 md:mt-0">
            <Button variant="ghost" className="text-cyan-500 hover:text-cyan-400">
              View All Posts
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <Card className="h-full bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <Badge className="mb-4 bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                      {post.category}
                    </Badge>
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span className="mr-4">{post.date}</span>
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
