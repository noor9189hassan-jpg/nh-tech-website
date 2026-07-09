"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small projects and startups",
    price: 999,
    period: "per project",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form",
      "1 revision round",
      "30 days support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses",
    price: 2499,
    period: "per project",
    features: [
      "Up to 15 pages",
      "Custom design",
      "Advanced SEO",
      "CMS integration",
      "Analytics setup",
      "3 revision rounds",
      "90 days support",
      "Performance optimization",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large-scale applications",
    price: 4999,
    period: "per project",
    features: [
      "Unlimited pages",
      "Premium design",
      "Full SEO package",
      "Custom integrations",
      "Advanced analytics",
      "Unlimited revisions",
      "1 year support",
      "Priority maintenance",
      "Dedicated account manager",
    ],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-slate-950">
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
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Transparent Pricing
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Choose the perfect plan for your project. All plans include our 
            commitment to quality and excellence.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={plan.popular ? "md:-mt-4 md:mb-4" : ""}
            >
              <Card
                className={`h-full relative ${
                  plan.popular
                    ? "bg-gradient-to-b from-cyan-950/50 to-slate-900/50 border-cyan-500/50"
                    : "bg-slate-900/50 border-slate-800"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-600 hover:bg-cyan-600">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-0">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    {plan.description}
                  </p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">
                      ${plan.price.toLocaleString()}
                    </span>
                    <span className="text-slate-400 ml-2">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check
                          className={`w-5 h-5 mr-3 flex-shrink-0 ${
                            plan.popular ? "text-cyan-500" : "text-green-500"
                          }`}
                        />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-cyan-600 hover:bg-cyan-700"
                          : "bg-slate-800 hover:bg-slate-700"
                      }`}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Custom Quote */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-slate-400 mb-4">
            Need a custom solution? Contact us for a personalized quote.
          </p>
          <Link href="/contact">
            <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
              Contact Sales
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
