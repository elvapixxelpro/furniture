import React, { useEffect, useState } from "react";
import {
  Clock,
  FileText,
  Gift,
  Headphones,
  Menu,
  MessageCircle,
  PackageCheck,
  X,
} from "lucide-react";
import { RFQ_CART_EVENT, readRfqCart } from "@/lib/rfqCart";
import { WHATSAPP_NUMBER, buildWhatsAppUrl } from "@/lib/seo";

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Katalog Produk", href: "/produk" },
  { label: "Paket Gift Set", href: "/paket-gift-set" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Cara Pesan", href: "/cara-pesan" },
  { label: "Artikel", href: "/artikel" },
];

export function Navbar({ currentPath = "/" }: { currentPath?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [rfqCount, setRfqCount] = useState(0);

  useEffect(() => {
    const sync = () => setRfqCount(readRfqCart().length);
    sync();
    window.addEventListener(RFQ_CART_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(RFQ_CART_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <header className="no-print sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="hidden border-b border-white/10 bg-[#654d3e] text-[#f5eecd] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-[#f5eecd]">
              <PackageCheck className="h-3.5 w-3.5 text-[#c5c598]" />
              Vendor Souvenir &amp; Corporate Gift B2B • Gratis Digital Mockup &amp; Faktur PPN
            </span>
            <span className="hidden items-center gap-1.5 text-[#f5eecd]/85 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#c5c598]" />
              Tim Sales: Senin – Sabtu, 08.30 – 17.30 WIB
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl(
                "Halo Sales NusaKado, saya ingin konsultasi kebutuhan souvenir custom."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#f5eecd] transition hover:text-[#c5c598]"
            >
              <Headphones className="h-3.5 w-3.5 text-[#c5c598]" />
              Konsultasi WhatsApp (&lt; 15 Menit)
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="border-b border-[#c5c598]/60 bg-[#fcfaf2]/95 shadow-[0_1px_12px_rgba(101,77,62,0.06)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Left: Brand Identity */}
          <a href="/" className="group flex min-w-0 shrink-0 items-center gap-2 focus:outline-none sm:gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#654d3e] text-[#f5eecd] shadow-sm transition-transform duration-200 group-hover:scale-[1.03] sm:h-10 sm:w-10">
              <Gift className="h-5 w-5 text-[#f5eecd]" />
            </div>
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-base font-extrabold tracking-tight text-[#4c392d] sm:text-lg">
                Nusa<span className="text-[#8d9059]">Kado</span>
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-wider text-[#755a49] min-[360px]:block sm:text-[10px]">
                Corporate Gift &amp; Merch
              </span>
            </div>
          </a>

          {/* Center: PRD Navigation Links */}
          <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#f5eecd] text-[#654d3e]"
                      : "text-[#654d3e]/85 hover:bg-[#f5eecd]/60 hover:text-[#4c392d]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#8d9059]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop Action CTAs */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href="/rfq-cart"
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                isActive("/rfq-cart")
                  ? "border-[#8d9059] bg-[#f5eecd] text-[#654d3e] shadow-sm"
                  : "border-[#c5c598] bg-white text-[#654d3e] hover:border-[#8d9059] hover:bg-[#f5eecd]/40"
              }`}
            >
              <FileText className="h-4 w-4 text-[#717444]" />
              Daftar RFQ
              {rfqCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#8d9059] px-1.5 text-[11px] font-extrabold text-white">
                  {rfqCount}
                </span>
              )}
            </a>
            <a
              href="/produk"
              className="inline-flex items-center gap-2 rounded-xl bg-[#654d3e] px-4 py-2 text-sm font-semibold text-[#f5eecd] shadow-sm transition-all hover:bg-[#4c392d] hover:shadow"
            >
              Minta Penawaran
            </a>
          </div>

          {/* Mobile Action + Menu Button */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href="/rfq-cart"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#c5c598] bg-white px-3 py-2 text-xs font-semibold text-[#654d3e]"
            >
              <FileText className="h-3.5 w-3.5 text-[#717444]" />
              RFQ {rfqCount > 0 ? `(${rfqCount})` : ""}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#c5c598] bg-white text-[#654d3e] hover:bg-[#f5eecd]/50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#c5c598] bg-[#fcfaf2] shadow-xl lg:hidden">
          <nav
            aria-label="Navigasi Mobile"
            className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-[#f5eecd] text-[#654d3e]"
                      : "text-[#654d3e] hover:bg-[#f5eecd]/60"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/rfq-cart"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-[#654d3e] hover:bg-[#f5eecd]/60"
            >
              <span>Keranjang Penawaran (RFQ)</span>
              {rfqCount > 0 && (
                <span className="rounded-full bg-[#8d9059] px-2 py-0.5 text-xs font-bold text-white">
                  {rfqCount} item
                </span>
              )}
            </a>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#8d9059] bg-[#f5eecd] px-4 py-2.5 text-sm font-semibold text-[#575933]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Sales
              </a>
              <a
                href="/produk"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#654d3e] px-4 py-2.5 text-sm font-semibold text-[#f5eecd]"
              >
                Lihat Katalog Produk
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
