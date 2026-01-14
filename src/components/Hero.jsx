import React from "react";
import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-center bg-cover text-center"
      style={{
        backgroundImage:
          "url(https://wallpaperaccess.com/full/31196.jpg)",
        minHeight: "850px",
      }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto pt-32"
      >
        <motion.h3
          variants={item}
          className="uppercase tracking-[5px] font-bold text-white text-lg"
        >
          In nature, nothing is perfect
        </motion.h3>

        <motion.h1
          variants={item}
          className="text-white font-playfair text-6xl font-bold mt-6"
        >
          and everything is perfect
        </motion.h1>

        <motion.a
          variants={item}
          href="#"
          className="inline-block mt-8 bg-emerald-700 text-white px-8 py-3 rounded-full uppercase text-sm tracking-wider"
        >
          Read More
        </motion.a>

        <motion.img
          variants={item}
          src="https://wallpaperaccess.com/full/31192.jpg"
          alt=""
          className="w-[460px] h-[490px] object-contain mx-auto mt-12"
        />
      </motion.div>
    </section>
  );
}
