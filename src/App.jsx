import { useState } from "react";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("login"); // "login" | "register"

  const openModal = (mode) => {
    setModalMode(mode);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const switchMode = (mode) => setModalMode(mode);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar onOpenModal={openModal} />

      {/* Auth Modal */}
      <AuthModal
        isOpen={modalOpen}
        mode={modalMode}
        onClose={closeModal}
        onSwitchMode={switchMode}
      />

      {/*Home Section */}
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </div>
  );
}
