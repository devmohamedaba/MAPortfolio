import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const openWhatsApp = () => {
    window.open("https://wa.me/201023179931", "_blank");
  };

  return (
    <button
      onClick={openWhatsApp}
      aria-label="Contact via WhatsApp"
      className="btn-icon fixed bottom-6 left-6 z-40 w-11 h-11 bg-[var(--whatsapp)] text-white shadow-lg hover:shadow-[0_0_35px_var(--whatsapp)] animate-pulse"
    >
      <FaWhatsapp className="text-lg" />
    </button>
  );
}
