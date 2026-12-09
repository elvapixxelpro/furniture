import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  Package,
  Trash2,
} from "lucide-react";
import type { RfqCartItem } from "@/types/merch";
import {
  RFQ_CART_EVENT,
  clearRfqCart,
  readRfqCart,
  removeRfqItem,
  updateRfqItemQty,
} from "@/lib/rfqCart";
import { formatRupiah } from "@/lib/format";
import { CONTACT_EMAIL, buildWhatsAppUrl } from "@/lib/seo";

export function RfqCartClient() {
  const [items, setItems] = useState<RfqCartItem[]>([]);
  const [picName, setPicName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sync = () => setItems(readRfqCart());
    sync();
    window.addEventListener(RFQ_CART_EVENT, sync);
    return () => window.removeEventListener(RFQ_CART_EVENT, sync);
  }, []);

  const grandTotal = items.reduce((acc, item) => acc + item.qty * item.unitPrice, 0);

  const buildSummaryText = () => {
    const lines = [
      "Halo Tim Sales NusaKado,",
      "Saya ingin mengajukan Request for Quotation (RFQ) untuk kebutuhan berikut:",
      "",
      ...(picName || company
        ? [
            `• Nama PIC: ${picName || "-"}`,
            `• Perusahaan / Instansi: ${company || "-"}`,
            `• Email: ${email || "-"}`,
            `• No. WhatsApp: ${whatsapp || "-"}`,
            `• Target Deadline Acara: ${deadline || "Fleksibel"}`,
            "",
          ]
        : []),
      "DAFTAR PRODUK / PAKET:",
      ...items.map(
        (it, i) =>
          `${i + 1}. ${it.name} [${it.sku}] — ${it.qty} pcs | Warna: ${it.color} | Branding: ${it.brandingMethod} | Est: ${formatRupiah(it.qty * it.unitPrice)}`
      ),
      "",
      `Total Estimasi Awal: ${formatRupiah(grandTotal)} (Belum termasuk PPN & Ongkir)`,
      ...(notes ? [`Catatan Tambahan: ${notes}`] : []),
      "",
      "Mohon kirimkan Quotation Resmi (PDF) & digital mockup penempatan logo. Terima kasih.",
    ];
    return lines.join("\n");
  };

  const handleCopy = async () => {
    if (!items.length) return;
    await navigator.clipboard.writeText(buildSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#c5c598] bg-white p-10 text-center shadow-sm sm:p-14">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5eecd] text-[#654d3e]">
          <FileText className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-xl font-extrabold text-[#4c392d]">
          Daftar Penawaran (RFQ) Anda Masih Kosong
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#755a49]">
          Pilih produk dari Katalog Produk atau Paket Gift Set, tentukan jumlah serta
          metode branding, lalu tambahkan ke daftar penawaran untuk dikirim sekaligus.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/produk"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#654d3e] px-6 py-3 text-sm font-bold text-[#f5eecd] transition hover:bg-[#8d9059] hover:text-white"
          >
            Jelajahi Katalog Produk
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/paket-gift-set"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#c5c598] bg-white px-6 py-3 text-sm font-bold text-[#654d3e] transition hover:bg-[#f5eecd]/50"
          >
            Lihat Paket Gift Set
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left: Selected Items List */}
      <div className="min-w-0 space-y-4 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#c5c598]/60 pb-3">
          <h2 className="text-lg font-extrabold text-[#4c392d]">
            Item Dipilih ({items.length})
          </h2>
          <button
            type="button"
            onClick={() => clearRfqCart()}
            className="text-xs font-semibold text-rose-700 hover:underline"
          >
            Kosongkan Daftar
          </button>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-2xl border border-[#c5c598]/70 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-24 w-full shrink-0 rounded-xl object-cover sm:w-28"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#717444]">
                    {item.sku}
                  </span>
                  <h3 className="text-sm font-bold text-[#4c392d] sm:text-base">
                    {item.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => removeRfqItem(item.id)}
                  aria-label="Hapus item"
                  className="rounded-lg p-1.5 text-[#755a49] hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-[#654d3e]">
                Warna: <strong>{item.color}</strong> • Branding:{" "}
                <strong>{item.brandingMethod}</strong>
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#c5c598]/40 pt-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-[#755a49]">Qty:</label>
                  <input
                    type="number"
                    min={item.moq}
                    step={10}
                    value={item.qty}
                    onChange={(e) => updateRfqItemQty(item.id, Number(e.target.value))}
                    className="w-24 rounded-lg border border-[#c5c598] bg-[#fcfaf2] px-2.5 py-1.5 font-mono text-xs font-bold text-[#4c392d]"
                  />
                  <span className="text-[11px] text-[#755a49]">MOQ {item.moq}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[11px] text-[#755a49]">
                    {formatRupiah(item.unitPrice)} / unit
                  </span>
                  <span className="text-sm font-extrabold tabular-nums text-[#4c392d]">
                    {formatRupiah(item.qty * item.unitPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Client Info & Direct RFQ Dispatch (WhatsApp / Email / Copy) */}
      <div className="min-w-0 rounded-2xl border border-[#c5c598]/80 bg-white p-5 shadow-md sm:p-6 lg:sticky lg:top-[124px] lg:col-span-5">
        <div className="flex items-center gap-2 border-b border-[#c5c598]/40 pb-4">
          <Package className="h-5 w-5 text-[#717444]" />
          <div>
            <h2 className="text-lg font-extrabold text-[#4c392d]">
              Kirim Permintaan Penawaran
            </h2>
            <p className="text-xs text-[#755a49]">
              Lengkapi data perusahaan untuk mempercepat quotation resmi.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={picName}
              onChange={(e) => setPicName(e.target.value)}
              placeholder="Nama PIC / Pemesan"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Nama Perusahaan / Instansi"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email kantor"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
            />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="No. WhatsApp aktif"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="Target waktu acara / pengiriman (opsional)"
            className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
          />
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Catatan logo, kebutuhan faktur pajak, atau alamat kirim..."
            className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm focus:border-[#8d9059] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="mt-4 rounded-2xl bg-[#f5eecd] p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-[#654d3e]">Estimasi Total Awal</span>
            <span className="text-xl font-extrabold tabular-nums text-[#4c392d]">
              {formatRupiah(grandTotal)}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#755a49]">
            Ringkasan item di atas akan otomatis terisi saat Anda klik tombol di bawah.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <a
            href={buildWhatsAppUrl(buildSummaryText())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#654d3e] px-5 py-3 text-sm font-bold text-[#f5eecd] shadow-sm transition hover:bg-[#4c392d]"
          >
            <MessageCircle className="h-4 w-4 text-[#c5c598]" />
            Kirim Daftar RFQ via WhatsApp
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Request for Quotation — ${company || picName || "NusaKado"}`)}&body=${encodeURIComponent(buildSummaryText())}`}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#c5c598] bg-white px-3 py-2 text-xs font-bold text-[#654d3e] transition hover:bg-[#f5eecd]/50"
            >
              <Mail className="h-3.5 w-3.5 text-[#717444]" />
              Kirim Email
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#c5c598] bg-white px-3 py-2 text-xs font-bold text-[#654d3e] transition hover:bg-[#f5eecd]/50"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#717444]" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#717444]" />
                  Salin Ringkasan
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
