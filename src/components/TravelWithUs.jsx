import React from "react";

import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

export default function TravelWithUs() {
  return (
    <section id="travel" className="bg-emerald-50 py-24 relative">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 relative"
      >
        <motion.div
          variants={item}
          className="bg-white rounded-[50px] shadow-2xl p-12 md:w-[60%] ml-auto"
        >
          <h2 className="text-3xl font-playfair">Travel with us</h2>
          <p className="mt-6 text-gray-600">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </p>
          <a
            href="#"
            className="inline-block mt-6 bg-emerald-700 text-white px-8 py-3 rounded-full"
          >
            Learn More
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="absolute left-6 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-cover"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1470770841072-f978cf4d019e)",
          }}
        />
      </motion.div>
    </section>
  );
}
