import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgePercent,
  Check,
  ChevronDown,
  Crown,
  Download,
  Minus,
  Plus,
  Search,
  Shield,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  UserPlus,
  X,
  Zap,
} from "lucide-react";
import {
  ICONS,
  PAYMENT_METHODS,
  RESELLER_TIERS,
  fmtCurrency,
  getDefaultPlanSelection,
  getPricingForSelection,
  getPaymentDetail,
  getPlanSelection,
  getProductStartingPrice,
  getProductStartingCompareAt,
  getWhatsAppConfirmationUrl,
} from "../constants";
import { STORE_FAQS, STORE_FAQS_EN, STORE_FAQS_JA } from "../lib/seo";
import { localizeCatalogText, localizeReview, translate, useI18n } from "../lib/i18n";
import { Field, ProductIcon } from "./shared";

export function Home({
  locale = "id",
  products,
  promos = [],
  reviews = [],
  storeStatus = { isOpen: true, closedReason: "" },
  reseller,
  getPrice,
  search,
  setSearch,
  category,
  setCategory,
  onOpen,
  onAdd,
  onRequestProduct,
  onJoinReseller,
  onOpenRegionPicker,
}) {
  const { isEnglish, t, isJapanese, product: localizeProduct, catalogText, money } = useI18n();
  const [quickProduct, setQuickProduct] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [guaranteeOnly, setGuaranteeOnly] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const categories = ["Semua", ...Array.from(new Set(products.map((product) => product.category)))];
  const sortOptions = [
    { value: "featured", label: t("Urutan rekomendasi") },
    { value: "name-az", label: t("Nama A–Z") },
    { value: "price-low", label: t("Harga termurah") },
    { value: "price-high", label: t("Harga termahal") },
    { value: "stock", label: t("Stok terbanyak") },
  ];
  const activeSort = sortOptions.find((item) => item.value === sortBy) || sortOptions[0];
  const isStoreOpen = storeStatus?.isOpen !== false;
  const featuredProduct = products.find((product) => product.id === "p_netflix") || products[0];
  const filtered = products
    .filter((product) =>
      (category === "Semua" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (!guaranteeOnly || productHasGuarantee(product))
    )
    .sort((first, second) => {
      if (sortBy === "name-az") {
        return first.name.localeCompare(second.name, "id", { sensitivity: "base" });
      }
      if (sortBy === "price-low") {
        return getPrice(first, getProductStartingPrice(first, promos, locale)) - getPrice(second, getProductStartingPrice(second, promos, locale));
      }
      if (sortBy === "price-high") {
        return getPrice(second, getProductStartingPrice(second, promos, locale)) - getPrice(first, getProductStartingPrice(first, promos, locale));
      }
      if (sortBy === "stock") {
        return second.stock - first.stock;
      }
      return 0;
    });

  return (
    <div>
      <section className="relative grain overflow-hidden border-b" style={{ borderColor: "var(--line)" }}>
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative">
          <div className="flex items-center justify-between mb-12 mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--ink-dim)" }}>
            <div className="flex items-center gap-1">
              <span>{isJapanese ? "創業 2024 —" : "EST. 2024 —"}</span>
              <button type="button" onClick={onOpenRegionPicker} className="region-trigger inline-flex items-center gap-1" aria-label={isJapanese ? "地域を選択" : t("Pilih wilayah")}>
                {locale === "jp" ? "日本" : locale === "en" ? "Global" : "Indonesia"}
                <ChevronDown className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
            <div className="hidden sm:block">{t("Toko Serba Ada")}</div>
            <div>№ 0001</div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="text-xs mono uppercase tracking-widest mb-6 flex items-center gap-3" style={{ color: "var(--accent)" }}>
                <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
                {t("Selamat datang di PaluGada")}
              </div>
              <h1 className="serif leading-[0.85] tracking-tight mb-8 uppercase" style={{ fontSize: isJapanese ? "clamp(3.1rem, 8vw, 7rem)" : "clamp(3.5rem, 9vw, 8.5rem)", lineHeight: isJapanese ? 1.02 : undefined, fontWeight: 800 }}>
                {isJapanese ? (
                  <>欲しいもの、<br /><span className="serif-italic normal-case" style={{ fontWeight: 500 }}>ここに</span>ある。</>
                ) : (
                  isEnglish ? <>You <span style={{ color: "var(--accent)" }}>want it</span>,<br /><span className="serif-italic normal-case" style={{ fontWeight: 500 }}>we’ve</span> got it.</> :
                  <>Apa <span style={{ color: "var(--accent)" }}>lu mau</span>,<br /><span className="serif-italic normal-case" style={{ fontWeight: 500 }}>gua</span> ada.</>
                )}
              </h1>
              <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
                <p className="text-base leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                  {t("Toko serba ada untuk aplikasi premium. Dari Netflix sampai ChatGPT, dari Spotify sampai CapCut Pro — semua ada, semua murah, semua bergaransi.")}
                </p>
                <div className="flex flex-col items-start gap-3">
                  <a href="#katalog" className="catalog-cta inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm hover-lift" style={{ background: "var(--ink)", color: "var(--bg)" }}>
                    <span className="catalog-cta-label">{t("Lihat Semua Barang")}</span>
                    <ArrowRight className="catalog-cta-arrow w-4 h-4" />
                  </a>
                  {!reseller && (
                    <button onClick={onJoinReseller} className="reseller-join-link text-sm font-medium">
                      <span>{t("Atau bergabung sebagai reseller")}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="hover-lift relative" style={{ "--r": "2deg", transform: "rotate(2deg)", background: "var(--bg-2)", border: "1.5px solid var(--ink)" }}>
                <div className="flex items-center justify-between px-5 py-2.5 border-b mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "var(--ink)", background: "var(--bg-3)" }}>
                  <span style={{ fontWeight: 600 }}>{t("BEST SELLER")}</span>
                  <span style={{ color: "var(--accent)" }}>★ 4.9</span>
                </div>
                <div className="p-6 relative">
                  <div className="absolute top-5 right-5">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: featuredProduct?.color, boxShadow: `0 8px 24px -8px ${featuredProduct?.color}80` }}>
                      {(() => {
                        const Icon = ICONS[featuredProduct?.icon] || Sparkles;
                        return <Icon className="w-7 h-7" style={{ color: "white" }} strokeWidth={2.2} />;
                      })()}
                    </div>
                  </div>
                  <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{catalogText(featuredProduct?.category)}</div>
                  {featuredProduct?.id === "__promo_disabled__" && (
                    <div className="inline-flex mb-3 px-2.5 py-1 rounded-full text-[9px] mono uppercase tracking-widest font-bold" style={{ background: "var(--accent)", color: "white" }}>
                      {catalogText("Grand Opening • 1 Hari")}
                    </div>
                  )}
                  <h2 className="serif text-3xl uppercase pr-16 mb-2" style={{ fontWeight: 700 }}>{featuredProduct?.name}</h2>
                  <p className="text-xs mb-4" style={{ color: "var(--ink-dim)" }}>{localizeProduct(featuredProduct)?.tagline}</p>
                </div>
                <div className="px-5 py-4 flex items-end justify-between" style={{ background: "var(--ink)", color: "var(--bg)" }}>
                  <div>
                    {getProductStartingCompareAt(featuredProduct || {}, promos, locale) > getProductStartingPrice(featuredProduct || {}, promos, locale) && (
                      <div className="text-[10px] line-through opacity-50">{money(getProductStartingCompareAt(featuredProduct || {}, promos, locale))}</div>
                    )}
                    <div className="serif" style={{ color: "var(--gold)", fontSize: "1.7rem", fontWeight: 800, lineHeight: 1 }}>
                      {money(getPrice(featuredProduct || {}, getProductStartingPrice(featuredProduct || {}, promos, locale)))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isStoreOpen && <ClosedStoreNotice reason={storeStatus?.closedReason} reasonJa={storeStatus?.closedReasonJa} />}

      {!reseller && (
        <section className="border-b" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "var(--ink)" }}>
                <Crown className="w-6 h-6" style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <div className="serif text-2xl sm:text-3xl" style={{ fontWeight: 500 }}>
                  {isJapanese ? <>リセラー登録で<span className="serif-italic" style={{ color: "var(--accent)" }}>最大10%オフ</span></> : isEnglish ? <>Become a <span className="serif-italic" style={{ color: "var(--accent)" }}>reseller</span> & save up to 10%</> : <>Jadi <span className="serif-italic" style={{ color: "var(--accent)" }}>reseller</span> & dapatkan diskon hingga 10%</>}
                </div>
                <div className="text-sm mt-1" style={{ color: "var(--ink-dim)" }}>
                  {t("Tier Bronze • Silver • Gold — semakin sering belanja, semakin besar margin")}
                </div>
              </div>
            </div>
            <button onClick={onJoinReseller} className="reseller-motion-button px-6 py-3 rounded-full font-semibold text-sm flex items-center gap-2 whitespace-nowrap" style={{ background: "var(--accent)", color: "white" }}>
              <UserPlus className="w-4 h-4" /> {t("Daftar Sekarang")}
            </button>
          </div>
        </section>
      )}

      {reseller && (
        <section className="border-b" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm">
              <Crown className="w-5 h-5" style={{ color: RESELLER_TIERS[reseller.tier]?.color }} />
              <span>
                {isJapanese ? <>リセラー価格 <strong>({reseller.tier})</strong> — すべての価格に{Math.round(RESELLER_TIERS[reseller.tier].discount * 100)}%割引が適用されています</> : isEnglish ? <>Reseller mode active <strong>({reseller.tier})</strong> — all prices include a discount of {Math.round(RESELLER_TIERS[reseller.tier].discount * 100)}%</> : <>Mode reseller aktif <strong>({reseller.tier})</strong> — semua harga sudah termasuk diskon {Math.round(RESELLER_TIERS[reseller.tier].discount * 100)}%</>}
              </span>
            </div>
          </div>
        </section>
      )}

      <WebAppPromoSection />

      <section id="katalog" className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-6">
            <div className="text-xs mono uppercase tracking-widest mb-3 flex items-center gap-3" style={{ color: "var(--accent)" }}>
              <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
              {t("Katalog Pilihan")}
            </div>
            <h2 className="serif leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 500 }}>
              {isJapanese ? <>商品<span className="serif-italic">一覧。</span></> : isEnglish ? <>App <span className="serif-italic">catalog.</span></> : <>Daftar <span className="serif-italic">isi.</span></>}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <div className="relative max-w-md lg:ml-auto">
              <label htmlFor="catalog-search" className="sr-only">{t("Cari aplikasi premium")}</label>
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-dim)" }} />
              <input id="catalog-search" name="q" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Cari aplikasi…")} className="w-full pl-11 pr-4 py-3 rounded-full text-sm border bg-white focus:outline-none focus:border-zinc-800" style={{ borderColor: "var(--line)" }} />
            </div>
          </div>
        </div>

        <nav
          aria-label={isJapanese ? "商品カテゴリーで絞り込む" : t("Filter kategori produk")}
          className="flex gap-2 overflow-x-auto pb-4 scrollbar mb-4 ios-scroll"
          style={{ touchAction: "pan-x pan-y pinch-zoom", overscrollBehaviorX: "contain", overscrollBehaviorY: "auto" }}
        >
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className="px-4 py-2 rounded-full text-sm whitespace-nowrap border transition" style={{ borderColor: category === item ? "var(--ink)" : "var(--line)", background: category === item ? "var(--ink)" : "transparent", color: category === item ? "var(--bg)" : "var(--ink)", fontWeight: category === item ? 600 : 500 }}>
              {catalogText(item)}
            </button>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10">
          <button
            type="button"
            aria-pressed={guaranteeOnly}
            onClick={() => setGuaranteeOnly((current) => !current)}
            className="px-4 py-2 rounded-full text-sm border transition w-fit"
            style={{ borderColor: guaranteeOnly ? "var(--ink)" : "var(--line)", background: guaranteeOnly ? "var(--ink)" : "transparent", color: guaranteeOnly ? "var(--bg)" : "var(--ink)" }}
          >
            {t("Full Garansi")}
          </button>
          <div className="relative w-full sm:w-auto">
            <button
              type="button"
              aria-expanded={sortOpen}
              aria-haspopup="menu"
              onClick={() => setSortOpen((current) => !current)}
              className="w-full sm:w-auto min-w-[250px] px-4 py-3 rounded-[1.4rem] border text-sm flex items-center justify-between gap-3 transition"
              style={{ borderColor: "var(--line)", background: "var(--bg-2)", color: "var(--ink)" }}
            >
              <span>{activeSort.label}</span>
              <ChevronDown className={`w-4 h-4 transition ${sortOpen ? "rotate-180" : ""}`} />
            </button>
            {sortOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-full overflow-hidden rounded-[1.4rem] border shadow-2xl z-20"
                style={{ borderColor: "var(--line)", background: "var(--bg-2)" }}
              >
                {sortOptions.map((option) => {
                  const active = option.value === sortBy;
                  return (
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setSortOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left text-sm transition border-b last:border-b-0"
                      style={{
                        borderColor: "var(--line)",
                        background: active ? "var(--ink)" : "transparent",
                        color: active ? "var(--bg)" : "var(--ink)",
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div
          className="grid grid-flow-col sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-proximity ios-scroll scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 pb-20 filter-fade"
          style={{ touchAction: "pan-x pan-y pinch-zoom", overscrollBehaviorX: "contain", overscrollBehaviorY: "auto" }}
        >
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              className="min-w-[84vw] max-w-[84vw] snap-center sm:min-w-0 sm:max-w-none"
              product={localizeProduct(product)}
              badge={isEnglish ? getProductBadge(product, promos) : undefined}
              promos={promos}
              reviews={reviews.filter((review) => review.productId === product.id)}
              reseller={reseller}
              effectivePrice={getPrice(product, getProductStartingPrice(product, promos, locale))}
              compareAtPrice={getProductStartingCompareAt(product, promos, locale)}
              onOpen={() => onOpen(product)}
              onPickPlan={() => setQuickProduct(product)}
              onAdd={() => onAdd(product)}
              storeClosed={!isStoreOpen}
              delay={index * 0.05}
              index={index}
            />
          ))}
          {filtered.length === 0 && (
            <div className="min-w-full sm:col-span-full text-center py-20 serif text-2xl serif-italic" style={{ color: "var(--ink-dim)" }}>
              {t("Tidak ada hasil yang ditemukan…")}
            </div>
          )}
        </div>
      </section>

      {quickProduct && (
        <QuickPlanModal
          key={quickProduct.id}
          product={localizeProduct(quickProduct)}
          promos={promos}
          getPrice={getPrice}
          storeClosed={!isStoreOpen}
          onClose={() => setQuickProduct(null)}
          onAdd={(selection) => {
            onAdd(quickProduct, selection);
            setQuickProduct(null);
          }}
        />
      )}

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <h2 className="sr-only">{isJapanese ? "購入と保証についてのよくある質問" : t("Pertanyaan umum tentang pembelian dan garansi")}</h2>
        <FAQAccordion />
      </section>

      <PolicySection />
      <ProductRequestSection onRequestProduct={onRequestProduct} />
      <CombinedReviewsSection reviews={reviews} products={products} />
    </div>
  );
}

function ClosedStoreNotice({ reason, reasonJa }) {
  const { t, isJapanese } = useI18n();
  const message = (isJapanese ? reasonJa : t(reason))?.trim() || t("Toko sedang tutup sementara. Silakan cek lagi nanti.");

  return (
    <section className="border-b" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="rounded-[1.5rem] border p-5" style={{ borderColor: "var(--accent)", background: "var(--bg-2)" }}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>{t("Website Tutup")}</div>
              <div className="serif text-2xl leading-none" style={{ fontWeight: 600 }}>{t("Order sedang dinonaktifkan.")}</div>
            </div>
            <div className="serif text-2xl sm:text-3xl leading-tight max-w-2xl" style={{ color: "var(--ink)" }}>{message}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductRequestSection({ onRequestProduct }) {
  const { t, isEnglish, isJapanese } = useI18n();
  const [name, setName] = useState("");
  const [wa, setWa] = useState("");
  const [appName, setAppName] = useState("");
  const [note, setNote] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!name.trim() || !wa.trim() || !appName.trim()) {
      return;
    }

    onRequestProduct({ name, wa, appName, note });
    setName("");
    setWa("");
    setAppName("");
    setNote("");
  };

  return (
    <section id="request-produk" className="max-w-7xl mx-auto px-6 pb-20">
      <div className="paper-card overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-5 p-8 lg:p-10" style={{ background: "var(--ink)", color: "var(--bg)" }}>
          <div className="text-[10px] mono uppercase tracking-widest mb-4 opacity-70">{isJapanese ? "商品リクエスト" : t("Request Produk")}</div>
          <h2 className="serif leading-none mb-5" style={{ fontSize: isJapanese ? "clamp(2.4rem, 4.5vw, 3.5rem)" : "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 500 }}>
            {isJapanese ? <>欲しいアプリが<span className="serif-italic">見つからない？</span></> : isEnglish ? <>Can’t find <span className="serif-italic">your app?</span></> : <>App yang dicari <span className="serif-italic">belum ada?</span></>}
          </h2>
          <p className="text-sm leading-relaxed opacity-75">
            {isJapanese ? "こちらからリクエストしてください。在庫と価格を確認し、提供可能な場合はWhatsAppでご連絡します。" : t("Isi request di sini. Admin bakal cek ketersediaan, harga, dan kabarin kamu lewat WhatsApp kalau produknya bisa disediakan.")}
          </p>
        </div>

        <form onSubmit={submit} className="lg:col-span-7 p-8 lg:p-10 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
          <Field label={isJapanese ? "お名前" : t("Nama")} value={name} onChange={setName} placeholder={isJapanese ? "お名前" : t("Nama kamu")} />
            <Field label="WhatsApp" value={wa} onChange={setWa} placeholder="08xxxxxxxxxx" />
          </div>
          <Field label={isJapanese ? "お探しのサービス" : t("Nama Apps Premium")} value={appName} onChange={setAppName} placeholder={isJapanese ? "例：Disney+、Vidio、WPS" : t("Contoh: Disney+, Vidio, WPS, dll")} />
          <div>
            <label htmlFor="product-request-note" className="block text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "備考" : t("Catatan")}</label>
            <textarea
              id="product-request-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={isJapanese ? "利用期間、プラン、予算などをご記入ください…" : t("Tulis durasi, jenis akun, budget, atau request khusus...")}
              className="w-full min-h-28 px-4 py-3 rounded-2xl border bg-white text-sm focus:outline-none resize-y"
              style={{ borderColor: "var(--line)" }}
            />
          </div>
          <button type="submit" disabled={!name.trim() || !wa.trim() || !appName.trim()} className="px-6 py-3 rounded-full font-semibold text-sm disabled:opacity-40" style={{ background: "var(--accent)", color: "white" }}>
            {isJapanese ? "リクエストを送信" : t("Kirim Request")}
          </button>
        </form>
      </div>
    </section>
  );
}

function CombinedReviewsSection({ reviews, products }) {
  const { t, isEnglish, isJapanese, locale } = useI18n();
  const allReviews = [...reviews]
    .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime())
    .map((review) => ({
      ...localizeReview(review, locale),
      productName: products.find((product) => product.id === review.productId)?.name || (isJapanese ? "商品" : t("Produk")),
    }));

  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs mono uppercase tracking-widest mb-3 flex items-center gap-3" style={{ color: "var(--accent)" }}>
            <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
            {isJapanese ? "すべてのレビュー" : t("Semua Review")}
          </div>
          <h2 className="serif leading-none" style={{ fontSize: "clamp(2.7rem, 5vw, 4.5rem)", fontWeight: 500 }}>
            {isJapanese ? <>お客様の<span className="serif-italic">声。</span></> : isEnglish ? <>Customer <span className="serif-italic">reviews.</span></> : <>Suara <span className="serif-italic">pembeli.</span></>}
          </h2>
        </div>
        <div className="text-sm" style={{ color: "var(--ink-dim)" }}>
          {allReviews.length} {isJapanese ? "件" : t("ulasan gabungan")}
        </div>
      </div>

      {allReviews.length === 0 ? (
        <div className="paper-card p-10 text-center">
          <div className="serif text-3xl serif-italic mb-3" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "レビューはまだありません…" : t("belum ada ulasan…")}</div>
          <p className="text-sm" style={{ color: "var(--ink-dim)" }}>
            {isJapanese ? "投稿されたレビューはこちらに表示されます。" : t("Nanti review dari semua produk akan muncul di sini dalam satu tempat.")}
          </p>
        </div>
      ) : (
        <div
          className="flex gap-4 overflow-x-auto pb-3 ios-scroll snap-x snap-proximity lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
          style={{ touchAction: "pan-x pan-y pinch-zoom", overscrollBehaviorX: "contain", overscrollBehaviorY: "auto" }}
        >
          {allReviews.map((review) => (
            <article key={review.id} className="paper-card p-6 min-w-[84vw] max-w-[84vw] snap-start sm:min-w-[32rem] sm:max-w-[32rem] lg:min-w-0 lg:max-w-none">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center rounded-full border px-3 py-1 text-[10px] mono uppercase tracking-widest mb-3" style={{ borderColor: "var(--line)", color: "var(--accent)", background: "var(--bg-3)" }}>
                    {review.productName}
                  </div>
                  <h3 className="serif text-2xl leading-none mb-2" style={{ fontWeight: 500 }}>{review.name}</h3>
                  <div className="text-xs mono uppercase tracking-widest" style={{ color: "var(--ink-dim)" }}>
                    {new Date(review.createdAt).toLocaleString(locale === "jp" ? "ja-JP" : locale === "en" ? "en" : "id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0" style={{ color: "var(--accent)" }}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="w-4 h-4" fill={index < review.rating ? "currentColor" : "none"} />
                  ))}
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--ink-dim)" }}>
                {review.message}
              </p>

              {review.adminReply && (
                <div className="rounded-2xl border p-4" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
                  <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>{isJapanese ? "ストアからの返信" : t("Balasan Admin")}</div>
                  <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--ink-dim)" }}>{review.adminReply.message}</p>
                  <div className="text-[10px] mono uppercase tracking-widest" style={{ color: "var(--ink-dim)" }}>
                    {new Date(review.adminReply.createdAt).toLocaleString(locale === "jp" ? "ja-JP" : locale === "en" ? "en" : "id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function PolicySection() {
  const { t, isEnglish, isJapanese } = useI18n();
  const policies = isJapanese ? [
    { id: "cara-order", title: "注文方法", items: ["商品、プラン、期間を選び、購入手続きへ進みます。", "選択した方法で支払い、WhatsAppでご連絡ください。", "入金確認後、アカウントまたはアクセス情報をお送りします。"] },
    { id: "garansi", title: "保証・返金", items: ["保証付きプランは、利用期間の3分の2まで保証します。", "保証なしと表示されたプランは保証対象外です。", "利用規約違反によらないアカウント不具合が保証対象です。", "条件を満たす場合、交換または商品代金の50%を返金します。"] },
    { id: "aturan-pakai", title: "利用規約", items: ["許可なくメール、パスワード、PIN、地域、アカウント情報を変更しないでください。", "プランの条件を超えて第三者と共有しないでください。", "利用規約違反は保証対象外となる場合があります。"] },
    { id: "privasi", title: "プライバシー", items: ["氏名、メール、WhatsApp番号は注文処理とサポートに使用します。", "支払い明細は取引確認にのみ使用します。", "顧客情報を第三者の広告目的で販売・共有しません。"] },
  ] : [
    {
      id: "cara-order",
      title: "Cara Order",
      items: [
        "Pilih produk, plan, durasi, lalu checkout.",
        "Bayar sesuai metode yang dipilih dan konfirmasi lewat WhatsApp.",
        "Akun atau akses dikirim setelah pembayaran diverifikasi admin.",
      ],
    },
    {
      id: "garansi",
      title: "Garansi & Refund",
      items: [
        "Plan bertanda Garansi atau Fullgar mendapat garansi selama dua pertiga durasi paket, dibulatkan ke bawah (30 hari menjadi 20 hari; 7 hari menjadi 4 hari).",
        "Plan bertanda No Garansi atau Nogar tidak mendapatkan garansi.",
        "Klaim garansi berlaku untuk kendala akun yang bukan akibat pelanggaran aturan pakai.",
        "Klaim yang memenuhi ketentuan dapat menerima penggantian atau refund sebesar 50% dari nilai produk.",
      ],
    },
    {
      id: "aturan-pakai",
      title: "Aturan Pakai",
      items: [
        "Jangan ubah email, password, PIN, region, atau data akun tanpa izin admin.",
        "Jangan membagikan akses ke pihak lain di luar ketentuan plan.",
        "Pelanggaran aturan pakai dapat membatalkan garansi.",
      ],
    },
    {
      id: "privasi",
      title: "Privasi",
      items: [
        "Data nama, email, dan WhatsApp dipakai untuk proses order dan layanan purna jual.",
        "Bukti pembayaran hanya dipakai untuk verifikasi transaksi.",
        "Data pelanggan tidak dijual atau dibagikan untuk keperluan promosi pihak ketiga.",
      ],
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">
      <div className="text-xs mono uppercase tracking-widest mb-3 flex items-center gap-3" style={{ color: "var(--accent)" }}>
        <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
        {isJapanese ? "ストアポリシー" : t("Kebijakan Toko")}
      </div>
      <h2 className="serif leading-none mb-8" style={{ fontSize: "clamp(2.75rem, 5vw, 4.75rem)", fontWeight: 500 }}>
        {isJapanese ? <>安心して<span className="serif-italic">ご利用いただくために。</span></> : isEnglish ? <>What to <span className="serif-italic">know.</span></> : <>Biar sama-sama <span className="serif-italic">jelas.</span></>}
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {policies.map((policy) => (
          <article key={policy.id} id={policy.id} className="paper-card p-6 scroll-mt-28">
            <h3 className="text-[10px] mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>{t(policy.title)}</h3>
            <ul className="space-y-3 text-sm leading-relaxed" style={{ color: "var(--ink-dim)" }}>
              {policy.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function WebAppPromoSection() {
  const { t, isJapanese } = useI18n();
  return (
    <section className="max-w-7xl mx-auto px-6 pt-12 pb-6">
      <div className="paper-card p-8 sm:p-10 lg:p-14">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base leading-relaxed max-w-3xl mb-6" style={{ color: "var(--ink-dim)" }}>
              {isJapanese ? "PaluGadaをホーム画面に追加すれば、カタログ、在庫、プラン選択、注文、追跡にすぐアクセスできます。" : t("Akses PaluGada lebih cepat langsung dari HP kamu. Buka katalog aplikasi premium, cek stok, pilih plan, buat pesanan, dan lacak order dalam satu web app yang ringan. Simpan ke home screen biar terasa seperti aplikasi sendiri dan lebih praktis buat belanja kapan saja.")}
            </p>
            <h2 className="serif text-3xl sm:text-4xl leading-none uppercase mb-6" style={{ fontWeight: 700 }}>
              {isJapanese ? "PaluGadaをもっと手軽に！" : t("Buka PaluGada lebih cepat!")}
            </h2>
            <a
              href="https://www.mediafire.com/file/rmlsttad7a27m6g/PaluGada_Premium_v1.0.0.APK/file"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border px-6 py-3 text-base font-semibold transition hover-lift"
              style={{ borderColor: "var(--ink)", color: "var(--ink)", background: "transparent" }}
            >
              {isJapanese ? "アプリを入手" : "Install App"}
            </a>
          </div>

          <div className="lg:col-span-5 lg:text-center">
            <div className="text-xs mono uppercase tracking-widest mb-3" style={{ color: "var(--ink-dim)" }}>
              {isJapanese ? "アプリについて" : "Our App"}
            </div>
            <p className="serif uppercase leading-none" style={{ fontSize: "clamp(2.7rem, 5vw, 4.8rem)", fontWeight: 800, color: "var(--accent)" }}>
              {isJapanese ? "ウェブアプリ" : "Web App"}
            </p>
            <div className="mt-6 rounded-[2rem] border p-5 sm:p-6 text-left" style={{ borderColor: "var(--line)", background: "var(--bg)" }}>
              <div className="text-[10px] mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>
                {isJapanese ? "スマートフォンでの使い方" : t("Tips Mobile")}
              </div>
              <ul className="space-y-3 text-sm leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                <li>{isJapanese ? "ホーム画面に追加すれば、ワンタップで開けます。" : t("Simpan website ke home screen biar aksesnya satu tap.")}</li>
                <li>{isJapanese ? "スマートフォンから注文、配送状況の確認、レビューの閲覧ができます。" : t("Checkout, lacak order, dan lihat review tetap nyaman di mobile.")}</li>
                <li>{isJapanese ? "最新の商品情報はブラウザからいつでも確認できます。" : t("Semua update produk premium selalu tersedia langsung dari browser.")}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQAccordion() {
  const { isEnglish, isJapanese } = useI18n();
  const [open, setOpen] = useState("faq");
  const faqItems = isJapanese ? STORE_FAQS_JA : isEnglish ? STORE_FAQS_EN : STORE_FAQS;

  return (
    <div className="paper-card divide-y" style={{ borderColor: "var(--line)" }}>
      {faqItems.map((item) => {
        const active = open === item.id;
        const panelId = `${item.id}-panel`;

        return (
          <div key={item.id} id={item.id} className="scroll-mt-28" style={{ borderColor: "var(--line)" }}>
            <button type="button" aria-expanded={active} aria-controls={panelId} onClick={() => setOpen(active ? "" : item.id)} className="w-full p-6 text-left flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>{item.eyebrow}</div>
                <h3 className="serif text-2xl leading-none" style={{ fontWeight: 500 }}>{item.title}</h3>
              </div>
              <Plus className={`w-5 h-5 transition ${active ? "rotate-45" : ""}`} />
            </button>
            {active && (
              <p id={panelId} className="px-6 pb-6 text-sm leading-relaxed filter-fade" style={{ color: "var(--ink-dim)" }}>{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ProductCard({ product, promos = [], badge = getProductBadge(product, promos), reviews = [], reseller, effectivePrice, compareAtPrice = 0, onOpen, onPickPlan, onAdd, storeClosed = false, delay = 0, index = 0, className = "" }) {
  const { t, isJapanese, money } = useI18n();
  const Icon = ICONS[product.icon] || Sparkles;
  const num = String(index + 1).padStart(3, "0");
  const reviewSummary = getReviewSummary(reviews);

  return (
    <article
      className={`group relative cursor-pointer slidein hover-lift overflow-hidden grid row-span-6 grid-rows-subgrid gap-y-0 ${className}`.trim()}
      style={{ animationDelay: `${delay}s`, background: "var(--bg-2)", border: "1.5px solid var(--ink)" }}
      onClick={onOpen}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-12 focus:z-20 focus:rounded-full focus:px-4 focus:py-2 focus:text-xs focus:font-semibold"
        style={{ background: "var(--ink)", color: "var(--bg)" }}
      >
        {isJapanese ? "詳細を見る" : t("Lihat detail")} {product.name}
      </button>
      <div className="flex items-center justify-between px-5 py-1.5 border-b mono text-[10px] uppercase tracking-[0.15em]" style={{ borderColor: "var(--ink)", background: "var(--bg-3)" }}>
        <span className="flex items-center gap-2" style={{ color: "var(--ink)", fontWeight: 600 }}>
          <img src="/palugada.svg" width="26" height="26" alt="" />
          SKU/{num}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: product.stock > 5 ? "#16a34a" : "var(--accent)" }}></span>
          <span style={{ color: "var(--ink-dim)" }}>{t(product.stock > 0 ? "READY" : "HABIS")}</span>
        </span>
      </div>

      <div className="p-6 pb-5 relative grid row-span-4 grid-rows-subgrid gap-y-0">
        <div className="absolute top-5 right-5">
          <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg" style={{ background: product.color, boxShadow: `0 8px 24px -8px ${product.color}80` }}>
            <Icon className="w-7 h-7" style={{ color: "white" }} strokeWidth={2.2} />
          </div>
        </div>

        <div className="min-h-[60px] pr-16">
          <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{product.category}</div>
          {badge && (
            <div className="inline-flex mb-3 px-2.5 py-1 rounded-full text-[9px] mono uppercase tracking-widest font-bold" style={{ background: "var(--ink)", color: "var(--bg)" }}>
              {t(badge)}
            </div>
          )}
        </div>
        <h3 className="serif text-3xl leading-[0.95] mb-2 uppercase [overflow-wrap:anywhere]" style={{ fontWeight: 700 }}>{product.name}</h3>
        <p className="text-sm leading-snug" style={{ color: "var(--ink-dim)" }}>{product.tagline}</p>

        <div className="grid grid-cols-3 gap-1 mt-5 py-3 border-y-2 border-dashed" style={{ borderColor: "var(--line)" }}>
          <div>
            <div className="text-[9px] mono uppercase tracking-widest mb-0.5" style={{ color: "var(--ink-dim)" }}>{t("Durasi")}</div>
            <div className="text-xs font-bold">{product.duration}</div>
          </div>
          <div className="text-center border-x border-dashed px-1" style={{ borderColor: "var(--line)" }}>
            <div className="text-[9px] mono uppercase tracking-widest mb-0.5" style={{ color: "var(--ink-dim)" }}>{t("Stok")}</div>
            <div className="text-xs font-bold">{product.stock > 0 ? product.stock : "—"}</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] mono uppercase tracking-widest mb-0.5" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "評価" : "Rating"}</div>
            <div className="text-xs font-bold">{reviewSummary.count ? `★ ${reviewSummary.average}` : (isJapanese ? "新着" : t("Baru"))}</div>
          </div>
        </div>
      </div>

      <div className="px-5 py-4 flex items-center justify-between gap-3" style={{ background: "var(--ink)", color: "var(--bg)" }}>
        <div className="min-w-0 flex-1 self-end">
          <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
            {product.pricingPlans?.length && <span className="text-[10px] opacity-60">{t("Mulai dari")}</span>}
            {reseller && <span className="text-[9px] mono px-1.5 py-0.5 font-bold" style={{ background: "var(--gold)", color: "white" }}>RSL</span>}
          </div>
          {compareAtPrice > effectivePrice && <div className="text-[10px] line-through opacity-50 mb-1">{money(compareAtPrice)}</div>}
          <div className="serif leading-none truncate" style={{ color: "var(--gold)", fontSize: "1.7rem", fontWeight: 800 }}>
            {money(effectivePrice)}
          </div>
        </div>
        <button onClick={(event) => { event.stopPropagation(); product.pricingPlans?.length ? onPickPlan() : onAdd(); }} disabled={storeClosed || product.stock === 0} className="w-12 h-12 rounded-full flex items-center justify-center transition disabled:opacity-30 hover:scale-110 active:scale-95 shrink-0" style={{ background: "var(--accent)", color: "white" }} aria-label={t(storeClosed ? "Website Tutup" : "Tambah ke Keranjang")}>
          <Plus className="w-5 h-5" strokeWidth={3.5} />
        </button>
      </div>
    </article>
  );
}

function QuickPlanModal({ product, promos = [], getPrice, storeClosed = false, onClose, onAdd }) {
  const { t, locale, money } = useI18n();
  const [selection, setSelection] = useState(getDefaultPlanSelection(product));
  const selectedPlan = getPlanSelection(product, selection?.planId, selection?.optionId);
  const pricing = getPricingForSelection(product, promos, selectedPlan || selection, locale);
  const effectivePrice = getPrice(product, pricing.displayPrice);
  const compareAtPrice = pricing.compareAt;
  const discount = compareAtPrice > effectivePrice ? Math.round((1 - effectivePrice / compareAtPrice) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center safe-x safe-y" role="dialog" aria-modal="true" aria-labelledby="quick-plan-title">
      <button className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} aria-label={t("Tutup pilihan plan")} />
      <div className="relative w-full max-w-2xl paper-card p-5 sm:p-7 zoomin max-h-[calc(100dvh-2rem)] overflow-y-auto scrollbar ios-scroll">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>
              {t("Pilih dulu sebelum masuk keranjang")}
            </div>
            <h2 id="quick-plan-title" className="serif text-4xl leading-none uppercase" style={{ fontWeight: 600 }}>{product.name}</h2>
            <p className="text-sm mt-2" style={{ color: "var(--ink-dim)" }}>{product.tagline}</p>
          </div>
          <button type="button" onClick={onClose} className="w-10 h-10 rounded-full border flex items-center justify-center shrink-0" style={{ borderColor: "var(--line-2)" }} aria-label={t("Tutup pilihan plan")}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {product.pricingPlans.map((plan) => (
            <div key={plan.id}>
              <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{plan.name}</div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {plan.options.map((option) => {
                  const active = selection?.planId === plan.id && selection?.optionId === option.id;
                  const outOfStock = option.stock !== undefined && option.stock !== null && Number(option.stock) <= 0;

                  return (
                    <button
                      key={option.id}
                      onClick={() => !outOfStock && setSelection({ planId: plan.id, optionId: option.id })}
                      disabled={outOfStock}
                      className="text-left rounded-2xl border px-4 py-3 transition hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
	                      style={{
                        borderColor: active ? "var(--ink)" : "var(--line)",
                        background: active ? "var(--ink)" : "var(--bg-2)",
                        color: active ? "var(--bg)" : "var(--ink)",
                      }}
                    >
	                      <div className="text-sm font-semibold">{option.duration}</div>
                      {option.stock !== undefined && option.stock !== null && (
                        <div className="text-[10px] mono uppercase mt-1 opacity-60">{t(outOfStock ? "Stok habis" : "Stok")} {!outOfStock && option.stock}</div>
                      )}
                      {getPricingForSelection(product, promos, { plan, option }, locale).compareAt > getPrice(product, getPricingForSelection(product, promos, { plan, option }, locale).displayPrice) && (
                        <div className="text-[10px] line-through opacity-50 mt-1">{money(getPricingForSelection(product, promos, { plan, option }, locale).compareAt)}</div>
                      )}
	                      <div className="serif text-2xl leading-none mt-1" style={{ color: active ? "var(--accent)" : "var(--accent)" }}>
	                        {money(getPrice(product, getPricingForSelection(product, promos, { plan, option }, locale).displayPrice))}
	                      </div>
	                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[1.5rem] p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4" style={{ background: "var(--ink)", color: "var(--bg)" }}>
          <div>
            <div className="text-[10px] mono uppercase tracking-widest opacity-60 mb-2">{t("Pilihan kamu")}</div>
            <div className="font-semibold">{selectedPlan?.plan.name} - {selectedPlan?.option.duration}</div>
            <div className="flex items-center gap-2 mt-2">
              {compareAtPrice > effectivePrice && <span className="text-xs line-through opacity-50">{money(compareAtPrice)}</span>}
              {discount > 0 && <span className="text-[9px] mono px-1.5 py-0.5 font-bold" style={{ background: "var(--accent)", color: "white" }}>-{discount}%</span>}
            </div>
            <div className="serif mt-1" style={{ color: "var(--accent)", fontSize: "2.25rem", fontWeight: 800, lineHeight: 1 }}>{money(effectivePrice)}</div>
          </div>
          <button onClick={() => onAdd(selection)} disabled={storeClosed} className="px-6 py-4 rounded-full font-semibold text-sm whitespace-nowrap transition hover:scale-[1.02] disabled:opacity-40" style={{ background: "var(--accent)", color: "white" }}>
            {t(storeClosed ? "Website Tutup" : "Tambah ke Keranjang")}
          </button>
        </div>
      </div>
    </div>
  );
}

function getReviewSummary(reviews = []) {
  if (!reviews.length) {
    return { average: "0.0", count: 0 };
  }

  const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
  return {
    average: (total / reviews.length).toFixed(1),
    count: reviews.length,
  };
}

function productHasGuarantee(product) {
  const text = [
    product.tagline,
    product.description,
    ...(product.features || []),
    ...(product.pricingPlans || []).flatMap((plan) => [plan.name, ...plan.options.map((option) => option.duration)]),
  ]
    .join(" ")
    .toLowerCase();

  return text.includes("garansi") || text.includes("fullgar") || text.includes("fullgarr");
}

function getProductBadge(product, promos = []) {
  if (product.id === "p_netflix") {
    return "Best Seller";
  }
  if (productHasGuarantee(product)) {
    return "Full Garansi";
  }
  if (getProductStartingPrice(product, promos) <= 10000) {
    return "Termurah";
  }
  return "";
}

function ReviewStars({ rating, onChange, size = "md" }) {
  const { isEnglish, isJapanese } = useI18n();
  const sizeClass = size === "sm" ? "w-4 h-4" : "w-6 h-6";

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((value) => {
        const active = value <= rating;
        const Icon = (
          <Star
            className={`${sizeClass} ${active ? "fill-current star-pop" : ""}`}
            style={{ color: active ? "var(--accent)" : "var(--line-2)" }}
          />
        );

        if (!onChange) {
          return <span key={value}>{Icon}</span>;
        }

        return (
          <button key={value} type="button" onClick={() => onChange(value)} className="transition hover:scale-110" aria-label={isJapanese ? `5点満点中${value}点` : isEnglish ? `Rate ${value} out of 5` : `Beri rating ${value} dari 5`} aria-pressed={value === rating}>
            {Icon}
          </button>
        );
      })}
    </div>
  );
}

export function Detail({ product, promos = [], reviews = [], storeStatus = { isOpen: true, closedReason: "" }, reseller, getPrice, onBack, onAdd, onReview, onBuy }) {
  const { isEnglish, t, isJapanese, locale, money } = useI18n();
  const [qty, setQty] = useState(1);
  const [selection, setSelection] = useState(getDefaultPlanSelection(product));
  const selectedPlan = getPlanSelection(product, selection?.planId, selection?.optionId);
  const pricing = getPricingForSelection(product, promos, selectedPlan || selection, locale);
  const effectivePrice = getPrice(product, pricing.displayPrice);
  const discount = pricing.compareAt > effectivePrice ? Math.round((1 - effectivePrice / pricing.compareAt) * 100) : 0;
  const selectedCartOption = selectedPlan
    ? {
        planId: selectedPlan.plan.id,
        optionId: selectedPlan.option.id,
      }
    : null;
  const reviewSummary = getReviewSummary(reviews);
  const isStoreOpen = storeStatus?.isOpen !== false;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <button onClick={onBack} className="motion-back-button flex items-center gap-2 text-sm mb-10" style={{ color: "var(--ink-dim)" }}>
        <ArrowLeft className="w-4 h-4" /> {isJapanese ? "戻る" : t("Kembali")}
      </button>

      {!isStoreOpen && (
        <div className="mb-8">
          <ClosedStoreNotice reason={storeStatus?.closedReason} reasonJa={storeStatus?.closedReasonJa} />
        </div>
      )}

      <div className="text-xs mono uppercase tracking-widest mb-4 flex items-center gap-3" style={{ color: "var(--accent)" }}>
        <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
        {product.category}
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="paper-card p-12 lg:p-16 flex items-center justify-center relative overflow-hidden grain" style={{ background: `linear-gradient(135deg, ${product.color}10, ${product.color}02)`, border: `1px solid ${product.color}30` }}>
            <ProductIcon icon={product.icon} color={product.color} size={220} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="paper-card p-3"><Shield className="w-4 h-4 mx-auto mb-1" style={{ color: "var(--accent)" }} /><div className="text-[10px] mono uppercase tracking-wider">{isJapanese ? "保証" : t("Garansi")}</div></div>
            <div className="paper-card p-3"><Zap className="w-4 h-4 mx-auto mb-1" style={{ color: "var(--accent)" }} /><div className="text-[10px] mono uppercase tracking-wider">{isJapanese ? "即時" : t("Instan")}</div></div>
            <div className="paper-card p-3"><Award className="w-4 h-4 mx-auto mb-1" style={{ color: "var(--accent)" }} /><div className="text-[10px] mono uppercase tracking-wider">{isJapanese ? "正規品" : t("Original")}</div></div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h1 className="serif tracking-tight mb-3 leading-none" style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 500 }}>
            {product.name.split(" ")[0]} <span className="serif-italic">{product.name.split(" ").slice(1).join(" ")}</span>{!isJapanese && "."}
          </h1>
          <div className="text-lg serif-italic mb-6" style={{ color: "var(--ink-dim)" }}>"{product.tagline}"</div>
          {product.pricingPlans?.length && (
            <div className="paper-card p-5 mb-8">
              <div className="text-xs mono uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>{t("Pilih Plan & Durasi")}</div>
              <div className="space-y-4">
                {product.pricingPlans.map((plan) => (
                  <div key={plan.id}>
                    <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{plan.name}</div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {plan.options.map((option) => {
                        const active = selection?.planId === plan.id && selection?.optionId === option.id;
                        const outOfStock = option.stock !== undefined && option.stock !== null && Number(option.stock) <= 0;
                        return (
                          <button
                            key={option.id}
                            onClick={() => !outOfStock && setSelection({ planId: plan.id, optionId: option.id })}
                            disabled={outOfStock}
                            className="rounded-2xl border px-4 py-3 text-left transition hover:scale-[1.01] disabled:opacity-40 disabled:hover:scale-100"
                            style={{
                              borderColor: active ? "var(--ink)" : "var(--line)",
                              background: active ? "var(--ink)" : "white",
                              color: active ? "var(--bg)" : "var(--ink)",
                            }}
                          >
                            <div className="text-sm font-semibold">{option.duration}</div>
                            {option.stock !== undefined && option.stock !== null && (
                              <div className="text-[10px] mono uppercase mt-1 opacity-60">{t(outOfStock ? "Stok habis" : "Stok")} {!outOfStock && option.stock}</div>
                            )}
                            {getPricingForSelection(product, promos, { plan, option }, locale).compareAt > getPrice(product, getPricingForSelection(product, promos, { plan, option }, locale).displayPrice) && (
                              <div className="text-[10px] line-through opacity-50 mt-1">{money(getPricingForSelection(product, promos, { plan, option }, locale).compareAt)}</div>
                            )}
                            <div className="serif text-2xl leading-none mt-1" style={{ color: active ? "var(--gold)" : "var(--accent)", fontWeight: 600 }}>{money(getPrice(product, getPricingForSelection(product, promos, { plan, option }, locale).displayPrice))}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 mb-8">
            <ReviewStars rating={Math.round(Number(reviewSummary.average) || 0)} size="sm" />
            <span className="text-sm ml-2" style={{ color: "var(--ink-dim)" }}>
              {reviewSummary.count ? `${reviewSummary.average} - ${reviewSummary.count} ${isJapanese ? "件のレビュー" : t("ulasan")}` : t("Belum ada ulasan.")}
            </span>
          </div>
          <div className="flex items-baseline gap-4 mb-8 pb-8 border-b" style={{ borderColor: "var(--line)" }}>
            <div className="serif leading-none" style={{ color: "var(--accent)", fontSize: "clamp(3rem, 5vw, 4.5rem)", fontWeight: 600 }}>{money(effectivePrice)}</div>
            {pricing.compareAt > effectivePrice && (
              <div>
                <div className="text-xl line-through" style={{ color: "var(--ink-dim)" }}>{money(pricing.compareAt)}</div>
                <div className="text-xs mono mt-1" style={{ color: "var(--accent)" }}>{isJapanese ? `${discount}%オフ` : isEnglish ? `SAVE ${discount}%` : `HEMAT ${discount}%`}</div>
              </div>
            )}
            {reseller && (
              <div className="ml-auto text-right">
                <div className="text-[10px] mono uppercase tracking-widest" style={{ color: "var(--ink-dim)" }}>Reseller {reseller.tier}</div>
                <div className="text-xs font-semibold" style={{ color: "var(--gold)" }}>−{Math.round(RESELLER_TIERS[reseller.tier].discount * 100)}% applied</div>
              </div>
            )}
          </div>
          {selectedPlan && (
            <div className="rounded-2xl border px-4 py-3 mb-8 text-sm" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
              {isJapanese ? "選択中：" : t("Pilihan:")} <strong>{selectedPlan.plan.name}</strong> - {selectedPlan.option.duration}
            </div>
          )}
          <p className="leading-relaxed mb-8 text-base" style={{ color: "var(--ink-dim)" }}>{product.description}</p>
          <div className="mb-10">
            <div className="text-xs mono uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>{t("Yang Termasuk")}</div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 text-sm border-b pb-3" style={{ borderColor: "var(--line)" }}>
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-full" style={{ borderColor: "var(--line-2)" }}>
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="p-3" aria-label={isJapanese ? `${product.name}の数量を減らす` : isEnglish ? `Decrease quantity of ${product.name}` : `Kurangi jumlah ${product.name}`}><Minus className="w-4 h-4" /></button>
              <span className="px-5 mono font-bold">{qty}</span>
              <button type="button" onClick={() => setQty(qty + 1)} className="p-3" aria-label={isJapanese ? `${product.name}の数量を増やす` : isEnglish ? `Increase quantity of ${product.name}` : `Tambah jumlah ${product.name}`}><Plus className="w-4 h-4" /></button>
            </div>
            <div className="text-sm mono" style={{ color: "var(--ink-dim)" }}>{t("Stok")} {product.stock}</div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => onAdd(qty, selectedCartOption)} disabled={!isStoreOpen || product.stock === 0} className="flex-1 py-4 rounded-full border font-semibold text-sm hover:bg-white transition disabled:opacity-40" style={{ borderColor: "var(--line-2)" }}>+ {t("Keranjang")}</button>
            <button onClick={() => onBuy(qty, selectedCartOption)} disabled={!isStoreOpen || product.stock === 0} className="flex-1 py-4 rounded-full font-semibold text-sm transition disabled:opacity-90 hover:scale-[1.02]" style={{ background: "var(--accent)", color: "white" }}>{t(isStoreOpen ? "Beli Sekarang" : "Website Tutup")}{isStoreOpen && " →"}</button>
          </div>
        </div>
      </div>

      <ReviewsSection reviews={reviews} onReview={onReview} />
    </div>
  );
}

function ReviewsSection({ reviews, onReview }) {
  const { isEnglish, t, isJapanese, locale } = useI18n();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const reviewSummary = getReviewSummary(reviews);

  const submit = (event) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      return;
    }

    onReview({ name, message, rating });
    setName("");
    setMessage("");
    setRating(5);
  };

  return (
    <section className="mt-16 grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4">
        <div className="paper-card p-7 sticky top-28">
          <div className="text-xs mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>{isJapanese ? "レビュー" : "Reviews"}</div>
          <h2 className="serif text-4xl leading-none mb-4" style={{ fontWeight: 500 }}>
            {isJapanese ? <>評価と<span className="serif-italic">レビュー。</span></> : isEnglish ? <>Ratings & <span className="serif-italic">reviews.</span></> : <>Bintang & <span className="serif-italic">ulasan.</span></>}
          </h2>
          <div className="flex items-center gap-3 mb-3">
            <ReviewStars rating={Math.round(Number(reviewSummary.average) || 0)} />
            <span className="serif text-3xl" style={{ color: "var(--accent)", fontWeight: 700 }}>
              {reviewSummary.count ? reviewSummary.average : "-"}
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-dim)" }}>
            {reviewSummary.count ? (isJapanese ? `購入者レビュー ${reviewSummary.count}件` : isEnglish ? `${reviewSummary.count} customer reviews.` : `${reviewSummary.count} ulasan dari pembeli.`) : (isJapanese ? "レビューはまだありません。最初のレビューを投稿してください。" : t("Belum ada ulasan. Jadilah yang pertama kasih testimoni."))}
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-5">
        <form onSubmit={submit} className="paper-card p-7">
          <div className="text-xs mono uppercase tracking-widest mb-5" style={{ color: "var(--accent)" }}>{t("Tulis Ulasan")}</div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label={t("Nama")} value={name} onChange={setName} placeholder={isJapanese ? "お名前" : t("Nama kamu")} />
            <div>
              <label className="block text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "評価" : "Rating"}</label>
              <div className="h-[46px] flex items-center">
                <ReviewStars rating={rating} onChange={setRating} />
              </div>
            </div>
          </div>
          <label htmlFor="review-message" className="block text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "レビュー" : t("Ulasan")}</label>
          <textarea
            id="review-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={isJapanese ? "購入した商品の感想をお聞かせください…" : t("Ceritain pengalaman order kamu...")}
            className="w-full min-h-32 px-4 py-3 rounded-2xl border bg-white text-sm focus:outline-none resize-y"
            style={{ borderColor: "var(--line)" }}
          />
          <button type="submit" disabled={!name.trim() || !message.trim()} className="mt-4 px-6 py-3 rounded-full font-semibold text-sm disabled:opacity-40" style={{ background: "var(--accent)", color: "white" }}>
            {t("Kirim Ulasan")}
          </button>
        </form>

        {reviews.length === 0 ? (
          <div className="paper-card p-7 text-sm" style={{ color: "var(--ink-dim)" }}>
            {isJapanese ? "この商品のレビューはまだありません。" : t("Belum ada ulasan untuk produk ini.")}
          </div>
        ) : (
          reviews.map((rawReview) => {
            const review = localizeReview(rawReview, locale);
            return (
            <article key={review.id} className="paper-card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <div className="serif text-2xl leading-none" style={{ fontWeight: 500 }}>{review.name}</div>
                  <div className="text-[10px] mono uppercase tracking-widest mt-1" style={{ color: "var(--ink-dim)" }}>
                    {new Date(review.createdAt).toLocaleString(locale === "jp" ? "ja-JP" : locale === "en" ? "en" : "id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                <ReviewStars rating={Number(review.rating)} size="sm" />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-dim)" }}>{review.message}</p>
              {review.adminReply && (
                <div className="mt-4 rounded-2xl border p-4" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
                  <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>
                    {isJapanese ? "ストアからの返信" : t("Balasan Admin")}
                  </div>
                  <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--ink-dim)" }}>{review.adminReply.message}</p>
                  <div className="text-[10px] mono uppercase tracking-widest" style={{ color: "var(--ink-dim)" }}>
                    {new Date(review.adminReply.createdAt).toLocaleString(locale === "jp" ? "ja-JP" : locale === "en" ? "en" : "id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              )}
            </article>
            );
          })
        )}
      </div>
    </section>
  );
}

export function TrackOrder({ onFindOrder, onBack }) {
  const { isEnglish, t, isJapanese } = useI18n();
  const [orderId, setOrderId] = useState("");
  const [wa, setWa] = useState("");
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setSearched(true);
    setFoundOrder(await onFindOrder(orderId.trim(), wa));
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <button onClick={onBack} className="motion-back-button flex items-center gap-2 text-sm mb-8" style={{ color: "var(--ink-dim)" }}>
        <ArrowLeft className="w-4 h-4" /> {isJapanese ? "ストアへ戻る" : t("Kembali ke toko")}
      </button>
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 paper-card p-7">
          <div className="text-xs mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>{t("Lacak Pesanan")}</div>
          <h1 className="serif leading-none mb-4" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 500 }}>
            {isJapanese ? <>注文<span className="serif-italic">確認。</span></> : isEnglish ? <>Track <span className="serif-italic">your order.</span></> : <>Lacak <span className="serif-italic">order.</span></>}
          </h1>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--ink-dim)" }}>
            {isJapanese ? "注文IDと購入時に入力したWhatsApp番号を入力してください。" : t("Masukkan Order ID dan nomor WhatsApp yang dipakai checkout untuk melihat status pesanan.")}
          </p>
          <form onSubmit={submit} className="space-y-4">
            <Field label={t("Order ID")} value={orderId} onChange={setOrderId} placeholder="ORD-XXXX" />
            <Field label={t("Nomor WhatsApp")} value={wa} onChange={setWa} placeholder="08xxxxxxxxxx" />
            <button type="submit" disabled={loading || !orderId.trim() || !wa.trim()} className="w-full py-4 rounded-full font-semibold text-sm disabled:opacity-40" style={{ background: "var(--accent)", color: "white" }}>
              {loading ? (isJapanese ? "確認中…" : t("Mengecek...")) : (isJapanese ? "状況を確認" : t("Cek Status"))}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7">
          {loading ? (
            <div className="paper-card p-10 text-center serif text-2xl serif-italic" style={{ color: "var(--ink-dim)" }}>
              {isJapanese ? "注文を検索中…" : t("mencari pesanan...")}
            </div>
          ) : !searched ? (
            <div className="paper-card p-10 text-center serif text-2xl serif-italic" style={{ color: "var(--ink-dim)" }}>
              {isJapanese ? "注文状況がここに表示されます。" : t("Status pesanan akan tampil di sini.")}
            </div>
          ) : foundOrder ? (
            <OrderTrackingCard order={foundOrder} />
          ) : (
            <div className="paper-card p-10 text-center">
              <div className="serif text-3xl serif-italic mb-3" style={{ color: "var(--ink-dim)" }}>{t("Pesanan tidak ditemukan")}</div>
              <p className="text-sm" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "注文IDとWhatsApp番号をご確認ください。" : t("Cek lagi Order ID dan nomor WhatsApp kamu.")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OrderTrackingCard({ order }) {
  const { t, locale, catalogText } = useI18n();
  const orderCurrency = order.currency || "IDR";
  const steps = ["Menunggu Pembayaran", "Menunggu Verifikasi", "Diproses", "Selesai"];
  const activeIndex = Math.max(0, steps.indexOf(order.status));
  const payment = getPaymentDetail(order.buyer.method);

  return (
    <div className="paper-card p-7 receipt-rise">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <div className="mono text-xs mb-2" style={{ color: "var(--accent)" }}>{order.id}</div>
          <h2 className="serif text-4xl leading-none" style={{ fontWeight: 500 }}>{order.buyer.name}</h2>
          <p className="text-sm mt-2" style={{ color: "var(--ink-dim)" }}>{new Date(order.createdAt).toLocaleString(locale === "jp" ? "ja-JP" : locale === "en" ? "en" : "id-ID")}</p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs mono uppercase w-fit" style={{ background: "var(--ink)", color: "var(--bg)" }}>{t(order.status)}</span>
      </div>

      <div className="grid sm:grid-cols-4 gap-2 mb-7">
        {steps.map((step, index) => {
          const active = index <= activeIndex && order.status !== "Dibatalkan";
          return (
            <div key={step} className="rounded-2xl border p-3 text-xs" style={{ borderColor: active ? "var(--ink)" : "var(--line)", background: active ? "var(--bg-3)" : "transparent" }}>
              <div className="mono text-[9px] uppercase tracking-widest mb-1" style={{ color: active ? "var(--accent)" : "var(--ink-dim)" }}>{locale === "jp" ? "手順" : "Step"} {index + 1}</div>
              <div className="font-semibold">{t(step)}</div>
            </div>
          );
        })}
      </div>

      <div className="space-y-2 border-t pt-5 mb-5" style={{ borderColor: "var(--line)" }}>
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between gap-4 text-sm">
            <span>{item.qty}x {item.name}{item.plan ? ` - ${catalogText(item.plan)} (${catalogText(item.duration)})` : ""}</span>
            <span className="mono" style={{ color: "var(--ink-dim)" }}>{fmtCurrency(item.price * item.qty, orderCurrency)}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-4 text-sm" style={{ background: "var(--bg-3)" }}>
        <div className="flex justify-between gap-4 mb-2"><span style={{ color: "var(--ink-dim)" }}>{t("Metode")}</span><strong>{payment.label}</strong></div>
        <div className="flex justify-between gap-4 mb-2"><span style={{ color: "var(--ink-dim)" }}>{t("Tujuan")}</span><span className="mono text-right">{payment.accountNumber}</span></div>
        <div className="flex justify-between gap-4"><span style={{ color: "var(--ink-dim)" }}>{t("Total")}</span><strong style={{ color: "var(--accent)" }}>{fmtCurrency(order.total, orderCurrency)}</strong></div>
      </div>
    </div>
  );
}

export function CartView({ items, total, originalTotal, updateQty, remove, onBack, onCheckout, storeStatus = { isOpen: true, closedReason: "" } }) {
  const { isEnglish, t, isJapanese, product: localizeProduct, catalogText, money } = useI18n();
  const savings = originalTotal - total;
  const isStoreOpen = storeStatus?.isOpen !== false;
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <button onClick={onBack} className="motion-back-button flex items-center gap-2 text-sm mb-8" style={{ color: "var(--ink-dim)" }}>
        <ArrowLeft className="w-4 h-4" /> {isJapanese ? "買い物を続ける" : t("Lanjut belanja")}
      </button>
      <div className="text-xs mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>{t("Keranjang")}</div>
      <h1 className="serif leading-none mb-3" style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 500 }}>
        {t("Keranjang")}{!isJapanese && <span className="serif-italic">.</span>}
      </h1>
      <div className="text-sm mb-12" style={{ color: "var(--ink-dim)" }}>{items.length} {isJapanese ? "点の商品" : isEnglish && items.length === 1 ? "item" : t("produk")}</div>
      {!isStoreOpen && (
        <div className="mb-8">
          <ClosedStoreNotice reason={storeStatus?.closedReason} reasonJa={storeStatus?.closedReasonJa} />
        </div>
      )}

      {items.length === 0 ? (
        <div className="paper-card text-center py-24">
          <ShoppingCart className="w-12 h-12 mx-auto mb-4" style={{ color: "var(--ink-dim)" }} />
          <div className="serif text-3xl serif-italic mb-6" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "カートは空です…" : t("masih kosong…")}</div>
          <button onClick={onBack} className="px-6 py-3 rounded-full font-semibold text-sm" style={{ background: "var(--ink)", color: "var(--bg)" }}>{isJapanese ? "商品を見る" : t("Mulai Belanja")}</button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="min-w-0 lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div key={item.cartKey} className="paper-card grid grid-cols-[auto_minmax(0,1fr)] gap-4 p-4 sm:flex sm:items-center sm:p-5">
                <div className="shrink-0">
                  <ProductIcon icon={item.icon} color={item.color} size={56} />
                </div>
                <div className="min-w-0 sm:flex-1">
                  <div className="serif text-xl" style={{ fontWeight: 500 }}>{item.name}</div>
                  <div className="text-xs serif-italic" style={{ color: "var(--ink-dim)" }}>
                    {item.selectedPlanName ? `${catalogText(item.selectedPlanName)} - ${catalogText(item.selectedDuration)}` : `${catalogText(item.duration)} · ${localizeProduct(item).tagline}`}
                  </div>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-bold" style={{ color: "var(--accent)" }}>{money(item.effectivePrice)}</span>
                    {Math.max(item.compareAtPrice || item.price, item.price) > item.effectivePrice && (
                      <span className="text-xs line-through" style={{ color: "var(--ink-dim)" }}>{money(Math.max(item.compareAtPrice || item.price, item.price))}</span>
                    )}
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:justify-end">
                  <div className="flex shrink-0 items-center border rounded-full" style={{ borderColor: "var(--line-2)" }}>
                    <button type="button" onClick={() => updateQty(item.cartKey, -1)} className="p-2" aria-label={isJapanese ? `${item.name}の数量を減らす` : isEnglish ? `Decrease quantity of ${item.name}` : `Kurangi jumlah ${item.name}`}><Minus className="w-3 h-3" /></button>
                    <span className="px-3 mono text-sm">{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.cartKey, 1)} className="p-2" aria-label={isJapanese ? `${item.name}の数量を増やす` : isEnglish ? `Increase quantity of ${item.name}` : `Tambah jumlah ${item.name}`}><Plus className="w-3 h-3" /></button>
                  </div>
                  <button type="button" onClick={() => remove(item.cartKey)} className="p-2 hover:text-red-500" style={{ color: "var(--ink-dim)" }} aria-label={isJapanese ? `${item.name}をカートから削除` : isEnglish ? `Remove ${item.name} from cart` : `Hapus ${item.name} dari keranjang`}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="paper-card min-w-0 p-5 sm:p-7 h-fit lg:sticky lg:top-32">
            <div className="text-xs mono uppercase tracking-widest mb-5" style={{ color: "var(--accent)" }}>{isJapanese ? "ご注文内容" : t("Ringkasan")}</div>
            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between"><span style={{ color: "var(--ink-dim)" }}>{t("Subtotal")}</span><span>{money(originalTotal)}</span></div>
              {savings > 0 && <div className="flex justify-between"><span style={{ color: "var(--ink-dim)" }}>{isJapanese ? "リセラー割引" : t("Diskon Reseller")}</span><span style={{ color: "var(--accent)" }}>−{money(savings)}</span></div>}
              <div className="flex justify-between"><span style={{ color: "var(--ink-dim)" }}>{isJapanese ? "手数料" : t("Biaya admin")}</span><span>{isJapanese ? "無料" : t("Gratis")}</span></div>
            </div>
            <div className="border-t pt-5 mb-6" style={{ borderColor: "var(--line)" }}>
              <div className="text-xs mono uppercase mb-1" style={{ color: "var(--ink-dim)" }}>{t("Total")}</div>
              <div className="serif" style={{ color: "var(--accent)", fontSize: "clamp(2.25rem, 13vw, 2.5rem)", fontWeight: 600, lineHeight: 1 }}>{money(total)}</div>
            </div>
            <button onClick={onCheckout} disabled={!isStoreOpen} className="w-full py-4 rounded-full font-semibold text-sm transition hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-40" style={{ background: "var(--accent)", color: "white" }}>
              {isStoreOpen ? (isJapanese ? "購入手続きへ" : t("Lanjut ke Checkout")) : t("Website Tutup")} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Checkout({
  items,
  subtotal,
  total,
  couponDiscount = 0,
  appliedCoupon,
  reseller,
  storeStatus = { isOpen: true, closedReason: "" },
  onBack,
  onApplyCoupon,
  onRemoveCoupon,
  onPlace,
}) {
  const { isEnglish, t, isJapanese, catalogText, money } = useI18n();
  const [name, setName] = useState(reseller?.name || "");
  const [email, setEmail] = useState(reseller?.email || "");
  const [wa, setWa] = useState(reseller?.wa || "");
  const [method, setMethod] = useState("DANA");
  const selectedMethod = isJapanese ? "QRIS" : method;
  const [couponCode, setCouponCode] = useState(appliedCoupon?.code || "");
  const [submitting, setSubmitting] = useState(false);
  const isStoreOpen = storeStatus?.isOpen !== false;

  const submit = async () => {
    if (!isStoreOpen || !name || !email || !wa) {
      return;
    }
    setSubmitting(true);
    await onPlace({ name, email, wa, method: selectedMethod });
    setSubmitting(false);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="serif text-3xl serif-italic mb-4" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "カートは空です…" : t("keranjang kosong…")}</div>
        <button onClick={onBack} className="px-6 py-3 rounded-full" style={{ background: "var(--ink)", color: "var(--bg)" }}>{isJapanese ? "戻る" : t("Kembali")}</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <button onClick={onBack} className="motion-back-button flex items-center gap-2 text-sm mb-8" style={{ color: "var(--ink-dim)" }}>
        <ArrowLeft className="w-4 h-4" /> {isJapanese ? "カートへ戻る" : t("Kembali ke keranjang")}
      </button>
      <div className="text-xs mono uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>{isJapanese ? "注文手続き" : t("Selesaikan Pesanan")}</div>
      <h1 className="serif leading-none mb-12" style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 500 }}>
        {isJapanese ? <>注文を<span className="serif-italic">確定。</span></> : isEnglish ? <>Complete<span className="serif-italic"> your order.</span></> : <>Selesaikan<span className="serif-italic"> pesanan.</span></>}
      </h1>
      {!isStoreOpen && (
        <div className="mb-8">
          <ClosedStoreNotice reason={storeStatus?.closedReason} reasonJa={storeStatus?.closedReasonJa} />
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <div className="paper-card p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center serif text-sm" style={{ background: "var(--ink)", color: "var(--bg)" }}>1</div>
              <div className="text-xs mono uppercase tracking-widest" style={{ color: "var(--accent)" }}>{t("Data Pembeli")}</div>
            </div>
            <div className="space-y-4">
              <Field label={t("Nama Lengkap")} value={name} onChange={setName} placeholder="John Doe" />
              <Field label={isJapanese ? "メールアドレス" : "Email"} value={email} onChange={setEmail} type="email" placeholder={isJapanese ? "name@example.com" : t("kamu@email.com")} />
              <Field label={t("Nomor WhatsApp")} value={wa} onChange={setWa} placeholder="08xxxxxxxxxx" />
            </div>
          </div>

          <div className="paper-card p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center serif text-sm" style={{ background: "var(--ink)", color: "var(--bg)" }}>2</div>
              <div className="text-xs mono uppercase tracking-widest" style={{ color: "var(--accent)" }}>{t("Metode Pembayaran")}</div>
            </div>
            <div className={isJapanese ? "grid grid-cols-1 gap-3" : "grid grid-cols-2 sm:grid-cols-3 gap-3"}>
              {(isJapanese ? ["QRIS"] : PAYMENT_METHODS).map((item) => (
                <button key={item} type="button" onClick={() => setMethod(item)} className="py-4 rounded-xl border text-sm font-semibold transition" style={{ borderColor: selectedMethod === item ? "var(--ink)" : "var(--line)", background: selectedMethod === item ? "var(--ink)" : "transparent", color: selectedMethod === item ? "var(--bg)" : "var(--ink)" }}>
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border p-4 text-sm leading-relaxed" style={{ borderColor: "var(--line)", background: "var(--bg-3)", color: "var(--ink-dim)" }}>
              {isJapanese ? "注文後、QRISコードでお支払いのうえWhatsAppでご連絡ください。入金確認後、アカウント情報をお送りします。" : t("Setelah order dibuat, lakukan pembayaran sesuai metode yang dipilih lalu konfirmasi via WhatsApp. Akun akan dikirim admin setelah pembayaran diverifikasi.")}
            </div>
          </div>
        </div>

        <div className="paper-card p-7 h-fit">
          <div className="text-xs mono uppercase tracking-widest mb-4" style={{ color: "var(--accent)" }}>{t("Pesananmu")}</div>
          <div className="space-y-3 mb-5 max-h-60 overflow-y-auto scrollbar">
            {items.map((item) => (
              <div key={item.cartKey} className="flex items-center gap-3 text-sm pb-3 border-b" style={{ borderColor: "var(--line)" }}>
                <ProductIcon icon={item.icon} color={item.color} size={36} />
                <div className="flex-1 min-w-0">
                  <div className="truncate font-medium">{item.name}</div>
                  <div className="text-xs" style={{ color: "var(--ink-dim)" }}>
                    {item.selectedPlanName ? `${catalogText(item.selectedPlanName)} - ${catalogText(item.selectedDuration)}` : catalogText(item.duration)}
                  </div>
                  <div className="text-xs" style={{ color: "var(--ink-dim)" }}>{item.qty}× {money(item.effectivePrice)}</div>
                </div>
                <div className="font-bold text-sm">{money(item.effectivePrice * item.qty)}</div>
              </div>
            ))}
          </div>
          <div className="border-t pt-5 mb-6" style={{ borderColor: "var(--line)" }}>
            <div className="space-y-2 text-sm mb-5">
              <div className="flex justify-between gap-4">
                <span style={{ color: "var(--ink-dim)" }}>{t("Subtotal")}</span>
                <span>{money(subtotal)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between gap-4">
                  <span style={{ color: "var(--ink-dim)" }}>{isJapanese ? "クーポン" : t("Kupon")} {appliedCoupon?.code}</span>
                  <span style={{ color: "var(--accent)" }}>-{money(couponDiscount)}</span>
                </div>
              )}
            </div>
            <CouponBox
              code={couponCode}
              setCode={setCouponCode}
              appliedCoupon={appliedCoupon}
              onApply={() => onApplyCoupon?.(couponCode)}
              onRemove={() => {
                setCouponCode("");
                onRemoveCoupon?.();
              }}
            />
          </div>
          <div className="border-t pt-5 mb-6" style={{ borderColor: "var(--line)" }}>
            <div className="text-xs mono uppercase mb-1" style={{ color: "var(--ink-dim)" }}>{t("Total")}</div>
            <div className="serif" style={{ color: "var(--accent)", fontSize: "2.5rem", fontWeight: 600, lineHeight: 1 }}>{money(total)}</div>
          </div>
          <button onClick={submit} disabled={!isStoreOpen || submitting || !name || !email || !wa} className="w-full py-4 rounded-full font-semibold text-sm disabled:opacity-40 transition hover:scale-[1.02]" style={{ background: "var(--accent)", color: "white" }}>
            {t(!isStoreOpen ? "Website Tutup" : submitting ? "Membuat booking..." : "Buat Booking Pesanan")}
          </button>
          <p className="text-[10px] mono uppercase mt-4 text-center" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "入金確認後、WhatsAppでアカウント情報をお送りします" : t("Pengiriman akun via WhatsApp setelah valid")}</p>
        </div>
      </div>
    </div>
  );
}

function CouponBox({ code, setCode, appliedCoupon, onApply, onRemove }) {
  const { t, isJapanese } = useI18n();
  return (
    <div className="mb-5 rounded-2xl border p-4" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
      <div className="text-[10px] mono uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: "var(--accent)" }}>
        <BadgePercent className="w-3.5 h-3.5" /> {t("Kode Kupon")}
      </div>
      {appliedCoupon ? (
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-semibold text-sm">{appliedCoupon.code}</div>
            <div className="text-xs" style={{ color: "var(--ink-dim)" }}>{isJapanese ? appliedCoupon.titleJa || "" : t(appliedCoupon.title)}</div>
          </div>
          <button type="button" onClick={onRemove} className="px-3 py-2 rounded-full border text-xs font-semibold" style={{ borderColor: "var(--line-2)" }}>
            {t("Hapus")}
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase().replace(/\s+/g, ""))}
            placeholder="PALU10"
            className="min-w-0 flex-1 px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:border-zinc-800"
            style={{ borderColor: "var(--line)" }}
          />
          <button type="button" onClick={onApply} disabled={!code.trim()} className="px-4 rounded-xl text-sm font-semibold disabled:opacity-40" style={{ background: "var(--ink)", color: "var(--bg)" }}>
            {t("Pakai")}
          </button>
        </div>
      )}
    </div>
  );
}

export function OrderSuccess({ order, onHome, onAdmin, onConfirmPayment }) {
  const { isEnglish, t, isJapanese, catalogText } = useI18n();
  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="serif text-3xl serif-italic mb-4" style={{ color: "var(--ink-dim)" }}>{isJapanese ? "注文が見つかりません…" : t("order tidak ditemukan...")}</div>
        <button onClick={onHome} className="px-6 py-3 rounded-full font-semibold text-sm" style={{ background: "var(--ink)", color: "var(--bg)" }}>{t("Kembali ke beranda")}</button>
      </div>
    );
  }

  const whatsappUrl = getWhatsAppConfirmationUrl(order);
  const orderCurrency = order.currency || "IDR";
  const payment = getPaymentDetail(order.buyer.method);
  const invoiceText = createInvoiceText(order, payment);
  const invoiceHref = createTextDownloadHref(invoiceText);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="paper-card p-8 lg:p-10 relative overflow-hidden grain receipt-rise">
        <div className="text-xs mono uppercase tracking-widest mb-3 flex items-center gap-3" style={{ color: "var(--accent)" }}>
          <span className="w-8 h-px" style={{ background: "var(--accent)" }}></span>
          {t("Booking berhasil dibuat")}
        </div>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h1 className="serif leading-none mb-4" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 500 }}>
              {isJapanese ? <>お支払いを<span className="serif-italic">お待ちしています。</span></> : isEnglish ? <>Awaiting <span className="serif-italic">payment.</span></> : <>Pesanan <span className="serif-italic">menunggu pembayaran.</span></>}
            </h1>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--ink-dim)" }}>
              {isJapanese ? "選択した方法でお支払い後、WhatsAppから振込明細をお送りください。確認後、アカウント情報をお送りします。" : t("Silakan lakukan pembayaran sesuai metode yang kamu pilih, lalu klik tombol WhatsApp untuk kirim bukti transfer. Admin akan cek pembayaran dan mengirim akun ke WhatsApp pembeli.")}
            </p>

            <div className="grid sm:grid-cols-3 gap-3 mb-8">
              <StepCard number="1" title={t("Bayar")} body={isJapanese ? `${order.buyer.method}でお支払い` : `Transfer via ${order.buyer.method}`} />
              <StepCard number="2" title={t("Konfirmasi")} body={isJapanese ? "WhatsAppでお支払い明細を送信" : t("Kirim bukti ke WhatsApp admin")} />
              <StepCard number="3" title={t("Dikirim")} body={isJapanese ? "入金確認後にアカウントをお届け" : t("Akun dikirim setelah valid")} />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={onConfirmPayment} className="flex-1 py-4 rounded-full font-semibold text-sm text-center transition hover:scale-[1.02]" style={{ background: "var(--accent)", color: "white" }}>
                {t("Konfirmasi Pembayaran via WhatsApp")}
              </a>
              <button onClick={onHome} className="flex-1 py-4 rounded-full border font-semibold text-sm" style={{ borderColor: "var(--line-2)" }}>
                {t("Kembali Belanja")}
              </button>
            </div>
            <a
              href={invoiceHref}
              download={`invoice-${order.id}.txt`}
              className="mt-3 w-full py-4 rounded-full border font-semibold text-sm flex items-center justify-center gap-2"
              style={{ borderColor: "var(--line-2)" }}
            >
              <Download className="w-4 h-4" /> {t("Download Invoice")}
            </a>
            <WhatsAppProofNotice whatsappUrl={whatsappUrl} onConfirmPayment={onConfirmPayment} />
            {onAdmin && (
              <button onClick={onAdmin} className="mt-4 text-xs mono uppercase tracking-widest underline-link" style={{ color: "var(--ink-dim)" }}>
                {isJapanese ? "管理者ですか？この注文を確認" : t("Admin? cek pesanan ini")}
              </button>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="ink-card rounded-[2rem] p-7">
              <div className="text-[10px] mono uppercase tracking-widest opacity-60 mb-2">{t("Order ID")}</div>
              <div className="serif text-3xl mb-6" style={{ fontWeight: 600 }}>{order.id}</div>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between gap-4"><span className="opacity-60">{t("Nama")}</span><span className="text-right">{order.buyer.name}</span></div>
                <div className="flex justify-between gap-4"><span className="opacity-60">WhatsApp</span><span className="text-right">{order.buyer.wa}</span></div>
                <div className="flex justify-between gap-4"><span className="opacity-60">{t("Metode")}</span><span className="text-right">{order.buyer.method}</span></div>
                <div className="flex justify-between gap-4"><span className="opacity-60">{t("Status")}</span><span className="text-right">{t(order.status)}</span></div>
              </div>
              <div className="border-t pt-5 mb-5" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 text-sm mb-2">
                    <span>{item.qty}x {item.name}{item.plan ? ` - ${catalogText(item.plan)} (${catalogText(item.duration)})` : ""}</span>
                    <span className="mono opacity-70">{fmtCurrency(item.price * item.qty, orderCurrency)}</span>
                  </div>
                ))}
                {order.coupon && Number(order.discount || 0) > 0 && (
                  <div className="flex justify-between gap-4 text-sm mt-4 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                    <span>{isJapanese ? "クーポン" : t("Kupon")} {order.coupon.code}</span>
                    <span className="mono" style={{ color: "var(--gold)" }}>-{fmtCurrency(order.discount, orderCurrency)}</span>
                  </div>
                )}
              </div>
              <div className="border-t pt-5 mb-5" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                <div className="text-[10px] mono uppercase tracking-widest opacity-60 mb-3">{t("Detail Pembayaran")}</div>
                <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <div className="text-xs opacity-70 mb-3">{t(payment.instruction)}</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">{t("Metode")}</span>
                      <span className="text-right font-semibold">{payment.label}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">{t("Atas Nama")}</span>
                      <span className="text-right font-semibold">{payment.accountName}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">{t("Tujuan")}</span>
                      <span className="text-right mono">{payment.accountNumber}</span>
                    </div>
                  </div>
                  {payment.image && (
                    <div className="mt-4">
                      <div className="rounded-2xl overflow-hidden bg-white p-2">
                        <img src={payment.image} alt={isJapanese ? "PaluGada PremiumのQRIS決済用QRコード" : t("Kode QR pembayaran QRIS Palugada Premium")} title="QRIS Palugada Premium" width="720" height="1015" loading="lazy" decoding="async" className="w-full rounded-xl" />
                      </div>
                      <a
                        href={payment.image}
                        download="qris-palugada.jpeg"
                        className="mt-3 w-full py-3 rounded-full font-semibold text-xs flex items-center justify-center gap-2"
                        style={{ background: "rgba(255,255,255,0.1)", color: "var(--bg)" }}
                      >
                        <Download className="w-4 h-4" /> {isJapanese ? "QRISコードを保存" : "Download QRIS"}
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <div className="border-t pt-5" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                <div className="text-[10px] mono uppercase tracking-widest opacity-60 mb-1">{t("Total Bayar")}</div>
                <div className="serif" style={{ color: "var(--gold)", fontSize: "2.5rem", fontWeight: 600, lineHeight: 1 }}>{fmtCurrency(order.total, orderCurrency)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WhatsAppProofNotice({ whatsappUrl, onConfirmPayment }) {
  const { t, isJapanese } = useI18n();
  return (
    <div className="mt-3 rounded-2xl border p-4" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
      <div className="text-[10px] mono uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>{t("Bukti Pembayaran")}</div>
      <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--ink-dim)" }}>
        {isJapanese ? "振込明細のスクリーンショットをWhatsAppでお送りください。送信後、注文状況は確認待ちになります。" : t("Kirim screenshot bukti transfer lewat WhatsApp admin. Setelah tombol diklik, status pesanan akan berubah menjadi Menunggu Verifikasi.")}
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onConfirmPayment}
        className="inline-flex px-4 py-2 rounded-full text-xs font-semibold"
        style={{ background: "var(--accent)", color: "white" }}
      >
        {t("Kirim Bukti via WhatsApp")}
      </a>
    </div>
  );
}

function StepCard({ number, title, body }) {
  return (
    <div className="rounded-2xl border p-4" style={{ borderColor: "var(--line)", background: "var(--bg-3)" }}>
      <div className="w-8 h-8 rounded-full flex items-center justify-center serif text-sm mb-3" style={{ background: "var(--ink)", color: "var(--bg)" }}>{number}</div>
      <div className="serif text-xl leading-none mb-2" style={{ fontWeight: 500 }}>{title}</div>
      <div className="text-xs leading-relaxed" style={{ color: "var(--ink-dim)" }}>{body}</div>
    </div>
  );
}

function createTextDownloadHref(text) {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`;
}

function createInvoiceText(order, payment) {
  const locale = order.locale || "id";
  const japan = locale === "jp";
  const t = (text) => translate(locale, text);
  const items = order.items
    .map((item) => {
      const variant = item.plan ? ` - ${localizeCatalogText(locale, item.plan)} (${localizeCatalogText(locale, item.duration)})` : "";
      return `${item.qty}x ${item.name}${variant} = ${fmtCurrency(item.price * item.qty, order.currency || "IDR")}`;
    })
    .join("\n");

  return [
    "PALUGADA STORE",
    japan ? "請求書 / ご注文内容" : t("INVOICE / BOOKING PESANAN"),
    "",
    `Order ID      : ${order.id}`,
    `${japan ? "注文日時" : t("Tanggal")}       : ${new Date(order.createdAt).toLocaleString(japan ? "ja-JP" : locale === "en" ? "en" : "id-ID")}`,
    `${japan ? "注文状況" : "Status"}        : ${translate(locale, order.status)}`,
    "",
    japan ? "購入者情報" : t("DATA PEMBELI"),
    `${japan ? "お名前" : t("Nama")}          : ${order.buyer.name}`,
    `Email         : ${order.buyer.email}`,
    `WhatsApp      : ${order.buyer.wa}`,
    "",
    japan ? "商品" : t("PRODUK"),
    items,
    "",
    japan ? "お支払い情報" : t("PEMBAYARAN"),
    `${japan ? "決済方法" : t("Metode")}        : ${payment.label}`,
    `${japan ? "口座名義" : t("Atas Nama")}     : ${payment.accountName}`,
    `${japan ? "送金先" : t("Tujuan")}        : ${payment.accountNumber}`,
    order.coupon ? `${japan ? "クーポン" : t("Kupon")}         : ${order.coupon.code} (-${fmtCurrency(order.discount, order.currency || "IDR")})` : null,
    `${japan ? "お支払い合計" : t("Total Bayar")}   : ${fmtCurrency(order.total, order.currency || "IDR")}`,
    "",
    japan ? "ご案内：" : t("Catatan:"),
    japan ? "入金確認後、WhatsAppでアカウント情報をお送りします。" : t("Akun dikirim admin via WhatsApp setelah pembayaran diverifikasi."),
    japan ? "この請求書を注文の控えとして保存してください。" : t("Simpan invoice ini sebagai bukti booking pesanan."),
  ].filter(Boolean).join("\n");
}
