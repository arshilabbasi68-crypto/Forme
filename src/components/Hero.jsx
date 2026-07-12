import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-tea_green-900 overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center min-h-[calc(100vh-5rem)]">
        <div className="md:col-span-6 lg:col-span-5 relative z-10 py-16 md:py-0">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="block font-mono text-[12px] tracking-[0.2em] text-dusty_olive_deep-500 mb-6"
          >
            N&deg;001 &mdash; AUTUMN COLLECTION
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display text-carbon_black leading-[0.95] text-[15vw] md:text-[4.6vw] lg:text-[4.2vw] tracking-tight"
          >
            Quiet
            <br />
            clothes for
            <br />
            <span className="italic text-dusty_olive_deep-500">loud</span> lives
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-sans text-[15px] md:text-base text-carbon_black/70 leading-relaxed max-w-sm mt-8"
          >
            Considered silhouettes, natural fibres, and a palette borrowed
            from the field. Forme is built to be worn, not worshipped.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="flex items-center gap-6 mt-10"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 bg-carbon_black text-tea_green-900 px-7 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Shop the collection
            </Link>
            <a
              href="#story"
              className="inline-flex items-center gap-1.5 font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black/70 hover:text-carbon_black transition-colors group"
            >
              Our story
              <ArrowDownRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 lg:col-span-7 relative h-[55vh] md:h-[calc(100vh-5rem)] md:-mr-10 lg:-mr-10"
        >
          <div className="relative w-full h-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1600&auto=format&fit=crop"
              alt="Forme autumn collection, model wearing tailored sage-toned outerwear"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-carbon_black/5" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-tea_green-900/90 backdrop-blur-sm px-5 py-4 max-w-[220px]"
          >
            <p className="font-mono text-[10px] tracking-[0.15em] text-dusty_olive_deep-500 mb-1">
              LOOK 014
            </p>
            <p className="font-sans text-[13px] text-carbon_black/80 leading-snug">
              Wool overcoat in Sage, styled with the Field trouser.
            </p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="hidden md:flex absolute bottom-8 left-10 items-center gap-3"
      >
        <span className="w-8 h-px bg-carbon_black/30" />
        <span className="font-sans text-[11px] uppercase tracking-[0.15em] text-carbon_black/50">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}