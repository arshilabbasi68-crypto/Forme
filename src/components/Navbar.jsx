import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";

const NAV_LINKS = [
  { label: "New Arrivals", to: "/shop?filter=new" },
  { label: "Women", to: "/shop?category=women" },
  { label: "Men", to: "/shop?category=men" },
  { label: "Accessories", to: "/shop?category=accessories" },
  { label: "Journal", to: "/journal" },
];

export default function Navbar({ cartCount = 0, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-tea_green-900/90 backdrop-blur-md border-b border-dusty_olive-800/50"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 h-20 grid grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center gap-8">
            <button
              className="md:hidden text-carbon_black"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>

            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.slice(0, 2).map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="font-sans text-[12px] tracking-[0.12em] uppercase text-carbon_black/75 hover:text-carbon_black transition-colors relative group whitespace-nowrap"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-dusty_olive_deep-500 transition-all duration-300 ease-out group-hover:w-full" />
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/"
            className="font-display text-[24px] md:text-[28px] tracking-[0.2em] text-carbon_black select-none whitespace-nowrap px-4"
          >
            FORME
          </Link>

          <div className="flex items-center justify-end gap-8">
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.slice(2, 4).map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="font-sans text-[12px] tracking-[0.12em] uppercase text-carbon_black/75 hover:text-carbon_black transition-colors relative group whitespace-nowrap"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-dusty_olive_deep-500 transition-all duration-300 ease-out group-hover:w-full" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <button
                className="hidden sm:block text-carbon_black/75 hover:text-carbon_black transition-colors"
                aria-label="Search"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>
              <Link
                to="/account"
                className="hidden sm:block text-carbon_black/75 hover:text-carbon_black transition-colors"
                aria-label="Account"
              >
                <User size={18} strokeWidth={1.5} />
              </Link>
              <button
                className="relative text-carbon_black/75 hover:text-carbon_black transition-colors"
                aria-label="Cart"
                onClick={onCartClick}
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-dusty_olive_deep-500 text-tea_green-900 text-[9px] font-mono leading-none"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>

        {!scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-carbon_black/10" />
        )}
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-carbon_black/40 z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[82%] max-w-xs bg-tea_green-900 z-[70] px-8 py-8 flex flex-col"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            >
              <div className="flex items-center justify-between mb-14">
                <span className="font-display text-xl tracking-[0.2em] text-carbon_black">
                  FORME
                </span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X size={22} strokeWidth={1.5} className="text-carbon_black" />
                </button>
              </div>

              <div className="flex flex-col gap-7">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: "easeOut" }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-[26px] text-carbon_black"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-6 pt-8 border-t border-dusty_olive-800/60">
                <Link
                  to="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.1em] text-carbon_black/75"
                >
                  <User size={16} strokeWidth={1.5} /> Account
                </Link>
                <button className="flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.1em] text-carbon_black/75">
                  <Search size={16} strokeWidth={1.5} /> Search
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}