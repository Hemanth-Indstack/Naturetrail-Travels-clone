import React from "react";
import { motion } from "framer-motion";
import { container, item } from "../animations/fadeUp";

const services = [
  {
    title: "Flights",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Hotels",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Transfers",
    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Activities",
    img: "https://www.honeymoonbug.com/blog/wp-content/uploads/2022/03/Adventure-Activities-in-Kerala-768x481.jpg",
  },
  {
    title: "Hiking",
    img: "https://th.bing.com/th/id/OIP.IBsZsD-d9Tg2COh-YBxptwHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Attractions",
    img: "https://tse4.mm.bing.net/th/id/OIP.vgnOqpNMLi1wk1qrusv73wHaHa?w=744&h=744&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Adventure",
    img: "https://tse1.mm.bing.net/th/id/OIP.paqWtcoAwA50F4Nw7BQ99AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Climbing",
    img: "https://tse1.mm.bing.net/th/id/OIP.cMNNGWu1tj2zwt49aY_t2gHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Cycling",
    img: "https://tse2.mm.bing.net/th/id/OIP.ThV0xTZb2ISSZaym8-ukoAHaEz?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-cover bg-center py-28"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=80)",
      }}
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 gap-10"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative h-[260px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
            style={{
              backgroundImage: `url(${service.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300" />

            {/* Text */}
            <div className="relative z-10 h-full flex items-center justify-center">
              <h4 className="text-white uppercase tracking-widest font-semibold text-sm text-center">
                {service.title}
              </h4>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
