"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Globe, 
  Smartphone, 
  Cloud, 
  Brain, 
  Shield, 
  Database,
  ArrowRight
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom web applications built with modern frameworks and best practices. Responsive, fast, and scalable solutions.",
    features: ["React & Next.js", "Node.js Backend", "API Development", "Progressive Web Apps"],
    href: "/services#web",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android. Engaging user experiences that drive results.",
    features: ["iOS & Android", "React Native", "Flutter", "App Store Publishing"],
    href: "/services#mobile",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Cloud migration, infrastructure setup, and DevOps solutions. Optimize your operations with scalable cloud architecture.",
    features: ["AWS & Azure", "Cloud Migration", "DevOps", "Serverless"],
    href: "/services#cloud",
  },
  {
    icon: Brain,
    title: "AI Solutions",
    description: "Machine learning and AI integration to automate processes and gain insights from your data.",
    features: ["Machine Learning", "Data Analytics", "Chatbots", "Predictive Models"],
    href: "/services#ai",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security assessments and solutions to protect your digital assets and customer data.",
    features: ["Security Audits", "Penetration Testing", "Compliance", "Monitoring"],
    href: "/services#security",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Database design, data pipelines, and analytics solutions to unlock the power of your data.",
    features: ["Database Design", "ETL Pipelines", "Big Data", "Business Intelligence"],
    href: "/services#data",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-slate-900">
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
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Solutions We Offer
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            From concept to deployment, we provide end-to-end technology solutions 
            tailored to your unique business needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-950/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 flex items-center justify-center mb-6 group-hover:from-cyan-500/30 group-hover:to-cyan-600/20 transition-all">
                    <service.icon className="w-7 h-7 text-cyan-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{service.description}</p>
                  
                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href={service.href}>
                    <Button variant="ghost" className="p-0 h-auto text-cyan-500 hover:text-cyan-400 hover:bg-transparent group/btn">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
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
          <Link href="/services">
            <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500/10">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
