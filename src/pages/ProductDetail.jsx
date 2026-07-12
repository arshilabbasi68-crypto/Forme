import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-tea_green-900 pt-40 text-center px-6">
        <p className="font-display text-3xl text-carbon_black mb-4">
          We couldn&rsquo;t find that piece
        </p>
        <Link
          to="/shop"
          className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black border-b border-carbon_black/40 pb-0.5"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const images = [product.img, product.imgHover];
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-tea_green-900 pt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-14">
        <div className="flex items-center gap-2 font-sans text-[12px] text-carbon_black/45 mb-8 md:mb-10">
          <Link to="/shop" className="hover:text-carbon_black transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="capitalize">{product.category}</span>
          <span>/</span>
          <span className="text-carbon_black/75">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <div className="relative aspect-[4/5] bg-tea_green-700 overflow-hidden mb-3">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage]}
                  alt={`${product.name} in ${product.color}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <span className="absolute top-5 left-5 font-mono text-[11px] tracking-[0.15em] text-carbon_black/70 bg-tea_green-900/90 px-3 py-1.5">
                N&deg;{product.id}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[4/5] overflow-hidden bg-tea_green-700 border transition-colors ${
                    activeImage === i
                      ? "border-carbon_black"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:pt-2">
            <span className="block font-mono text-[11px] tracking-[0.2em] text-dusty_olive_deep-500 mb-4">
              LOOK {product.id}
            </span>

            <h1 className="font-display text-3xl md:text-4xl text-carbon_black tracking-tight leading-tight mb-2">
              {product.name}
            </h1>
            <p className="font-sans text-[14px] text-carbon_black/55 mb-6">
              {product.color}
            </p>
            <p className="font-mono text-2xl text-carbon_black mb-8">
              ${product.price}
            </p>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-carbon_black/70">
                  Size
                </span>
                <button className="font-sans text-[12px] text-carbon_black/50 underline underline-offset-2 hover:text-carbon_black transition-colors">
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] px-4 py-2.5 font-sans text-[13px] border transition-colors ${
                      selectedSize === size
                        ? "bg-carbon_black text-tea_green-900 border-carbon_black"
                        : "border-carbon_black/25 text-carbon_black hover:border-carbon_black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <span className="block font-sans text-[12px] uppercase tracking-[0.1em] text-carbon_black/70 mb-3">
                Quantity
              </span>
              <div className="inline-flex items-center border border-carbon_black/25">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-carbon_black/70 hover:text-carbon_black transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span className="w-10 text-center font-mono text-[14px] text-carbon_black">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-carbon_black/70 hover:text-carbon_black transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-4 font-sans text-[13px] uppercase tracking-[0.1em] transition-all duration-300 flex items-center justify-center gap-2 ${
                !selectedSize
                  ? "bg-carbon_black/15 text-carbon_black/40 cursor-not-allowed"
                  : added
                  ? "bg-dusty_olive_deep-500 text-tea_green-900"
                  : "bg-carbon_black text-tea_green-900 hover:-translate-y-0.5"
              }`}
            >
              {added ? (
                <>
                  <Check size={15} strokeWidth={2} /> Added to cart
                </>
              ) : selectedSize ? (
                "Add to cart"
              ) : (
                "Select a size"
              )}
            </button>

            <div className="mt-8 pt-6 border-t border-dusty_olive-800/60">
              <p className="font-sans text-[14px] text-carbon_black/70 leading-relaxed">
                Cut from a heavyweight natural fibre in {product.color.toLowerCase()},
                finished with tonal stitching and horn buttons. Designed for
                everyday wear, built to hold its shape over years, not seasons.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-1.5 font-sans text-[12.5px] text-carbon_black/55">
              <p>Free shipping on orders over $200</p>
              <p>Returns accepted within 30 days</p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h2 className="font-display text-2xl md:text-3xl text-carbon_black tracking-tight mb-8 md:mb-10">
              You may also like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}