"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To empower businesses with innovative technology solutions that drive growth, efficiency, and sustainable success in the digital age.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    description: "To be the leading technology partner for businesses worldwide, known for excellence, innovation, and transformative digital solutions.",
  },
  {
    icon: Users,
    title: "Our Values",
    description: "Integrity, innovation, collaboration, and customer-centricity guide everything we do. We believe in building lasting relationships.",
  },
  {
    icon: Award,
    title: "Our Excellence",
    description: "Award-winning team of experts dedicated to delivering exceptional results. Quality and precision in every project we undertake.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-slate-950">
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
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Who We Are
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            NH Tech is a leading technology company specializing in delivering 
            innovative digital solutions that help businesses thrive in the modern world.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 p-1">
              <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mx-auto mb-6">
                    <span className="text-white font-bold text-4xl">NH</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">NH Tech</h3>
                  <p className="text-slate-400">Innovation Meets Excellence</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-600/10 rounded-full blur-2xl" />
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Building the Future,{" "}
              <span className="text-cyan-500">One Solution at a Time</span>
            </h3>
            <div className="space-y-4 text-slate-400">
              <p>
                Founded with a vision to bridge the gap between complex technology 
                and business needs, NH Tech has grown into a trusted partner for 
                organizations seeking digital transformation.
              </p>
              <p>
                Our team of expert developers, designers, and strategists work 
                collaboratively to deliver solutions that not only meet but exceed 
                client expectations. We combine technical excellence with creative 
                thinking to solve real-world problems.
              </p>
              <p>
                From startups to enterprise-level corporations, we have helped 
                hundreds of businesses achieve their digital goals through 
                innovative web applications, mobile solutions, cloud infrastructure, 
                and AI-powered systems.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-900/50 border-slate-800 hover:border-cyan-500/50 transition-colors group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                    <value.icon className="w-6 h-6 text-cyan-500" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {value.title}
                  </h4>
                  <p className="text-slate-400 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
