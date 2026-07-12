import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Check } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, CATEGORIES, SIZES } from "../data/products";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategory = searchParams.get("category") || "all";
  const activeSize = searchParams.get("size") || "all";
  const activeSort = searchParams.get("sort") || "featured";

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearFilters = () => setSearchParams({});

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (activeSize !== "all") {
      list = list.filter((p) => p.sizes.includes(activeSize));
    }

    if (activeSort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (activeSort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (activeSort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    return list;
  }, [activeCategory, activeSize, activeSort]);

  const hasActiveFilters = activeCategory !== "all" || activeSize !== "all";

  return (
    <div className="min-h-screen bg-tea_green-900 pt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="mb-10 md:mb-14">
          <span className="block font-mono text-[11px] tracking-[0.2em] text-dusty_olive_deep-500 mb-3">
            {filtered.length} {filtered.length === 1 ? "PIECE" : "PIECES"}
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-carbon_black tracking-tight">
            Shop the collection
          </h1>
        </div>

        <div className="flex md:hidden items-center justify-between mb-8">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="flex items-center gap-2 font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black border-b border-carbon_black/40 pb-1"
          >
            <SlidersHorizontal size={15} strokeWidth={1.5} />
            Filter &amp; sort
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10 md:gap-14">
          <aside className="hidden md:block">
            <FilterPanel
              activeCategory={activeCategory}
              activeSize={activeSize}
              activeSort={activeSort}
              updateParam={updateParam}
              clearFilters={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="py-24 text-center">
                <p className="font-display text-2xl text-carbon_black mb-3">
                  Nothing matches yet
                </p>
                <p className="font-sans text-sm text-carbon_black/60 mb-6">
                  Try clearing a filter to see more pieces.
                </p>
                <button
                  onClick={clearFilters}
                  className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black border-b border-carbon_black/40 pb-0.5"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-carbon_black/40 z-[60] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-tea_green-900 z-[70] px-6 py-8 overflow-y-auto md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-xl text-carbon_black">Filter &amp; sort</span>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X size={22} strokeWidth={1.5} className="text-carbon_black" />
                </button>
              </div>
              <FilterPanel
                activeCategory={activeCategory}
                activeSize={activeSize}
                activeSort={activeSort}
                updateParam={updateParam}
                clearFilters={clearFilters}
                hasActiveFilters={hasActiveFilters}
              />
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full mt-10 bg-carbon_black text-tea_green-900 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em]"
              >
                Show {filtered.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterPanel({
  activeCategory,
  activeSize,
  activeSort,
  updateParam,
  clearFilters,
  hasActiveFilters,
}) {
  return (
    <div className="flex flex-col gap-10">
      <FilterGroup title="Category">
        <FilterOption
          label="All"
          active={activeCategory === "all"}
          onClick={() => updateParam("category", "all")}
        />
        {CATEGORIES.map((cat) => (
          <FilterOption
            key={cat}
            label={cat.charAt(0).toUpperCase() + cat.slice(1)}
            active={activeCategory === cat}
            onClick={() => updateParam("category", cat)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        <FilterOption
          label="All"
          active={activeSize === "all"}
          onClick={() => updateParam("size", "all")}
        />
        {SIZES.map((size) => (
          <FilterOption
            key={size}
            label={size}
            active={activeSize === size}
            onClick={() => updateParam("size", size)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Sort by">
        {SORT_OPTIONS.map((opt) => (
          <FilterOption
            key={opt.value}
            label={opt.label}
            active={activeSort === opt.value}
            onClick={() => updateParam("sort", opt.value)}
          />
        ))}
      </FilterGroup>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="self-start font-sans text-[12px] uppercase tracking-[0.1em] text-carbon_black/60 hover:text-carbon_black border-b border-carbon_black/30 pb-0.5"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.15em] text-dusty_olive_deep-500 mb-4">
        {title.toUpperCase()}
      </p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function FilterOption({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2.5 font-sans text-[14px] text-left transition-colors"
    >
      <span
        className={`w-4 h-4 flex items-center justify-center border transition-colors ${
          active
            ? "bg-carbon_black border-carbon_black"
            : "border-carbon_black/30"
        }`}
      >
        {active && <Check size={11} strokeWidth={2.5} className="text-tea_green-900" />}
      </span>
      <span className={active ? "text-carbon_black" : "text-carbon_black/65"}>{label}</span>
    </button>
  );
}