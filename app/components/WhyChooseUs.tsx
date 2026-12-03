"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaUsers,
  FaRocket,
  FaMedal,
  FaComments,
  FaLayerGroup,
  FaHandshake,
  FaStar,
} from "react-icons/fa";
import SectionBadge from "./SectionBadge";
import { yearsExperience } from "@/app/utils/companyAge";

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    {
      icon: FaUsers,
      title: "Dedicated Teams",
      description:
        "Your project gets 100% focused attention. We assign dedicated developers who work only on your project — no context switching, no delays, just deep focus on your goals every single day.",
      gradient: "from-primary-500 to-secondary-500",
    },
    {
      icon: FaRocket,
      title: "AI-Accelerated Development",
      description:
        "We use cutting-edge AI tools like GitHub Copilot and custom LLM pipelines to write better code faster, catch bugs early, and deliver production-ready software in significantly less time — without cutting corners.",
      gradient: "from-secondary-500 to-accent-500",
    },
    {
      icon: FaMedal,
      title: `${yearsExperience} Years of Proven Delivery`,
      description:
        "Since 2017, we've successfully delivered 800+ projects for startups, agencies, and enterprises across the US, UK, UAE, and India. We know exactly what it takes to go from a rough idea to a live, revenue-generating product.",
      gradient: "from-accent-500 to-primary-500",
    },
    {
      icon: FaComments,
      title: "Transparent Communication",
      description:
        "We provide daily progress updates, weekly sprint demos, and clear timelines from day one. No ghosting, no surprises — you always know exactly where your project stands and what's coming next",
      gradient: "from-primary-500 to-accent-500",
    },
    {
      icon: FaLayerGroup,
      title: "Full-Stack Capability",
      description:
        "Design, frontend, backend, DevOps, AI, and cloud — we own the complete stack. You get one team, one point of contact, and zero vendor coordination headaches. Faster delivery, cleaner communication.",
      gradient: "from-accent-500 to-secondary-500",
    },
    {
      icon: FaHandshake,
      title: "Long-Term Partnership",
      description:
        "80% of our clients come back for their next project — because we treat your success as our own. We don't disappear after launch. We stay, support, scale, and grow with you long-term",
      gradient: "from-secondary-500 to-primary-500",
    },
  ];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="relative py-16 bg-gray-100 dark:bg-[#111111] overflow-hidden cv-auto"
    >
      {/* Static Background - no animation for better performance */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-15 dark:opacity-8"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(249, 115, 22, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(239, 68, 68, 0.3) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <SectionBadge title="Why Choose Us" className="mb-4" />
          <h2 id="why-choose-us-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
            Why 100+ Clients Trust <span className="gradient-text">Kodion Software for Development</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            We don&apos;t just write code — we become part of your team,
            understand your goals, and build software that actually moves your
            business forward.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group glass-card relative overflow-hidden cursor-pointer"
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg relative overflow-hidden"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-90`}
                    />
                    <Icon className="text-3xl text-white relative z-10" />
                  </motion.div>

                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:gradient-text transition-all duration-300">
                    {reason.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                {/* Hover glow effect */}
                <div
                  className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500 rounded-full`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Client Satisfaction Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 sm:mt-20 max-w-7xl mx-auto rounded-2xl border border-orange-500/30 bg-white dark:bg-[#0a0a0a] p-8 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Left side */}
            <div className="lg:max-w-md">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5">
                <FaStar className="text-xl text-orange-500" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                98% Client Satisfaction Rate
              </h3>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
                Rated 4.9/5 across 800+ completed projects. Our clients
                don&apos;t just hire us once — they come back, refer others, and
                build long-term partnerships with our team.
              </p>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-10 sm:gap-14">
              {[
                { number: "4.9/5", label: "Client Rating" },
                { number: "100+", label: "Happy Clients" },
                { number: "98%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
