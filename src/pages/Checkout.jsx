import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

const STEPS = ["Address", "Shipping", "Payment"];

const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard", detail: "5–7 business days", price: 0 },
  { id: "express", label: "Express", detail: "2–3 business days", price: 18 },
  { id: "overnight", label: "Overnight", detail: "Next business day", price: 38 },
];

const inputClass =
  "w-full bg-transparent border border-carbon_black/25 px-4 py-3 font-sans text-[14px] text-carbon_black placeholder:text-carbon_black/40 focus:outline-none focus:border-carbon_black transition-colors";

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    zip: "",
    country: "",
  });
  const [payment, setPayment] = useState({ card: "", expiry: "", cvc: "" });

  const shippingCost =
    SHIPPING_OPTIONS.find((s) => s.id === shippingMethod)?.price ?? 0;
  const orderTotal = cartTotal + shippingCost;

  if (items.length === 0 && !placed) {
    return (
      <div className="min-h-screen bg-tea_green-900 pt-40 text-center px-6">
        <p className="font-display text-3xl text-carbon_black mb-4">
          Your bag is empty
        </p>
        <Link
          to="/shop"
          className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black border-b border-carbon_black/40 pb-0.5"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const handleAddressChange = (field) => (e) =>
    setAddress((prev) => ({ ...prev, [field]: e.target.value }));

  const handlePaymentChange = (field) => (e) =>
    setPayment((prev) => ({ ...prev, [field]: e.target.value }));

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-tea_green-900 pt-32 md:pt-40 px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-14 h-14 rounded-full bg-dusty_olive_deep-500 flex items-center justify-center mb-6"
        >
          <Check size={24} strokeWidth={2} className="text-tea_green-900" />
        </motion.div>
        <span className="font-mono text-[11px] tracking-[0.2em] text-dusty_olive_deep-500 mb-4">
          ORDER N&deg;{Math.floor(1000 + Math.random() * 9000)}
        </span>
        <h1 className="font-display text-4xl md:text-5xl text-carbon_black tracking-tight mb-4">
          Thank you, {address.firstName || "friend"}
        </h1>
        <p className="font-sans text-[15px] text-carbon_black/65 max-w-md mb-10">
          Your order is confirmed. A receipt has been sent to{" "}
          {address.email || "your inbox"}. We&rsquo;ll notify you as soon as it
          ships.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="bg-carbon_black text-tea_green-900 px-8 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tea_green-900 pt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 font-sans text-[12px] text-carbon_black/55 hover:text-carbon_black transition-colors mb-8"
        >
          <ChevronLeft size={14} strokeWidth={1.5} />
          Continue shopping
        </Link>

        <div className="flex items-center gap-3 mb-10 md:mb-14">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 flex items-center justify-center rounded-full font-mono text-[11px] transition-colors ${
                    i <= step
                      ? "bg-carbon_black text-tea_green-900"
                      : "bg-carbon_black/10 text-carbon_black/40"
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={`font-sans text-[13px] uppercase tracking-[0.08em] hidden sm:inline ${
                    i <= step ? "text-carbon_black" : "text-carbon_black/40"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span className="w-6 md:w-10 h-px bg-carbon_black/20" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-10 md:gap-16">
          <div>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.form
                  key="address"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    goNext();
                  }}
                >
                  <h2 className="font-display text-2xl text-carbon_black mb-6">
                    Shipping address
                  </h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <input
                      required
                      placeholder="First name"
                      value={address.firstName}
                      onChange={handleAddressChange("firstName")}
                      className={inputClass}
                    />
                    <input
                      required
                      placeholder="Last name"
                      value={address.lastName}
                      onChange={handleAddressChange("lastName")}
                      className={inputClass}
                    />
                  </div>
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    value={address.email}
                    onChange={handleAddressChange("email")}
                    className={`${inputClass} mb-4`}
                  />
                  <input
                    required
                    placeholder="Street address"
                    value={address.street}
                    onChange={handleAddressChange("street")}
                    className={`${inputClass} mb-4`}
                  />
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <input
                      required
                      placeholder="City"
                      value={address.city}
                      onChange={handleAddressChange("city")}
                      className={inputClass}
                    />
                    <input
                      required
                      placeholder="ZIP code"
                      value={address.zip}
                      onChange={handleAddressChange("zip")}
                      className={inputClass}
                    />
                    <input
                      required
                      placeholder="Country"
                      value={address.country}
                      onChange={handleAddressChange("country")}
                      className={inputClass}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-carbon_black text-tea_green-900 px-8 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Continue to shipping
                  </button>
                </motion.form>
              )}

              {step === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="font-display text-2xl text-carbon_black mb-6">
                    Shipping method
                  </h2>
                  <div className="flex flex-col gap-3 mb-8">
                    {SHIPPING_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setShippingMethod(option.id)}
                        className={`flex items-center justify-between px-5 py-4 border text-left transition-colors ${
                          shippingMethod === option.id
                            ? "border-carbon_black bg-tea_green-800"
                            : "border-carbon_black/20 hover:border-carbon_black/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              shippingMethod === option.id
                                ? "border-carbon_black"
                                : "border-carbon_black/30"
                            }`}
                          >
                            {shippingMethod === option.id && (
                              <span className="w-2 h-2 rounded-full bg-carbon_black" />
                            )}
                          </span>
                          <div>
                            <p className="font-sans text-[14px] text-carbon_black">
                              {option.label}
                            </p>
                            <p className="font-sans text-[12px] text-carbon_black/55">
                              {option.detail}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[13px] text-carbon_black">
                          {option.price === 0 ? "Free" : `$${option.price}`}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={goBack}
                      className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black/60 hover:text-carbon_black transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={goNext}
                      className="bg-carbon_black text-tea_green-900 px-8 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      Continue to payment
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.form
                  key="payment"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handlePlaceOrder}
                >
                  <h2 className="font-display text-2xl text-carbon_black mb-6">
                    Payment
                  </h2>
                  <input
                    required
                    placeholder="Card number"
                    value={payment.card}
                    onChange={handlePaymentChange("card")}
                    className={`${inputClass} mb-4`}
                  />
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <input
                      required
                      placeholder="MM / YY"
                      value={payment.expiry}
                      onChange={handlePaymentChange("expiry")}
                      className={inputClass}
                    />
                    <input
                      required
                      placeholder="CVC"
                      value={payment.cvc}
                      onChange={handlePaymentChange("cvc")}
                      className={inputClass}
                    />
                  </div>
                  <p className="font-sans text-[12px] text-carbon_black/45 mb-8">
                    This is a demo checkout — no real payment is processed.
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={goBack}
                      className="font-sans text-[13px] uppercase tracking-[0.1em] text-carbon_black/60 hover:text-carbon_black transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-carbon_black text-tea_green-900 px-8 py-3.5 font-sans text-[13px] uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      Place order &mdash; ${orderTotal}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <div className="md:sticky md:top-28 h-fit border border-dusty_olive-800/60 p-6">
            <p className="font-mono text-[11px] tracking-[0.15em] text-dusty_olive_deep-500 mb-5">
              ORDER SUMMARY
            </p>
            <div className="flex flex-col gap-4 mb-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-3">
                  <div className="relative w-14 h-16 flex-shrink-0 overflow-hidden bg-tea_green-700">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-carbon_black text-tea_green-900 text-[9px] font-mono flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-sans text-[13px] text-carbon_black">{item.name}</p>
                    <p className="font-sans text-[11.5px] text-carbon_black/50">
                      {item.color} &middot; {item.size}
                    </p>
                  </div>
                  <p className="font-mono text-[13px] text-carbon_black">
                    ${item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-dusty_olive-800/60 font-sans text-[13px]">
              <div className="flex justify-between text-carbon_black/70">
                <span>Subtotal</span>
                <span className="font-mono text-carbon_black">${cartTotal}</span>
              </div>
              <div className="flex justify-between text-carbon_black/70">
                <span>Shipping</span>
                <span className="font-mono text-carbon_black">
                  {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between text-carbon_black pt-2 mt-1 border-t border-dusty_olive-800/60 text-[15px]">
                <span>Total</span>
                <span className="font-mono">${orderTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}