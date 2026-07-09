"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "A full-featured e-commerce platform with real-time inventory, payment processing, and analytics dashboard.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    image: "/images/project-1.jpg",
    featured: true,
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Secure and intuitive mobile banking application with biometric authentication and real-time transactions.",
    technologies: ["React Native", "Node.js", "AWS"],
    image: "/images/project-2.jpg",
    featured: true,
  },
  {
    title: "AI Analytics Dashboard",
    category: "AI & Data",
    description: "Machine learning powered analytics platform providing actionable business insights and predictions.",
    technologies: ["Python", "TensorFlow", "React", "D3.js"],
    image: "/images/project-3.jpg",
    featured: false,
  },
  {
    title: "Cloud Migration",
    category: "Cloud Services",
    description: "Enterprise-scale cloud migration project reducing infrastructure costs by 40% and improving performance.",
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
    image: "/images/project-4.jpg",
    featured: false,
  },
  {
    title: "Healthcare Portal",
    category: "Web Development",
    description: "HIPAA-compliant patient management system with telemedicine capabilities and appointment scheduling.",
    technologies: ["Next.js", "Python", "PostgreSQL"],
    image: "/images/project-5.jpg",
    featured: true,
  },
  {
    title: "IoT Monitoring System",
    category: "IoT & Embedded",
    description: "Real-time IoT device monitoring and control system for industrial equipment management.",
    technologies: ["MQTT", "Node.js", "InfluxDB", "Grafana"],
    image: "/images/project-6.jpg",
    featured: false,
  },
];

export function PortfolioSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Explore our latest work and see how we have helped businesses 
            transform their digital presence.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {featuredProjects.slice(0, 2).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden bg-slate-900/50 border-slate-800 group hover:border-cyan-500/50 transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-6xl font-bold text-cyan-500/30">
                        {project.title.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <Link href="/portfolio">
                      <Button className="bg-cyan-600 hover:bg-cyan-700">
                        View Project
                        <ExternalLink className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs rounded bg-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...featuredProjects.slice(2), ...otherProjects].map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {project.category}
                  </Badge>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-xs rounded bg-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/portfolio">
            <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500/10">
              View All Projects
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
