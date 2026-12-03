'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaBriefcase, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

interface Position {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export default function AnimatedPositionsList({ positions }: { positions: Position[] }) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {positions.map((position, index) => (
        <motion.div
          key={position.title}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white dark:bg-black p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {position.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">{position.description}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <FaBriefcase className="text-primary-500" />
                  {position.department}
                </span>
                <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <FaMapMarkerAlt className="text-primary-500" />
                  {position.location}
                </span>
                <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <FaClock className="text-primary-500" />
                  {position.type}
                </span>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 to-secondary-500 hover:shadow-lg transition-all duration-300 whitespace-nowrap"
            >
              Apply Now
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
