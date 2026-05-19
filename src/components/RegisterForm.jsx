import { useState } from "react";
import { ChevronDown } from "lucide-react";

const PROFILE_OPTIONS = [
  "Self",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Relative",
  "Friend",
];

export default function RegisterForm({ onSwitchToLogin, onClose }) {
  const [form, setForm] = useState({
    profileFor: "Self",
    fullName: "",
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
    alert("Registration submitted!");
    onClose();
  };

  return (
    <div className="flex flex-col gap-5 pt-2">
      {/* Title */}
      <h2 className="text-[26px] font-bold text-gray-900 leading-tight">
        Create your Account
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Create Profile For */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Create Profile For
          </label>
          <div className="relative">
            <select
              value={form.profileFor}
              onChange={(e) => setForm({ ...form, profileFor: e.target.value })}
              className="w-full appearance-none border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#D33D53] focus:ring-1 focus:ring-[#D33D53] transition cursor-pointer pr-10"
            >
              {PROFILE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        {/* Full Name */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            placeholder="Aman Shah"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D33D53] focus:ring-1 focus:ring-[#D33D53] transition"
          />
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Mobile Number
          </label>
          <div className="flex gap-2">
            {/* Country code */}
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2.5 bg-white gap-1 min-w-[72px]">
              <span className="text-sm text-gray-800">+91</span>
              <ChevronDown size={13} className="text-gray-400" />
            </div>
            {/* Phone input */}
            <input
              type="tel"
              placeholder="9752712855"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
              maxLength={10}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D33D53] focus:ring-1 focus:ring-[#D33D53] transition"
            />
          </div>
        </div>

        {/* Hide My Number */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={form.hideNumber}
            onChange={(e) => setForm({ ...form, hideNumber: e.target.checked })}
            className="w-4 h-4 rounded border-gray-300 accent-[#D33D53] cursor-pointer"
          />
          <span className="text-sm text-gray-600">Hide My Number</span>
        </label>

        {/* Accept Terms */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={form.acceptTerms}
            onChange={(e) =>
              setForm({ ...form, acceptTerms: e.target.checked })
            }
            className="w-4 h-4 rounded border-gray-300 accent-[#D33D53] cursor-pointer"
          />
          <span className="text-sm text-gray-600">
            I accept{" "}
            <a href="#" className="text-[#D33D53] hover:underline">
              terms &amp; conditions
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#D33D53] hover:underline">
              privacy policy
            </a>
            .
          </span>
        </label>

        {/* Sign Up Button */}
        <button
          type="submit"
          className="w-full py-3 bg-[#D33D53] text-white text-sm font-semibold rounded-md hover:bg-[#c41845] transition-colors mt-1"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
