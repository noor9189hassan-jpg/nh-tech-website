"use client";

import { motion } from "framer-motion";
import { Lightbulb, PenTool, Code2, Rocket, Headphones } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Discovery",
    description: "We start by understanding your business, goals, and requirements through in-depth consultations.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Our design team creates wireframes and prototypes that visualize the solution before development.",
  },
  {
    icon: Code2,
    title: "Development",
    description: "We build your solution using modern technologies and agile methodologies for rapid delivery.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "After thorough testing, we deploy your solution and ensure a smooth go-live process.",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "We provide ongoing maintenance and support to keep your solution running optimally.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-950">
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
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            How We Work
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Our proven methodology ensures successful project delivery, 
            from initial concept to final deployment and beyond.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500/20 via-cyan-500/50 to-cyan-500/20 -translate-y-1/2" />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mx-auto relative z-10">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-800 border border-cyan-500/50 flex items-center justify-center text-xs text-cyan-500 font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
