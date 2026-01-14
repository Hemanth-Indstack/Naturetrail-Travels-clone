import React from "react";
import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

export default function FunSection() {
  return (
    <section
      id="fun"
      className="relative py-36 overflow-hidden bg-white"
    >
      {/* Background Shapes */}
      <div className="absolute left-0 top-24 w-[620px] h-[520px] bg-emerald-700/90 rounded-tr-[120px]" />
      <div className="absolute right-0 top-52 w-[480px] h-[420px] bg-emerald-100 rounded-bl-[120px]" />

      {/* Circle Image */}
      <div
        className="absolute left-1/2 top-40 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-cover bg-center shadow-2xl"
        style={{
          backgroundImage:
            "url(https://thumbs.dreamstime.com/b/beautiful-beach-complete-crystal-clear-waters-pristine-sands-picturesque-long-tail-boats-beautiful-beach-complete-288017741.jpg?w=768)",
        }}
      >
        {/* Overlay for calm look */}
        <div className="absolute inset-0 rounded-full bg-black/20" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative max-w-7xl mx-auto px-6"
      >
        {/* Main Card */}
        <motion.div
          variants={item}
          className="bg-emerald-700 text-white rounded-[48px] shadow-2xl max-w-md ml-auto mt-[340px] p-12 text-center"
        >
          <h2 className="text-3xl font-semibold">
            Do something fun
          </h2>

          <p className="mt-6 text-sm leading-relaxed opacity-90">
            Auctor eu augue ut lectus arcu. Sit amet tellus cras adipiscing.
            Malesuada proin libero nunc consequat interdum.
          </p>

          <p className="mt-4 text-xs italic opacity-80">
            Image from{" "}
            <a
              href="https://www.freepik.com/photos/nature"
              className="underline"
            >
              Freepik
            </a>
          </p>

          <a
            href="#"
            className="inline-block mt-8 bg-emerald-900 px-10 py-3 rounded-full uppercase tracking-widest text-xs transition hover:bg-emerald-800"
          >
            Read More
          </a>
        </motion.div>

        {/* Quote Box */}
        <motion.div
          variants={item}
          className="bg-white shadow-xl max-w-md rounded-2xl p-8 mt-16"
        >
          <p className="text-lg italic leading-relaxed text-gray-700">
            “Vivamus arcu felis bibendum ut tristique et. Habitant morbi tristique
            senectus et netus et malesuada fames.”
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
