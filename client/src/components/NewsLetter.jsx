import { useState } from "react";
import toast from "react-hot-toast";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <section className="bg-[#f6f4ef] text-stone-900 py-20 md:py-24 px-6 md:px-16 lg:px-24 xl:px-48 border-t border-stone-300">
      <div>
        <h2 className="heading text-4xl md:text-5xl">
          Stay <b>inspired</b>
        </h2>
        <p className="mt-4 max-w-[560px] text-base leading-relaxed text-stone-600">
          Join our newsletter and be the first to hear about new stays, exclusive offers and travel ideas.
        </p>

        <form onSubmit={handleSubmit} className="mt-9 max-w-[640px] flex items-end gap-4 border-b border-stone-900">
          <label className="flex-1 text-left text-xs tracking-[0.14em] uppercase text-stone-600">
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="block w-full bg-transparent pt-2 pb-3.5 text-lg normal-case tracking-normal text-stone-900 placeholder:text-stone-400 outline-none"
            />
          </label>
          <button
            type="submit"
            className="group pb-3.5 inline-flex items-center gap-2 text-[15px] font-semibold text-stone-900"
          >
            Subscribe
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>

        <p className="mt-4 max-w-[640px] text-[13px] text-stone-600">
          By subscribing you agree to our{" "}
          <a href="#" className="underline underline-offset-2 hover:text-stone-900">
            Privacy Policy
          </a>
          . Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default NewsLetter;
