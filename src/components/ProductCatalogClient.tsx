import React, { useEffect, useMemo, useState } from "react";
import { Filter, RotateCcw, Search } from "lucide-react";
import type { Product, UseCaseTag } from "@/types/merch";
import { ProductCard } from "@/components/ProductCard";
import { getLowestUnitPrice } from "@/lib/format";

interface ProductCatalogClientProps {
  products: Product[];
}

const USE_CASES: UseCaseTag[] = [
  "Onboarding Kit",
  "Seminar Kit",
  "VIP Executive",
  "Promosi Expo",
  "Hampers",
];

export function ProductCatalogClient({ products }: ProductCatalogClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [branding, setBranding] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [moqFilter, setMoqFilter] = useState("");
  const [useCase, setUseCase] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const kat = params.get("kategori");
    const acara = params.get("acara");
    const harga = params.get("harga");
    if (q) setQuery(q);
    if (kat) setCategory(kat);
    if (acara) setUseCase(acara);
    if (harga) setPriceRange(harga);
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );

  const brandingMethods = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.brandingOptions))),
    [products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (q) {
        const hay =
          `${p.name} ${p.subtitle} ${p.sku} ${p.category} ${p.material} ${p.brandingOptions.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category && p.category !== category) return false;
      if (branding && !p.brandingOptions.includes(branding)) return false;
      if (useCase && !p.useCases.includes(useCase as UseCaseTag)) return false;

      if (moqFilter === "30" && p.moq > 30) return false;
      if (moqFilter === "50" && p.moq > 50) return false;

      const lowest = getLowestUnitPrice(p.tieredPricing);
      if (priceRange === "under50" && lowest >= 50000) return false;
      if (priceRange === "50to150" && (lowest < 50000 || lowest > 150000)) return false;
      if (priceRange === "over150" && lowest <= 150000) return false;

      return true;
    });
  }, [products, query, category, branding, useCase, moqFilter, priceRange]);

  const resetFilters = () => {
    setQuery("");
    setCategory("");
    setBranding("");
    setPriceRange("");
    setMoqFilter("");
    setUseCase("");
  };

  return (
    <div className="space-y-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8 lg:space-y-0">
      {/* Desktop Sticky Filter Sidebar */}
      <aside className="min-w-0 rounded-2xl border border-[#c5c598]/70 bg-white p-5 shadow-[0_2px_10px_rgba(101,77,62,0.05)] lg:sticky lg:top-[122px] lg:col-span-3 lg:max-h-[calc(100vh-138px)] lg:overflow-y-auto lg:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#c5c598]/40 pb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#4c392d]">
            <Filter className="h-4 w-4 text-[#717444]" />
            Filter Katalog
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#755a49] hover:bg-[#f5eecd]/60 hover:text-[#4c392d]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-2.5">
          {/* Keyword Search */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d9059]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari produk, SKU, bahan..."
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] py-2 pl-10 pr-3 text-sm text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 hidden text-[10px] font-bold uppercase tracking-wider text-[#755a49] lg:block">
              Kategori Produk
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter kategori"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3 py-2 text-sm text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
            >
              <option value="">Semua Kategori</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 hidden text-[10px] font-bold uppercase tracking-wider text-[#755a49] lg:block">
              Rentang Harga Satuan
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              aria-label="Filter rentang harga"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3 py-2 text-sm text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
            >
              <option value="">Semua Rentang Harga</option>
              <option value="under50">&lt; Rp 50.000 / pcs</option>
              <option value="50to150">Rp 50.000 – Rp 150.000</option>
              <option value="over150">&gt; Rp 150.000 / pcs</option>
            </select>
          </div>

          <div>
            <label className="mb-1 hidden text-[10px] font-bold uppercase tracking-wider text-[#755a49] lg:block">
              Metode Cetak / Branding
            </label>
            <select
              value={branding}
              onChange={(e) => setBranding(e.target.value)}
              aria-label="Filter metode cetak"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3 py-2 text-sm text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
            >
              <option value="">Semua Metode Cetak</option>
              {brandingMethods.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 hidden text-[10px] font-bold uppercase tracking-wider text-[#755a49] lg:block">
              Minimum Order (MOQ)
            </label>
            <select
              value={moqFilter}
              onChange={(e) => setMoqFilter(e.target.value)}
              aria-label="Filter MOQ"
              className="w-full rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3 py-2 text-sm text-[#4c392d] focus:border-[#8d9059] focus:bg-white focus:outline-none"
            >
              <option value="">Semua MOQ</option>
              <option value="30">MOQ ≤ 30 pcs</option>
              <option value="50">MOQ ≤ 50 pcs</option>
            </select>
          </div>
        </div>

        {/* Use Case Pills */}
        <div className="mt-3.5 border-t border-[#c5c598]/40 pt-3">
          <span className="mb-2 block text-xs font-semibold text-[#755a49]">
            Kebutuhan Acara (Use Case):
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setUseCase("")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                useCase === ""
                  ? "bg-[#654d3e] text-[#f5eecd]"
                  : "bg-[#f5eecd]/70 text-[#654d3e] hover:bg-[#c5c598]/50"
              }`}
            >
              Semua
            </button>
            {USE_CASES.map((uc) => (
              <button
                key={uc}
                type="button"
                onClick={() => setUseCase(uc === useCase ? "" : uc)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  useCase === uc
                    ? "bg-[#654d3e] text-[#f5eecd]"
                    : "bg-[#f5eecd]/70 text-[#654d3e] hover:bg-[#c5c598]/50"
                }`}
              >
                {uc}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Results Grid */}
      <div className="min-w-0 space-y-6 lg:col-span-9">
        <div className="flex items-center justify-between border-b border-[#c5c598]/60 pb-3 text-sm text-[#654d3e]">
          <span>
            Menampilkan <strong className="text-[#4c392d]">{filtered.length}</strong>{" "}
            produk souvenir &amp; merchandise custom
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c5c598] bg-white p-10 text-center sm:p-12">
            <p className="text-base font-bold text-[#4c392d]">
              Tidak ada produk yang cocok dengan filter Anda.
            </p>
            <p className="mt-1.5 text-sm text-[#755a49]">
              Coba ubah kata kunci atau reset filter untuk melihat seluruh katalog produk kami.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#654d3e] px-5 py-3 text-sm font-semibold text-[#f5eecd] hover:bg-[#8d9059] hover:text-white"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
