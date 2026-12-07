"use client";

import React, { useState, useEffect, useRef } from "react";
import { Utensils, Coffee, Cookie, Plus } from "lucide-react";

/* ── Types ── */
interface MenuItem {
  name: string;
  desc?: string;
  price: number;
  badge?: string;
  temp?: string;
  group?: string;
}

/* ── useInView helper ── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/* ── Tab definition ── */
type Tab = "food" | "drink" | "snack";
const TABS: { id: Tab; label: string; Icon: React.ElementType }[] = [
  { id: "food", label: "Makanan", Icon: Utensils },
  { id: "drink", label: "Minuman", Icon: Coffee },
  { id: "snack", label: "Camilan", Icon: Cookie },
];

/* ── Menu Grid Helper ── */
function MenuLedgerGrid({
  items,
  tabKey,
  inView,
  startIndex = 0,
}: {
  items: MenuItem[];
  tabKey: string;
  inView: boolean;
  startIndex?: number;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        const isSecondLast = i === items.length - 2;
        const isEvenTotal = items.length % 2 === 0;
        const hideBottomBorderOnDesktop = isLast || (isEvenTotal && isSecondLast);
        const displayNumber = String(startIndex + i + 1).padStart(2, "0");

        return (
          <div
            key={`${tabKey}-${item.name}`}
            className={`group relative px-5 py-5 md:px-7 md:py-6 bg-[#FDFAF7] hover:bg-white transition-all duration-300 border-stone-200 border-b ${
              hideBottomBorderOnDesktop ? "md:border-b-0" : ""
            } ${isLast ? "border-b-0" : ""} md:odd:border-r ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{
              transitionDelay: inView ? `${Math.min(i * 25, 300)}ms` : "0ms",
            }}
          >
            {/* Hover accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

            {/* Top Row: Index + Name + Price */}
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-[11px] text-stone-300 group-hover:text-orange-400 transition-colors tabular-nums flex-shrink-0">
                  {displayNumber}
                </span>
                <h3 className="font-serif font-bold text-stone-900 text-base md:text-lg leading-snug group-hover:text-orange-600 transition-colors duration-200">
                  {item.name}
                </h3>
              </div>

              <div className="flex-shrink-0 text-right">
                <span className="font-serif font-bold text-stone-900 text-base md:text-lg tabular-nums whitespace-nowrap">
                  Rp {item.price.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            {/* Description */}
            {item.desc && (
              <p className="text-stone-500 text-xs md:text-sm leading-relaxed pl-7 mt-1.5">
                {item.desc}
              </p>
            )}

            {/* Tags (Badge / Temp) */}
            {(item.badge || item.temp) && (
              <div className="flex flex-wrap items-center gap-2 mt-2.5 pl-7">
                {item.badge && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-orange-50 border border-orange-200/80 text-orange-700 text-[10px] font-medium tracking-wider uppercase">
                    <span className="w-1 h-1 rounded-full bg-orange-500" />
                    {item.badge}
                  </span>
                )}
                {item.temp && (
                  <span className="inline-flex items-center px-2.5 py-0.5 bg-stone-100 border border-stone-200 text-stone-600 text-[10px] font-medium tracking-wider uppercase">
                    {item.temp}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Component ── */
export const Menu = () => {
  const [activeTab, setActiveTab] = useState<Tab>("food");
  const [headerRef, headerInView] = useInView(0.2);
  const [tabsRef, tabsInView] = useInView(0.2);
  const [gridRef, gridInView] = useInView(0.1);

  /* ── DATA ── */
  const foodMenu: MenuItem[] = [
    {
      name: "Nasi Ayam Chili Padi",
      desc: "Nasi ayam dengan chili padi bercita rasa gurih, asin, dan pedas menyengat.",
      price: 20000,
      badge: "NEW",
    },
    {
      name: "Nasi Ayam Spicy Salted Egg",
      desc: "Nasi ayam dengan saus telur asin asli dengan potongan cabe rawit segar dan aroma daun kari yang harum.",
      price: 28000,
      badge: "NEW",
    },
    {
      name: "Nasi Ayam Sambal Bawang",
      desc: "Ayam crispy renyah dengan sambal dari cabe pilihan dan bawang putih.",
      price: 19000,
    },
    {
      name: "Nasi Telur Gemilang",
      desc: "Nasi telur dengan 3 pilihan serving: mata sapi, dadar, dan scramble.",
      price: 10000,
    },
    {
      name: "Nasi Ayam Sambal Matah",
      desc: "Ayam crispy renyah dengan sambal bercita rasa gurih, asin, dan pedas.",
      price: 20000,
    },
    {
      name: "Nasi Ayam Mentega",
      desc: "Ayam crispy renyah dengan saus bercita rasa gurih mentega dan manis.",
      price: 20000,
    },
    {
      name: "Nasi Ayam Kungpao",
      desc: "Ayam crispy renyah dengan saus pedas, asin, gurih, manis, sedikit asam.",
      price: 20000,
    },
    {
      name: "Nasi Ayam Blackpepper",
      desc: "Ayam crispy renyah dengan saus bercita rasa lada yang pedas, manis, dan gurih.",
      price: 20000,
    },
    {
      name: "Nasi Ayam Salted Egg",
      desc: "Ayam crispy renyah dengan saus telur asin asli dengan rasa gurih dan asin.",
      price: 24000,
    },
    {
      name: "Nasi Ayam Teriyaki",
      desc: "Ayam crispy renyah dengan saus dari kecap dan bawang bercita rasa gurih, asin, manis.",
      price: 19000,
    },
  ];

  const drinkMenu: MenuItem[] = [
    // Air & Susu
    { name: "Air Mineral", price: 5000, group: "Air & Susu" },
    { name: "Jeruk", price: 8000, temp: "Ice / Hot", group: "Air & Susu" },
    { name: "Milo", price: 18000, temp: "Ice / Hot", group: "Air & Susu" },
    // Soda
    { name: "Coca Cola", price: 10000, group: "Soda" },
    { name: "Ice Soda Gembira", price: 18000, temp: "Ice", group: "Soda" },
    { name: "Lemon Soda", price: 18000, group: "Soda" },
    { name: "Orange Soda", price: 18000, group: "Soda" },
    { name: "Strawberry Soda", price: 18000, group: "Soda" },
    // Teh
    { name: "Teh", price: 5000, temp: "Ice / Hot", group: "Teh" },
    { name: "Ice Ocha (Tawar)", price: 8000, temp: "Ice", group: "Teh" },
    { name: "Ice Lychee Tea", price: 13000, temp: "Ice", group: "Teh" },
    { name: "Ice Peach Tea", price: 13000, temp: "Ice", group: "Teh" },
    { name: "Ice Lemon Tea", price: 13000, temp: "Ice", group: "Teh" },
    { name: "Teh Tarik", price: 18000, temp: "Ice / Hot", group: "Teh" },
    { name: "Thai Tea", price: 18000, temp: "Ice / Hot", group: "Teh" },
    { name: "Green Tea", price: 18000, temp: "Ice / Hot", group: "Teh" },
    // Kopi
    { name: "Hot Kopi Tubruk / Tubruk Susu", price: 10000, temp: "Hot", group: "Kopi" },
    { name: "Ice Americano", price: 13000, temp: "Ice", group: "Kopi" },
    { name: "Ice Kopi Susu", price: 15000, temp: "Ice", group: "Kopi" },
    { name: "Ice Kopi Susu Gula Aren", price: 18000, temp: "Ice", group: "Kopi" },
    { name: "Ice Kopi Susu Caramel", price: 18000, temp: "Ice", group: "Kopi" },
    { name: "Ice Kopi Susu Hazelnut", price: 18000, temp: "Ice", group: "Kopi" },
    // Coklat
    { name: "Coklat", price: 15000, temp: "Ice / Hot", group: "Coklat" },
    { name: "Ice Dark Chocolate", price: 15000, temp: "Ice", group: "Coklat" },
    { name: "Ice Choco Midnight", price: 18000, temp: "Ice", group: "Coklat" },
    { name: "Ice Choco Banana", price: 18000, temp: "Ice", group: "Coklat" },
    { name: "Ice Choco Hazelnut", price: 18000, temp: "Ice", group: "Coklat" },
  ];

  const snackMenu: MenuItem[] = [
    { name: "Ice Cream", desc: "Pilihan rasa: Vanilla / Coklat / Stroberi.", price: 5000 },
    { name: "Donat Kentang", price: 5000 },
    { name: "Donat Buy 3", desc: "Gratis 1 Ice Cream.", price: 18000, badge: "Promo" },
    { name: "Cireng (isi 6)", price: 15000 },
    { name: "Siomay Ayam (isi 7)", desc: "Pilihan penyajian: Goreng / Kukus.", price: 15000 },
    { name: "Kentang", price: 15000 },
    { name: "Baso Goreng (isi 7)", price: 15000 },
    { name: "Naget Ayam (isi 6)", price: 15000 },
    { name: "Rolade Ayam (isi 6)", price: 15000 },
    { name: "Tahu Cabe Garam", price: 15000 },
    { name: "Kulit Krispi", price: 15000 },
    { name: "Mini Pao (isi 6)", price: 15000 },
    { name: "Dimsum (isi 3)", price: 15000 },
    { name: "Mix Platter", desc: "French fries, sausage, nugget, dan meatball.", price: 30000 },
    { name: "Chicken Platter", desc: "Pilihan rasa: Blackpepper, Spicy, dan Cheese.", price: 35000 },
  ];

  const menuMap: Record<Tab, MenuItem[]> = {
    food: foodMenu,
    drink: drinkMenu,
    snack: snackMenu,
  };

  const currentMenu = menuMap[activeTab];
  const activeTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const drinkGroups = ["Air & Susu", "Soda", "Teh", "Kopi", "Coklat"];

  return (
    <section
      id="menu"
      className="py-20 md:py-28 bg-[#FDFAF7] relative overflow-hidden font-sans"
    >
      {/* Vertical rules */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-24 w-px h-full bg-stone-200 hidden md:block" />
        <div className="absolute top-0 right-24 w-px h-full bg-stone-200 hidden md:block" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 transition-all duration-700 ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-8 h-px bg-orange-500" />
              <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-stone-400">
                Menu Special Kami
              </span>
            </div>
            <h2 className="font-serif font-black text-stone-900 leading-none tracking-tight text-4xl md:text-5xl lg:text-6xl mb-4">
              Jelajahi <em className="not-italic text-orange-500">Kelezatan</em>
            </h2>
            <p className="text-stone-500 font-light text-base max-w-md leading-relaxed">
              Nikmati pilihan menu terbaik kami dengan cita rasa istimewa yang dibuat sepenuh hati.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs text-stone-400 tracking-wider uppercase pb-1">
            <span>{currentMenu.length} Pilihan</span>
            <span className="w-1 h-1 rounded-full bg-stone-300" />
            <span>Harga dalam IDR</span>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div
          ref={tabsRef}
          className={`mb-8 md:mb-10 transition-all duration-700 delay-100 ${
            tabsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Desktop: horizontal rule tabs */}
          <div className="hidden sm:flex border-b border-stone-200 gap-0">
            {TABS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide border-b-2 transition-all duration-200 -mb-px ${
                    isActive
                      ? "border-orange-500 text-orange-600"
                      : "border-transparent text-stone-400 hover:text-stone-700"
                  }`}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                  <span
                    className={`ml-1 text-[11px] tabular-nums ${
                      isActive ? "text-orange-500/80" : "text-stone-300"
                    }`}
                  >
                    {menuMap[id].length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile: pill row */}
          <div className="flex sm:hidden gap-2 overflow-x-auto pb-1 no-scrollbar">
            {TABS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 text-xs font-medium border transition-all duration-200 ${
                    isActive
                      ? "bg-orange-600 border-orange-600 text-white"
                      : "bg-white border-stone-200 text-stone-500"
                  }`}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                  <span className={`text-[10px] tabular-nums ${isActive ? "text-white/80" : "text-stone-400"}`}>
                    ({menuMap[id].length})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Typographic Menu Ledger (Photo-Free) ── */}
        <div ref={gridRef} className="border border-stone-200 bg-white/60">
          {/* Category sub-bar */}
          <div className="flex items-center justify-between px-5 md:px-7 py-3.5 border-b border-stone-200 bg-stone-50/70">
            <div className="flex items-center gap-2 text-stone-700">
              {React.createElement(activeTabMeta.Icon, { size: 15, className: "text-orange-500" })}
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                {activeTabMeta.label}
              </span>
            </div>
            <span className="text-[11px] text-stone-400 tracking-wider uppercase">
              {currentMenu.length} Menu Tersedia
            </span>
          </div>

          {/* Menu Content */}
          {activeTab === "drink" ? (
            <div>
              {drinkGroups.map((groupName, groupIdx) => {
                const groupItems = drinkMenu.filter((d) => d.group === groupName);
                const startIndex = drinkMenu.findIndex((d) => d.group === groupName);

                return (
                  <div key={groupName} className={groupIdx > 0 ? "border-t border-stone-200" : ""}>
                    <div className="flex items-center justify-between px-5 md:px-7 py-2.5 bg-stone-100/70 border-b border-stone-200">
                      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-stone-600">
                        {groupName}
                      </span>
                      <span className="text-[10px] text-stone-400 tabular-nums">
                        {groupItems.length} item
                      </span>
                    </div>
                    <MenuLedgerGrid
                      items={groupItems}
                      tabKey={`drink-${groupName}`}
                      inView={gridInView}
                      startIndex={startIndex}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <MenuLedgerGrid
              items={currentMenu}
              tabKey={activeTab}
              inView={gridInView}
            />
          )}
        </div>

        {/* ── Add-ons & Mie (Food Tab) ── */}
        {activeTab === "food" && (
          <div className="mt-6 border border-stone-200 bg-[#FDFAF7]">
            <div className="flex items-center justify-between px-5 md:px-7 py-3.5 border-b border-stone-200 bg-stone-50/70">
              <div className="flex items-center gap-2 text-stone-700">
                <Plus size={15} className="text-orange-500" />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                  Add-ons &amp; Mie
                </span>
              </div>
              <span className="text-[11px] text-stone-400 tracking-wider uppercase">
                Tambahan Menu
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200">
              {/* Tanpa Nasi */}
              <div className="px-5 py-5 md:px-7">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">
                    Semua Menu Tanpa Nasi
                  </h4>
                  <span className="font-serif font-bold text-orange-600 text-base tabular-nums whitespace-nowrap">
                    +Rp 5.000
                  </span>
                </div>
                <p className="text-stone-500 text-xs mt-1.5">
                  Porsi ayam lebih banyak.
                </p>
              </div>

              {/* Mie */}
              <div className="px-5 py-5 md:px-7 space-y-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">
                    Mie Goreng
                  </h4>
                  <span className="font-serif font-bold text-stone-900 text-base tabular-nums whitespace-nowrap">
                    Rp 8.000
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-serif font-bold text-stone-900 text-base">
                    Mie Kuah
                  </h4>
                  <span className="font-serif font-bold text-stone-900 text-base tabular-nums whitespace-nowrap">
                    Rp 8.000
                  </span>
                </div>
              </div>

              {/* Topping */}
              <div className="px-5 py-5 md:px-7">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h4 className="font-serif font-bold text-stone-900 text-base">
                    Topping
                  </h4>
                  <span className="font-serif font-bold text-stone-900 text-sm tabular-nums whitespace-nowrap">
                    All Rp 5.000
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Telur", "Sambal", "Sosis", "Baso"].map((topping) => (
                    <span
                      key={topping}
                      className="px-2.5 py-0.5 bg-stone-100 border border-stone-200 text-stone-700 text-xs"
                    >
                      {topping}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};
