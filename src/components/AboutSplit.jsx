import React from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { container, item } from "../animations/fadeUp";

function Counter({ value, suffix }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest)
  );

  React.useEffect(() => {
    if (isInView) {
      motionValue.set(0);

      animate(motionValue, value, {
        duration: 1.8,
        ease: "easeOut",
      });
    }
  }, [isInView, value, motionValue]);

  return (
    <h3 ref={ref} className="text-6xl font-bold">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </h3>
  );
}

export default function AboutSplit() {
  return (
    <section id="about" className="bg-emerald-700 py-28">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 text-white"
      >
        {/* Left */}
        <motion.div variants={item}>
          <h5 className="uppercase tracking-widest text-sm opacity-80">
            About us
          </h5>

          <h2 className="text-4xl md:text-5xl font-semibold mt-6 leading-tight">
            Working with a reputable travel agent takes the stress out of travel
          </h2>
        </motion.div>

        {/* Right */}
        <motion.div variants={item}>
          <p className="text-base opacity-90 leading-relaxed">
            Everything that can be necessary to create and manage new projects
            in modern conditions. We provide reliable solutions that help
            travelers enjoy stress-free journeys.
          </p>

          <div className="grid grid-cols-2 gap-12 mt-12">
            <div>
              <Counter value={50} suffix="%" />
              <p className="text-sm mt-2 opacity-80">
                Sample description
              </p>
            </div>

            <div>
              <Counter value={99} suffix="%" />
              <p className="text-sm mt-2 opacity-80">
                Sample description
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
