import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer({ open, onClose }) {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-carbon_black/40 z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-tea_green-900 z-[90] flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-dusty_olive-800/60">
              <span className="font-display text-xl text-carbon_black tracking-tight">
                Your bag {items.length > 0 && `(${items.length})`}
              </span>
              <button onClick={onClose} aria-label="Close cart">
                <X size={20} strokeWidth={1.5} className="text-carbon_black" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <ShoppingBag size={32} strokeWidth={1} className="text-carbon_black/30 mb-4" />
                <p className="font-display text-xl text-carbon_black mb-2">
                  Your bag is empty
                </p>
                <p className="font-sans text-[13px] text-carbon_black/55 mb-6">
                  Pieces you add will show up here.
                </p>
                <button
                  onClick={onClose}
                  className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black border-b border-carbon_black/40 pb-0.5"
                >
                  Continue browsing
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-4">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={onClose}
                        className="relative w-20 h-24 flex-shrink-0 overflow-hidden bg-tea_green-700"
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${item.id}`}
                              onClick={onClose}
                              className="font-sans text-[13.5px] text-carbon_black hover:underline"
                            >
                              {item.name}
                            </Link>
                            <p className="font-sans text-[12px] text-carbon_black/55 mt-0.5">
                              {item.color} &middot; Size {item.size}
                            </p>
                          </div>
                          <p className="font-mono text-[13px] text-carbon_black whitespace-nowrap">
                            ${item.price * item.quantity}
                          </p>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex items-center border border-carbon_black/25">
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))
                              }
                              className="w-7 h-7 flex items-center justify-center text-carbon_black/70 hover:text-carbon_black transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} strokeWidth={1.5} />
                            </button>
                            <span className="w-7 text-center font-mono text-[12px] text-carbon_black">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity + 1)
                              }
                              className="w-7 h-7 flex items-center justify-center text-carbon_black/70 hover:text-carbon_black transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} strokeWidth={1.5} />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="font-sans text-[11.5px] uppercase tracking-[0.08em] text-carbon_black/50 hover:text-carbon_black transition-colors underline underline-offset-2"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dusty_olive-800/60 px-6 py-6">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-sans text-[13px] text-carbon_black/70">Subtotal</span>
                    <span className="font-mono text-[15px] text-carbon_black">${cartTotal}</span>
                  </div>
                  <p className="font-sans text-[12px] text-carbon_black/50 mb-5">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <Link
                    to="/checkout"
                    onClick={onClose}
                    className="block w-full text-center bg-carbon_black text-tea_green-900 py-4 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}