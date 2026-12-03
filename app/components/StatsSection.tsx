"use client";

import { motion } from "framer-motion";
import CountUp from "@/app/components/CountUp";
import { yearsSinceFounding } from "@/app/utils/companyAge";

const stats = [
  { number: "800+", label: "Projects Delivered" },
  { number: "100+", label: "Happy Clients" },
  { number: "15+", label: "Countries Served" },
  { number: `${yearsSinceFounding}+`, label: "Years Experience" },
];

export default function StatsSection() {
  return (
    <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          <div className="text-4xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent mb-2">
            <CountUp value={stat.number} />
          </div>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}