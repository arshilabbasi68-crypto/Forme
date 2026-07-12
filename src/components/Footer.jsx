import { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-tea_green-900 border-t border-dusty_olive-800/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-12 mb-16">
          <div className="col-span-2">
            <span className="font-display text-2xl tracking-[0.2em] text-carbon_black block mb-4">
              FORME
            </span>
            <p className="font-sans text-[13.5px] text-carbon_black/60 leading-relaxed max-w-xs mb-6">
              Considered clothing for everyday wear, cut from natural fibres
              in a palette borrowed from the field.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="#"
                aria-label="Forme on Instagram"
                className="font-sans text-[12px] tracking-[0.05em] text-carbon_black/60 hover:text-carbon_black transition-colors"
              >
                IG
              </a>
              <a
                href="#"
                aria-label="Forme on Facebook"
                className="font-sans text-[12px] tracking-[0.05em] text-carbon_black/60 hover:text-carbon_black transition-colors"
              >
                FB
              </a>
              <a
                href="#"
                aria-label="Forme on Youtube"
                className="font-sans text-[12px] tracking-[0.05em] text-carbon_black/60 hover:text-carbon_black transition-colors"
              >
                YT
              </a>
            </div>
          </div>

          <FooterColumn
            title="Shop"
            links={[
              { label: "New arrivals", to: "/shop?filter=new" },
              { label: "Women", to: "/shop?category=women" },
              { label: "Men", to: "/shop?category=men" },
              { label: "Accessories", to: "/shop?category=accessories" },
            ]}
          />

          <FooterColumn
            title="Company"
            links={[
              { label: "Our story", to: "/journal" },
              { label: "Sustainability", to: "/journal" },
              { label: "Careers", to: "/journal" },
              { label: "Journal", to: "/journal" },
            ]}
          />

          <div>
            <p className="font-mono text-[11px] tracking-[0.15em] text-dusty_olive_deep-500 mb-4">
              STAY IN TOUCH
            </p>
            {subscribed ? (
              <p className="font-sans text-[13.5px] text-carbon_black/70">
                You&rsquo;re on the list &mdash; welcome.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border border-carbon_black/25 px-3.5 py-2.5 font-sans text-[13px] text-carbon_black placeholder:text-carbon_black/40 focus:outline-none focus:border-carbon_black transition-colors"
                />
                <button
                  type="submit"
                  className="w-full bg-carbon_black text-tea_green-900 py-2.5 font-sans text-[12px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-dusty_olive-800/60">
          <p className="font-sans text-[12px] text-carbon_black/50">
            &copy; {new Date().getFullYear()} Forme. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="font-sans text-[12px] text-carbon_black/50 hover:text-carbon_black transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/"
              className="font-sans text-[12px] text-carbon_black/50 hover:text-carbon_black transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.15em] text-dusty_olive_deep-500 mb-4">
        {title.toUpperCase()}
      </p>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className="font-sans text-[13.5px] text-carbon_black/65 hover:text-carbon_black transition-colors w-fit"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}