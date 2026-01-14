import React from "react";
import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

export default function Newsletter() {
  return (
    <section id="contact" className="bg-emerald-50 py-28">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-xl mx-auto px-6"
      >
        <motion.div
          variants={item}
          className="bg-white rounded-3xl shadow-2xl p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Join Our Newsletter
          </h2>

          <p className="text-sm text-gray-500 mb-8">
            Get updates, travel inspiration, and exclusive offers straight to
            your inbox.
          </p>

          <form className="space-y-4">
            <input
              className="w-full p-3 rounded-lg bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
              placeholder="Name"
            />

            <input
              className="w-full p-3 rounded-lg bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
              placeholder="Email"
            />

            <textarea
              rows="4"
              className="w-full p-3 rounded-lg bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition"
              placeholder="Message"
            />

            <button
              type="submit"
              className="w-full bg-emerald-700 text-white py-3 rounded-lg uppercase tracking-widest text-sm transition hover:bg-emerald-800"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}
