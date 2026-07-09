"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What technologies do you specialize in?",
    answer: "We specialize in modern web technologies including React, Next.js, Node.js, Python, and various cloud platforms like AWS and Azure. Our team stays current with the latest industry trends to deliver cutting-edge solutions.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer comprehensive support and maintenance packages. This includes bug fixes, security updates, performance monitoring, and feature enhancements to keep your application running smoothly.",
  },
  {
    question: "What is your development process?",
    answer: "We follow an agile methodology with regular client check-ins. The process includes discovery, design, development, testing, deployment, and ongoing support. We keep you involved at every stage.",
  },
  {
    question: "Can you work with existing systems?",
    answer: "Absolutely. We have extensive experience integrating with existing systems, legacy applications, and third-party APIs. We ensure seamless integration while minimizing disruption to your operations.",
  },
  {
    question: "How do you handle project communication?",
    answer: "We use modern project management tools and maintain regular communication through scheduled meetings, progress reports, and a dedicated project manager. You will always know the status of your project.",
  },
  {
    question: "What industries do you serve?",
    answer: "We work across various industries including healthcare, finance, retail, manufacturing, and technology. Our diverse experience allows us to bring best practices from different sectors to your project.",
  },
  {
    question: "Do you offer fixed-price or hourly billing?",
    answer: "We offer both options depending on project requirements. Fixed-price works well for clearly defined scopes, while hourly billing offers flexibility for evolving projects. We discuss the best approach during consultation.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Have questions? We have answers. If you do not find what you are looking for, 
            feel free to contact us.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-white hover:text-cyan-400">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
