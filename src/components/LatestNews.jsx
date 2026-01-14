import React from "react";
import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

const posts = [
  {
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    title: "The Secrets of Nature",
  },
  {
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    title: "Discover Hidden Trails",
  },
  {
    img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    title: "Exploring the Wild",
  },
];

export default function LatestNews() {
  return (
    <section id="news" className="bg-emerald-700 py-24">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 text-white"
      >
        {/* Title */}
        <motion.h2
          variants={item}
          className="text-4xl md:text-5xl text-center font-semibold mb-14"
        >
          Latest News
        </motion.h2>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              variants={item}
              className="bg-white text-black rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={post.img}
                alt={post.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-8">
                <h3 className="text-xl font-semibold leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-500 mt-3">
                  Fri Jun 19 2020 · Comments (0)
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Button */}
        <motion.a
          variants={item}
          href="#"
          className="inline-block mt-16 mx-auto border border-white px-10 py-3 rounded-full uppercase text-sm tracking-widest"
        >
          Learn More
        </motion.a>
      </motion.div>
    </section>
  );
}
