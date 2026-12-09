import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/seo";

export function FloatingActions({
  hasMobileBottomBar = false,
}: {
  hasMobileBottomBar?: boolean;
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const waHref = buildWhatsAppUrl(
    "Halo Tim Sales NusaKado, saya ingin konsultasi mengenai souvenir atau corporate gift custom."
  );

  return (
    <div
      className={`no-print fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6 ${
        hasMobileBottomBar ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#c5c598] bg-[#fcfaf2]/95 text-[#654d3e] shadow-[0_8px_24px_-6px_rgba(101,77,62,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#654d3e] hover:bg-[#654d3e] hover:text-[#f5eecd] ${
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Floating WhatsApp Button with Official Logo */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Sales via WhatsApp"
        title="Konsultasi WhatsApp NusaKado"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.6)] ring-2 ring-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#20bd5a] hover:shadow-[0_14px_32px_-6px_rgba(37,211,102,0.75)]"
      >
        {/* Desktop Hover Pill Label */}
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold text-stone-900 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block sm:translate-x-2">
          Konsultasi WhatsApp
        </span>

        {/* Official WhatsApp Icon SVG */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path d="M16.002 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.352.615 4.651 1.784 6.678L2.557 29.59l7.081-1.857A13.277 13.277 0 0 0 16.002 29.333c7.365 0 13.331-5.968 13.331-13.333S23.367 2.667 16.002 2.667zm0 24.444a11.06 11.06 0 0 1-5.643-1.546l-.405-.24-4.202 1.102 1.121-4.095-.264-.42a11.064 11.064 0 0 1-1.72-5.912c0-6.128 4.985-11.111 11.113-11.111 6.127 0 11.111 4.983 11.111 11.111 0 6.127-4.984 11.111-11.111 11.111zm6.094-8.323c-.334-.167-1.976-.975-2.283-1.086-.306-.112-.529-.167-.752.167-.223.334-.863 1.086-1.058 1.309-.195.223-.39.251-.724.084-.334-.167-1.41-.52-2.685-1.658-.992-.885-1.662-1.978-1.857-2.312-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.111-.223.056-.418-.028-.585-.084-.167-.752-1.811-1.031-2.48-.271-.651-.547-.563-.752-.573l-.641-.011c-.223 0-.585.084-.891.418s-1.17 1.143-1.17 2.787 1.198 3.232 1.365 3.455c.167.223 2.357 3.599 5.71 5.047.798.345 1.421.551 1.906.705.801.255 1.53.219 2.106.133.643-.096 1.976-.808 2.255-1.588.279-.78.279-1.448.195-1.588-.083-.14-.306-.223-.64-.39z" />
        </svg>
      </a>
    </div>
  );
}
