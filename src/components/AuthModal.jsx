import { useEffect } from "react";
import { X } from "lucide-react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const COUPLE_IMAGE = "/auth_modal_img.jpg";

export default function AuthModal({ isOpen, mode, onClose, onSwitchMode }) {
  // Lock body scroll when modal open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-3xl flex"
        style={{ minHeight: "480px", maxHeight: "95vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* LEFT: Image Panel (hidden on mobile) */}
        <div className="hidden md:flex md:w-6/12 relative flex-shrink-0">
          <img
            src={COUPLE_IMAGE}
            alt="Happy couple"
            className="w-full h-full object-cover object-[8%]"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
          {/* Text on image */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white bg-[rgba(0,0,0,0.64)] z-20 text-center">
            <h3 className="text-xl font-bold mb-1">Welcome to Bharatshaadi!</h3>
            <p className="text-xs text-gray-200 leading-relaxed">
              Best NRI Matrimony service provider across the globe. Join us now
              and find your life partner from thousands of verified profiles.
            </p>
          </div>
        </div>

        {/* RIGHT: Form Panel */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Tabs + Close */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2 border-b border-gray-100">
            <div className="flex gap-5">
              <button
                onClick={() => onSwitchMode("login")}
                className={`text-sm font-semibold pb-1.5 border-b-2 transition-colors ${
                  mode === "login"
                    ? "border-[#D33D53] text-[#D33D53]"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => onSwitchMode("register")}
                className={`text-sm font-semibold pb-1.5 border-b-2 transition-colors ${
                  mode === "register"
                    ? "border-[#D33D53] text-[#D33D53]"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Sign up
              </button>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-[rgba(57,74,93,1)] hover:bg-gray-100 hover:text-gray-600 transition border border-[rgba(57,74,93,1)]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form Content */}
          <div className="flex-1 px-6 py-5">
            {mode === "login" ? (
              <LoginForm
                onSwitchToRegister={() => onSwitchMode("register")}
                onClose={onClose}
              />
            ) : (
              <RegisterForm
                onSwitchToLogin={() => onSwitchMode("login")}
                onClose={onClose}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
