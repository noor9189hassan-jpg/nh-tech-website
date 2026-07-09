"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO",
    company: "TechStart Inc.",
    content: "NH Tech transformed our business with their exceptional web development services. The team's expertise and dedication exceeded our expectations. Our new platform has increased conversions by 150%.",
    rating: 5,
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    position: "CTO",
    company: "Global Finance Corp",
    content: "Working with NH Tech on our mobile banking app was a game-changer. Their attention to security and user experience is unmatched. The app now serves over 1 million users flawlessly.",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Emily Rodriguez",
    position: "Marketing Director",
    company: "Retail Solutions LLC",
    content: "The AI-powered analytics dashboard NH Tech built for us provides insights we never had before. It's transformed how we make decisions. Truly innovative work.",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "David Park",
    position: "Founder",
    company: "HealthPlus",
    content: "Our healthcare portal needed to be HIPAA compliant and user-friendly. NH Tech delivered both perfectly. Patient satisfaction scores have improved dramatically.",
    rating: 5,
    avatar: "DP",
  },
  {
    name: "Amanda Foster",
    position: "Operations Manager",
    company: "Manufacturing Pro",
    content: "The IoT monitoring system has reduced our equipment downtime by 60%. NH Tech's team understood our industrial needs and delivered a robust solution.",
    rating: 5,
    avatar: "AF",
  },
  {
    name: "James Wilson",
    position: "IT Director",
    company: "Enterprise Solutions",
    content: "Cloud migration can be daunting, but NH Tech made it seamless. We saved 40% on infrastructure costs and gained significant performance improvements.",
    rating: 5,
    avatar: "JW",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-slate-900">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Do not just take our word for it. Here is what our clients have to say 
            about working with NH Tech.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-950/50 border-slate-800 hover:border-cyan-500/30 transition-all duration-300">
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-cyan-500/30 mb-4" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    &quot;{testimonial.content}&quot;
                  </p>

                  {/* Author */}
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-white font-semibold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">
                        {testimonial.name}
                      </h4>
                      <p className="text-slate-400 text-sm">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
