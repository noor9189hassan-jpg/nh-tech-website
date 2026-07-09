"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    title: "The Future of Web Development in 2025",
    excerpt: "Explore the emerging trends and technologies shaping the future of web development, from AI integration to edge computing.",
    category: "Technology",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    slug: "future-of-web-development-2025",
    featured: true,
  },
  {
    title: "Building Scalable Cloud Architecture",
    excerpt: "Learn best practices for designing cloud infrastructure that can grow with your business needs and handle traffic spikes.",
    category: "Cloud",
    date: "Jan 10, 2025",
    readTime: "8 min read",
    slug: "scalable-cloud-architecture",
    featured: false,
  },
  {
    title: "AI in Business: Practical Applications",
    excerpt: "Discover how businesses are leveraging artificial intelligence to improve operations, customer experience, and decision-making.",
    category: "AI",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    slug: "ai-business-applications",
    featured: false,
  },
  {
    title: "React Server Components Explained",
    excerpt: "A comprehensive guide to understanding React Server Components and how they improve application performance.",
    category: "Development",
    date: "Dec 28, 2024",
    readTime: "10 min read",
    slug: "react-server-components",
    featured: false,
  },
  {
    title: "Cybersecurity Best Practices for 2025",
    excerpt: "Essential security measures every business should implement to protect their digital assets and customer data.",
    category: "Security",
    date: "Dec 20, 2024",
    readTime: "7 min read",
    slug: "cybersecurity-best-practices",
    featured: false,
  },
  {
    title: "Mobile-First Design Principles",
    excerpt: "Why mobile-first design is crucial and how to implement it effectively in your web projects.",
    category: "Design",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    slug: "mobile-first-design",
    featured: false,
  },
];

const categories = ["All", "Technology", "Cloud", "AI", "Development", "Security", "Design"];

export function BlogList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <section className="py-20 lg:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search and Filter */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-cyan-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && selectedCategory === "All" && !searchQuery && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="overflow-hidden bg-slate-950/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="aspect-video md:aspect-auto bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 flex items-center justify-center">
                    <span className="text-8xl font-bold text-cyan-500/20">
                      {featuredPost.title.charAt(0)}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-4 bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                      {featuredPost.category}
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-slate-400 mb-6">{featuredPost.excerpt}</p>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span className="mr-4">{featuredPost.date}</span>
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        )}

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <Card className="h-full bg-slate-950/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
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

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">
              No articles found matching your search.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
