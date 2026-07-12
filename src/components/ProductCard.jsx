import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/product/${product.id}`}
        className="relative block overflow-hidden bg-tea_green-700 aspect-[3/4]"
      >
        <img
          src={product.img}
          alt={`${product.name} in ${product.color}`}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <img
          src={product.imgHover}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.15em] text-carbon_black/70 bg-tea_green-900/85 px-2.5 py-1">
          N&deg;{product.id}
        </span>

        {product.isNew && (
          <span className="absolute top-4 right-4 font-sans text-[10px] uppercase tracking-[0.1em] text-tea_green-900 bg-dusty_olive_deep-500 px-2.5 py-1">
            New
          </span>
        )}

        <button
          className="absolute bottom-4 right-4 w-9 h-9 flex items-center justify-center bg-tea_green-900 text-carbon_black opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-carbon_black hover:text-tea_green-900"
          aria-label={`Quick add ${product.name}`}
          onClick={(e) => e.preventDefault()}
        >
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </Link>

      <Link to={`/product/${product.id}`} className="flex items-baseline justify-between mt-4">
        <div>
          <p className="font-sans text-[13px] text-carbon_black">{product.name}</p>
          <p className="font-sans text-[12px] text-carbon_black/55 mt-0.5">{product.color}</p>
        </div>
        <p className="font-mono text-[13px] text-carbon_black/80">${product.price}</p>
      </Link>
    </motion.div>
  );
}
