import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm({ onSwitchToRegister, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login submitted!");
    onClose();
  };

  return (
    <div className="flex flex-col gap-6 pt-2">
      {/* Title */}
      <h2 className="text-[26px] font-bold text-gray-900 leading-tight">
        Login to your Account
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            E-mail or phone number
          </label>
          <input
            type="text"
            placeholder="Type your e-mail or ID"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D33D53] focus:ring-1 focus:ring-[#D33D53] transition"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Type your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D33D53] focus:ring-1 focus:ring-[#D33D53] transition pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* Forgot Password right-aligned */}
          <div className="text-right">
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-[#D33D53] transition-colors"
            >
              Forgot Password?
            </a>
          </div>
        </div>

        {/* Sign In */}
        <button
          type="submit"
          className="w-full py-3 bg-[#D33D53] text-white text-sm font-semibold rounded-md hover:bg-[#c41845] transition-colors mt-1"
        >
          Sign In
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-sm text-gray-400 whitespace-nowrap">
          Or Do It Via Otp
        </span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Login With OTP */}
      <button className="w-full py-3 border border-[#D33D53] text-[#D33D53] text-sm font-semibold rounded-md hover:bg-red-50 transition-colors">
        Login With Otp
      </button>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <button
          onClick={onSwitchToRegister}
          className="text-[#D33D53] font-semibold hover:underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}
