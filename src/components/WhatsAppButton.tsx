"use client";
import { motion } from "framer-motion";

// Your actual number
const WHATSAPP_NUMBER = "919619166722";
const MESSAGE =
  "Hello! I visited your website and would like to know more about your jewellery.";

export default function WhatsAppButton() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 999,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25d366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
        cursor: "none",
        textDecoration: "none",
      }}
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "2px solid #25d366",
        }}
      />
      {/* WhatsApp SVG */}
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 2C8.268 2 2 8.268 2 16c0 2.47.67 4.78 1.835 6.766L2 30l7.42-1.812A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z"
          fill="white"
        />
        <path
          d="M16 4.4C9.594 4.4 4.4 9.594 4.4 16c0 2.21.628 4.274 1.717 6.02l.246.39-1.044 3.814 3.908-1.025.376.22A11.545 11.545 0 0016 27.6c6.406 0 11.6-5.194 11.6-11.6S22.406 4.4 16 4.4z"
          fill="#25d366"
        />
        <path
          d="M12.11 9.8c-.3-.668-.616-.682-.9-.694l-.767-.01c-.267 0-.7.1-1.067.5S8 10.7 8 12.35c0 1.65 1.2 3.245 1.368 3.47.167.226 2.333 3.726 5.733 5.072 2.834 1.118 3.4.895 4.014.838.613-.057 1.98-.81 2.26-1.592.28-.782.28-1.453.197-1.593-.083-.14-.307-.224-.641-.392-.335-.168-1.98-.977-2.287-1.09-.307-.112-.531-.168-.755.168-.224.335-.867 1.09-1.062 1.314-.196.224-.391.252-.726.084-.334-.168-1.412-.52-2.69-1.66-.994-.886-1.664-1.98-1.859-2.314-.195-.334-.021-.515.147-.682.15-.15.334-.39.5-.587.167-.196.224-.335.336-.559.111-.224.055-.42-.028-.587-.084-.168-.742-1.844-1.03-2.52z"
          fill="white"
        />
      </svg>
    </motion.a>
  );
}