import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { fadeInUp } from "../hooks";

export default function SectionTitle({ kicker, title, subtitle }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="mb-10 text-center sm:mb-12"
    >
      <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 soft-ring dark:bg-slate-900/60 dark:text-blue-300">
        <Sparkles size={12} />
        {kicker}
      </p>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-slate-100">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        {subtitle}
      </p>
    </motion.div>
  );
}
