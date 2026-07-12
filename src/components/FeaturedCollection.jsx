import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const PRODUCTS = [
  {
    id: "014",
    name: "Wool Overcoat",
    color: "Sage",
    price: "$420",
    img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200&auto=format&fit=crop",
    imgHover: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "021",
    name: "Field Trouser",
    color: "Olive",
    price: "$185",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop",
    imgHover: "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "008",
    name: "Linen Shirt",
    color: "Stone",
    price: "$140",
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    imgHover: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "032",
    name: "Knit Vest",
    color: "Moss",
    price: "$165",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop",
    imgHover: "https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?q=80&w=1200&auto=format&fit=crop",
  },
];

function ProductCard({ product, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col ${className}`}
    >
      <Link
        to={`/product/${product.id}`}
        className="relative block overflow-hidden bg-tea_green-700 aspect-[3/4] md:aspect-auto md:flex-1"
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
        <p className="font-mono text-[13px] text-carbon_black/80">{product.price}</p>
      </Link>
    </motion.div>
  );
}

export default function FeaturedCollection() {
  return (
    <section className="bg-tea_green-900 px-6 md:px-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <span className="block font-mono text-[11px] tracking-[0.2em] text-dusty_olive_deep-500 mb-3">
              CURATED
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-carbon_black tracking-tight">
              This week&rsquo;s looks
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:block font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black/70 hover:text-carbon_black transition-colors border-b border-carbon_black/30 hover:border-carbon_black pb-0.5"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 md:h-[720px]">
          <ProductCard product={PRODUCTS[0]} className="col-span-2 md:col-span-2 md:row-span-2" />
          <ProductCard product={PRODUCTS[1]} className="col-span-1 md:col-span-1 md:row-span-1" />
          <ProductCard product={PRODUCTS[2]} className="col-span-1 md:col-span-1 md:row-span-1" />
          <ProductCard product={PRODUCTS[3]} className="col-span-2 md:col-span-2 md:row-span-1" />
        </div>

        <Link
          to="/shop"
          className="md:hidden mt-10 inline-block font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black/70 border-b border-carbon_black/30"
        >
          View all
        </Link>
      </div>
    </section>
  );
}