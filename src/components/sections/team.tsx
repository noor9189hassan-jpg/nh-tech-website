"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

// SVG Icons
const LinkedinIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const TwitterIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const GithubIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
);

const teamMembers = [
  {
    name: "Nathan Hayes",
    role: "CEO & Founder",
    bio: "Visionary leader with 15+ years in tech. Former CTO at TechCorp.",
    initials: "NH",
  },
  {
    name: "Sarah Chen",
    role: "CTO",
    bio: "Expert in cloud architecture and AI. PhD in Computer Science from MIT.",
    initials: "SC",
  },
  {
    name: "Michael Rodriguez",
    role: "Lead Developer",
    bio: "Full-stack expert specializing in React and Node.js ecosystems.",
    initials: "MR",
  },
  {
    name: "Emily Watson",
    role: "Design Lead",
    bio: "Award-winning UX/UI designer with a passion for accessible design.",
    initials: "EW",
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    bio: "Cloud infrastructure specialist. AWS and Azure certified architect.",
    initials: "DK",
  },
  {
    name: "Amanda Foster",
    role: "Project Manager",
    bio: "PMP certified with expertise in agile methodologies and team leadership.",
    initials: "AF",
  },
];

export function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-32 bg-slate-900">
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
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Meet the Experts
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg">
            Our talented team brings together decades of experience in software 
            development, design, and technology innovation.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-950/50 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-105 transition-transform">
                    {member.initials}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-cyan-500 text-sm mb-3">{member.role}</p>
                  <p className="text-slate-400 text-sm mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-3">
                    <a
                      href="#"
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      <LinkedinIcon />
                    </a>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      <TwitterIcon />
                    </a>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      <GithubIcon />
                    </a>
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
