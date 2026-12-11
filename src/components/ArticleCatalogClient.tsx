import React, { useMemo, useState } from "react";
import { ArrowRight, Clock, RotateCcw, Search } from "lucide-react";
import type { Article } from "@/types/merch";

interface ArticleCatalogClientProps {
  articles: Article[];
}

export function ArticleCatalogClient({ articles }: ArticleCatalogClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(articles.map((a) => a.category))),
    [articles]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (category && art.category !== category) return false;
      if (q) {
        const hay = `${art.title} ${art.excerpt} ${art.category} ${art.author} ${art.highlights.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [articles, query, category]);

  const isFiltered = Boolean(query.trim() || category);
  const leadArticle = !isFiltered ? filtered[0] : undefined;
  const gridArticles = !isFiltered ? filtered.slice(1) : filtered;

  const resetSearch = () => {
    setQuery("");
    setCategory("");
  };

  return (
    <div className="space-y-8">
      {/* Search Bar Below Hero Banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#c5c598]/70 bg-white p-3 shadow-[0_6px_24px_-8px_rgba(101,77,62,0.1)] sm:flex-row sm:items-center sm:gap-3 sm:p-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 px-2 sm:px-3">
          <Search className="h-5 w-5 shrink-0 text-[#8d9059]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari panduan souvenir custom Malang, cara pesan, tumbler, atau gift custom..."
            aria-label="Cari artikel blog"
            className="min-w-0 w-full py-2 text-sm text-[#4c392d] placeholder:text-[#755a49]/70 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter kategori artikel"
            className="flex-1 rounded-xl border border-[#c5c598] bg-[#fcfaf2] px-3.5 py-2.5 text-sm font-medium text-[#4c392d] focus:border-[#8d9059] focus:outline-none sm:flex-none"
          >
            <option value="">Semua Topik</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {isFiltered && (
            <button
              type="button"
              onClick={resetSearch}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#c5c598] bg-[#f5eecd] px-3.5 py-2.5 text-xs font-bold text-[#654d3e] transition hover:bg-[#c5c598]/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {isFiltered && (
        <div className="flex items-center justify-between border-b border-[#c5c598]/60 pb-3 text-sm text-[#654d3e]">
          <span>
            Menampilkan <strong className="text-[#4c392d]">{filtered.length}</strong>{" "}
            artikel yang sesuai
          </span>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c5c598] bg-white p-10 text-center sm:p-12">
          <p className="text-base font-bold text-[#4c392d]">
            Tidak ada artikel yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1.5 text-sm text-[#755a49]">
            Coba gunakan kata kunci lain atau tampilkan semua artikel yang tersedia.
          </p>
          <button
            type="button"
            onClick={resetSearch}
            className="mt-5 rounded-xl bg-[#654d3e] px-5 py-2.5 text-sm font-semibold text-[#f5eecd] transition hover:bg-[#8d9059] hover:text-white"
          >
            Tampilkan Semua Artikel
          </button>
        </div>
      ) : (
        <>
          {leadArticle && (
            <article className="overflow-hidden rounded-2xl border border-[#c5c598]/70 bg-white shadow-sm lg:grid lg:grid-cols-12">
              <a
                href={`/artikel/${leadArticle.slug}`}
                className="block aspect-[16/10] overflow-hidden bg-[#f5eecd] lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[360px]"
              >
                <img
                  src={leadArticle.coverImage}
                  alt={leadArticle.coverAlt}
                  className="h-full w-full object-cover"
                />
              </a>
              <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-6 lg:p-10">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#755a49]">
                  <span className="rounded-md bg-[#8d9059] px-3 py-1 font-bold text-white">
                    {leadArticle.badgeLabel}
                  </span>
                  <span className="rounded-md bg-[#f5eecd] px-3 py-1 font-bold text-[#654d3e]">
                    {leadArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {leadArticle.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-snug text-[#4c392d] sm:text-2xl lg:text-3xl">
                  <a href={`/artikel/${leadArticle.slug}`} className="hover:text-[#717444]">
                    {leadArticle.title}
                  </a>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#654d3e] sm:text-base">
                  {leadArticle.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#c5c598]/40 pt-4">
                  <span className="text-xs font-medium text-[#755a49]">
                    Oleh {leadArticle.author}
                  </span>
                  <a
                    href={`/artikel/${leadArticle.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#717444] hover:text-[#4c392d]"
                  >
                    Baca Selengkapnya
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          )}

          {gridArticles.length > 0 && (
            <div
              className={`grid grid-cols-1 gap-6 lg:gap-8 ${
                gridArticles.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
              }`}
            >
              {gridArticles.map((art) => (
                <article
                  key={art.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#c5c598]/70 bg-white shadow-sm transition hover:border-[#8d9059] hover:shadow-md"
                >
                  <a
                    href={`/artikel/${art.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[#f5eecd]"
                  >
                    <img
                      src={art.coverImage}
                      alt={art.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </a>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-md bg-[#f5eecd] px-2.5 py-1 font-bold text-[#654d3e]">
                          {art.badgeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#755a49]">
                          <Clock className="h-3.5 w-3.5" />
                          {art.readTime}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#4c392d]">
                        <a href={`/artikel/${art.slug}`} className="hover:text-[#717444]">
                          {art.title}
                        </a>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#654d3e]">
                        {art.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#c5c598]/40 pt-4">
                      <span className="text-xs font-medium text-[#755a49]">
                        {art.author}
                      </span>
                      <a
                        href={`/artikel/${art.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#717444] hover:text-[#4c392d]"
                      >
                        Baca
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
