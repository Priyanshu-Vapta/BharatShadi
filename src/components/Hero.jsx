import { useState } from "react";

const PROFILE_OPTIONS = [
  "Self",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Relative",
  "Friend",
];

const STATS = [
  { value: "10k+", label: "Website launched" },
  { value: "931k+", label: "Projects created with Anima" },
  { value: "240k+", label: "New users joined Anima" },
  { value: "12k+", label: "Teams used Anima" },
];

export default function HeroSection() {
  const [form, setForm] = useState({
    profileFor: "",
    name: "",
    phone: "",
    hideNumber: false,
    acceptTerms: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.acceptTerms) {
      alert("Please accept the terms & conditions.");
      return;
    }
    alert("Registered successfully!");
  };

  return (
    <section>
      {/* ── Hero with background image ── */}
      <div className="relative w-full">
        {/* BG Image */}
        <img
          src="/hero_bg.png"
          alt="Couple"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Dark overlay — left heavy, right lighter */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.32) 55%, rgba(0,0,0,0.18) 100%)",
          }}
        />

        {/* Content row */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* ── LEFT: Headline + tagline ── */}
          <div className="w-full md:flex-1 md:max-w-[520px] lg:max-w-[600px]">
            <h1
              className="font-extrabold uppercase leading-[120%] tracking-tight text-white mb-4"
              style={{
                fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                fontSize: "clamp(26px, 5vw, 42px)",
              }}
            >
              YOUR SEARCH FOR THE{" "}
              <span className="text-[#E31E52]">PERFECT MATCH</span> ENDS HERE!
            </h1>
            <p className="font-sans text-[13px] md:text-[14px] text-white/80 leading-[170%] max-w-[340px]">
              Best NRI Matrimony service provider across the globe. Join us now
              and find your life partner from thousands of verified profiles.
            </p>
          </div>

          {/* ── RIGHT: Register card ── */}
          <div className="w-full md:w-auto md:max-w-[320px] md:shrink-0 rounded-xl border border-white/10 p-7 pb-6 bg-[rgba(20,20,30,0.82)]">
            <div>
              <h3
                className="text-white text-lg font-semibold text-center mb-[18px]"
                style={{ fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif" }}
              >
                Register For Free
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[10px]">
              {/* Create profile for */}
              <div className="relative">
                <select
                  value={form.profileFor}
                  onChange={(e) =>
                    setForm({ ...form, profileFor: e.target.value })
                  }
                  className="w-full appearance-none bg-white text-black border border-white/[0.18] rounded-md py-[9px] pl-3 pr-9 text-[13px] outline-none cursor-pointer"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  }}
                >
                  <option
                    value=""
                    disabled
                    style={{ color: "black", background: "white" }}
                  >
                    Create profile for
                  </option>
                  {PROFILE_OPTIONS.map((o) => (
                    <option
                      key={o}
                      value={o}
                      style={{ color: "black", background: "white" }}
                    >
                      {o}
                    </option>
                  ))}
                </select>
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(0, 0, 0, 0.4)"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>

              {/* Name */}
              <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-white text-black border border-white/[0.18] rounded-md py-[9px] px-3 text-[13px] outline-none box-border focus:border-[#E31E52]"
                style={{ fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif" }}
              />

              {/* Mobile row: +91 + number */}
              <div className="flex gap-2 min-w-0">
                <div className="relative shrink-0">
                  <select
                    className="appearance-none bg-white border border-white/[0.18] rounded-md py-[9px] pl-[10px] pr-7 text-black text-[13px] outline-none cursor-pointer w-[72px]"
                    style={{
                      fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                    }}
                  >
                    <option style={{ background: "#1e1e2e" }}>+91</option>
                    <option style={{ background: "#1e1e2e" }}>+1</option>
                    <option style={{ background: "#1e1e2e" }}>+44</option>
                  </select>
                  <svg
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(0,0,0,0.4)"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>

                <input
                  type="tel"
                  placeholder="Mobile no."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                  maxLength={10}
                  className="flex-1 min-w-0 bg-white border border-white/[0.18] rounded-md py-[9px] px-3 text-black text-[13px] outline-none box-border focus:border-[#E31E52]"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  }}
                />
              </div>

              {/* Hide my number */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.hideNumber}
                  onChange={(e) =>
                    setForm({ ...form, hideNumber: e.target.checked })
                  }
                  className="accent-[#E31E52] w-[15px] h-[15px] cursor-pointer"
                />
                <span
                  className="text-[12px] text-white/75"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  }}
                >
                  Hide my number
                </span>
              </label>

              {/* Accept terms */}
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) =>
                    setForm({ ...form, acceptTerms: e.target.checked })
                  }
                  className="accent-[#E31E52] w-[15px] h-[15px] cursor-pointer mt-0.5 shrink-0"
                />
                <span
                  className="text-[12px] text-white/75 leading-[160%]"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  }}
                >
                  I accept{" "}
                  <a href="#" className="text-[#E31E52] underline">
                    Terms &amp; Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#E31E52] underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              {/* Register button */}
              <button
                type="submit"
                className="w-full py-[11px] mt-1 bg-[#E31E52] hover:bg-[#c41845] text-white text-[14px] font-semibold border-0 rounded-md cursor-pointer transition-colors duration-200"
                style={{ fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif" }}
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      {/* On mobile: normal flow, slight negative margin to overlap hero bottom edge */}
      {/* On desktop: keep the classic -translate-y-1/2 overlap effect */}
      <div className="md:-translate-y-1/2 -mt-4 md:mt-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="py-5 md:py-7 px-3 md:px-4 pb-5 md:pb-6 text-center bg-white rounded-t-xl shadow-[0px_30px_35px_0px_#D33D530A]"
              >
                <div
                  className="font-bold text-[#151411] leading-none mb-1.5"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                    fontSize: "clamp(18px, 3vw, 30px)",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-[11px] md:text-[13px] text-[rgba(21,20,17,0.55)]"
                  style={{
                    fontFamily: "'Gilroy-Regular', 'Nunito', sans-serif",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
