import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Leaf, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { MenuGridSkeleton } from "../components/LoadingSkeleton";
import { useMenu } from "../hooks/useMenu";
import {
  CATEGORY_LABELS,
  DIETARY_COLORS,
  type DietaryTag,
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuItem,
} from "../types";

// ─── helpers ──────────────────────────────────────────────────────────────────

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

const DIETARY_FILTERS: { label: string; value: DietaryTag | null }[] = [
  { label: "All", value: null },
  { label: "Vegetarian", value: "Vegetarian" },
  { label: "Vegan", value: "Vegan" },
  { label: "Gluten-Free", value: "GlutenFree" },
  { label: "Jain", value: "Jain" },
  { label: "Spicy", value: "SpicyHot" },
];

const DIETARY_LABELS: Record<DietaryTag, string> = {
  Vegetarian: "Veg",
  Vegan: "Vegan",
  GlutenFree: "GF",
  ContainsNuts: "Nuts",
  Jain: "Jain",
  SpicyHot: "🌶 Spicy",
};

// ─── MenuItemCard ──────────────────────────────────────────────────────────────

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const dishImages: Record<number, string> = {
    // Appetizers
    1: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    2: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    3: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    4: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    // Tandoori Specials
    5: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    6: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    // Main Course
    7: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    8: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    9: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    10: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    11: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    // Breads & Rice
    12: "/assets/generated/chef-plating.dim_800x600.jpg",
    13: "/assets/generated/chef-plating.dim_800x600.jpg",
    14: "/assets/generated/chef-plating.dim_800x600.jpg",
    15: "/assets/generated/chef-plating.dim_800x600.jpg",
    16: "/assets/generated/chef-plating.dim_800x600.jpg",
    // Desserts
    17: "/assets/generated/dish-desserts.dim_800x600.jpg",
    18: "/assets/generated/dish-desserts.dim_800x600.jpg",
    19: "/assets/generated/dish-desserts.dim_800x600.jpg",
    20: "/assets/generated/dish-desserts.dim_800x600.jpg",
    // Beverages
    21: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    22: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    23: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    24: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
  };

  const img =
    dishImages[item.id] ?? "/assets/generated/dish-dal-makhani.dim_800x600.jpg";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.38,
        delay: (index % 6) * 0.06,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`menu.item.${index + 1}`}
      className="card-elevated overflow-hidden group flex flex-col hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-muted flex-shrink-0">
        <img
          src={img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
        {item.dietaryTags.includes("Vegetarian") && (
          <span className="absolute top-2.5 right-2.5 h-5 w-5 rounded-sm bg-primary border-2 border-accent-foreground flex items-center justify-center shadow-sm">
            <span className="text-accent-foreground text-[8px] font-bold leading-none">
              V
            </span>
          </span>
        )}
        {item.dietaryTags.includes("Vegan") &&
          !item.dietaryTags.includes("Vegetarian") && (
            <span className="absolute top-2.5 right-2.5 h-5 w-5 rounded-sm bg-accent border-2 border-accent-foreground flex items-center justify-center shadow-sm">
              <span className="text-accent-foreground text-[8px] font-bold leading-none">
                V
              </span>
            </span>
          )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-2.5">
        {/* Name + price */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-luxury text-base leading-snug group-hover:text-accent transition-colors duration-200 min-w-0">
            {item.name}
          </h3>
          <span className="font-display text-xl text-accent tracking-wide whitespace-nowrap flex-shrink-0 leading-tight">
            {formatINR(item.priceRupees)}
          </span>
        </div>

        {/* Gold accent line */}
        <div className="w-8 h-px bg-accent opacity-50 group-hover:w-14 transition-all duration-300" />

        {/* Description */}
        <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-3 flex-1">
          {item.description}
        </p>

        {/* Dietary badges */}
        {item.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {item.dietaryTags.map((tag: DietaryTag) => (
              <span
                key={tag}
                className={`text-[10px] font-body font-medium tracking-wide px-2 py-0.5 rounded-full border ${DIETARY_COLORS[tag]}`}
              >
                {DIETARY_LABELS[tag]}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Category section ─────────────────────────────────────────────────────────

function CategorySection({
  category,
  items,
  startIndex,
}: {
  category: MenuCategory;
  items: MenuItem[];
  startIndex: number;
}) {
  return (
    <motion.div
      key={category}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-14"
    >
      {/* Section divider */}
      <div className="flex items-center gap-4 mb-7">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-display text-2xl md:text-3xl text-foreground leading-none">
            {CATEGORY_LABELS[category]}
          </h2>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="block h-[2px] w-12 bg-accent" />
            <span className="block w-1 h-1 rounded-full bg-accent/70" />
          </div>
        </div>
        <span className="block h-px flex-1 bg-border" />
        <Badge
          variant="outline"
          className="border-accent/40 text-accent text-xs font-body font-normal"
        >
          {items.length}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <MenuItemCard key={item.id} item={item} index={startIndex + idx} />
        ))}
      </div>
    </motion.div>
  );
}

// ─── MenuPage ──────────────────────────────────────────────────────────────────

export function MenuPage() {
  const { data: allItems, isLoading, isError } = useMenu();

  const [activeCategory, setActiveCategory] = useState<MenuCategory | null>(
    null,
  );
  const [activeDietary, setActiveDietary] = useState<DietaryTag | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const hasActiveFilters =
    activeCategory !== null ||
    activeDietary !== null ||
    searchQuery.trim() !== "";

  const filtered = useMemo(() => {
    if (!allItems) return [];
    return allItems.filter((item) => {
      if (!item.available) return false;
      if (activeCategory && item.category !== activeCategory) return false;
      if (activeDietary && !item.dietaryTags.includes(activeDietary))
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allItems, activeCategory, activeDietary, searchQuery]);

  function clearFilters() {
    setActiveCategory(null);
    setActiveDietary(null);
    setSearchQuery("");
  }

  return (
    <div data-ocid="menu.page" className="min-h-screen bg-background">
      {/* ── Page header ───────────────────────────────────── */}
      <div className="bg-card border-b border-border py-16 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="text-xs font-body tracking-[0.3em] text-accent uppercase">
            Suvarna &mdash; Ahmedabad
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-foreground">
            Our Menu
          </h1>
          {/* Gold accent line with ornament */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <span className="block h-px w-14 bg-accent" />
            <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="block h-px w-14 bg-accent" />
          </div>
          <p className="text-muted-foreground font-body max-w-xl mx-auto leading-relaxed pt-1">
            Contemporary Indian fine dining crafted from ancestral recipes and
            seasonal ingredients, prepared with artisanal precision.
          </p>
          {/* 100% Vegetarian badge */}
          <div className="flex items-center justify-center pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-primary/60 bg-primary/10 text-primary font-body font-semibold text-sm tracking-wide shadow-sm">
              <Leaf size={14} className="flex-shrink-0" />
              100% Pure Vegetarian
            </span>
          </div>
        </motion.div>
      </div>

      {/* ── Sticky controls ───────────────────────────────── */}
      <div className="sticky top-16 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 space-y-2.5">
          {/* Category tabs */}
          <div
            className="flex gap-2 overflow-x-auto scrollbar-hide"
            role="tablist"
            aria-label="Menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === null}
              onClick={() => setActiveCategory(null)}
              data-ocid="menu.filter.tab.all"
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium border transition-smooth ${
                activeCategory === null
                  ? "bg-accent text-accent-foreground border-accent shadow-sm"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
              }`}
            >
              All
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() =>
                  setActiveCategory(activeCategory === cat ? null : cat)
                }
                data-ocid={`menu.category.tab.${cat.toLowerCase()}`}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium border transition-smooth ${
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground border-accent shadow-sm"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Dietary chips + search row */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Dietary filter chips */}
            <div className="flex gap-1.5 flex-wrap flex-1 min-w-0">
              {DIETARY_FILTERS.map((f) => (
                <button
                  type="button"
                  key={f.label}
                  onClick={() => setActiveDietary(f.value)}
                  data-ocid={`menu.dietary.${f.label.toLowerCase().replace(/[\s-]+/g, "_")}`}
                  className={`px-3 py-1 rounded-full text-xs font-body font-medium border transition-smooth ${
                    activeDietary === f.value
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full sm:w-52">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                type="text"
                placeholder="Search dishes…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-ocid="menu.search_input"
                className="pl-8 pr-8 h-8 text-sm bg-background border-border focus-visible:ring-accent/30 focus-visible:border-accent/60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Clear search"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Menu content ──────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        {/* Loading */}
        {isLoading && <MenuGridSkeleton count={9} />}

        {/* Error */}
        {isError && (
          <div
            data-ocid="menu.error_state"
            className="text-center py-24 space-y-3"
          >
            <p className="font-display text-2xl text-foreground">
              Unable to load menu
            </p>
            <p className="text-muted-foreground font-body text-sm">
              Please refresh the page to try again.
            </p>
          </div>
        )}

        {/* Content */}
        {!isLoading && !isError && (
          <>
            {/* Results meta */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-xs text-muted-foreground font-body tracking-wide">
                {filtered.length === 0
                  ? "No dishes found"
                  : `${filtered.length} dish${filtered.length !== 1 ? "es" : ""}`}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  data-ocid="menu.clear_filters_button"
                  className="flex items-center gap-1 text-xs text-accent font-body hover:underline underline-offset-2 transition-colors"
                >
                  <X size={11} />
                  Clear filters
                </button>
              )}
            </div>

            {/* Empty state */}
            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  data-ocid="menu.empty_state"
                  className="text-center py-28 space-y-4"
                >
                  <div className="text-5xl">🍽️</div>
                  <p className="font-display text-2xl text-foreground">
                    No dishes found
                  </p>
                  <p className="text-muted-foreground text-sm font-body max-w-xs mx-auto">
                    Try adjusting your filters or search to explore more of our
                    culinary offerings.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="button-luxury mt-2 text-sm"
                    data-ocid="menu.empty_state.clear_button"
                  >
                    View all dishes
                  </button>
                </motion.div>
              ) : activeCategory !== null ? (
                /* Single category — flat grid */
                <motion.div
                  key={`cat-${activeCategory}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex flex-col gap-0.5">
                      <h2 className="font-display text-3xl text-foreground">
                        {CATEGORY_LABELS[activeCategory]}
                      </h2>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="block h-[2px] w-14 bg-accent" />
                        <span className="block w-1 h-1 rounded-full bg-accent/70" />
                      </div>
                    </div>
                    <span className="block h-px flex-1 bg-border" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                      {filtered.map((item, idx) => (
                        <MenuItemCard key={item.id} item={item} index={idx} />
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                /* All categories — grouped */
                <motion.div
                  key="all-cats"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {MENU_CATEGORIES.map((cat) => {
                    const catItems = filtered.filter((i) => i.category === cat);
                    if (catItems.length === 0) return null;
                    const startIndex = filtered.indexOf(catItems[0]);
                    return (
                      <CategorySection
                        key={cat}
                        category={cat}
                        items={catItems}
                        startIndex={startIndex}
                      />
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>

      {/* ── Dietary legend + footer band ──────────────────── */}
      <div className="bg-muted/30 border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="text-xs font-body tracking-[0.2em] text-muted-foreground uppercase">
            Dietary Information
          </p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(DIETARY_COLORS) as DietaryTag[]).map((tag) => (
              <span
                key={tag}
                className={`text-xs font-body px-3 py-1 rounded-full border ${DIETARY_COLORS[tag]}`}
              >
                {DIETARY_LABELS[tag]}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 pt-2">
            <span className="block h-px w-8 bg-accent/40" />
            <p className="text-xs text-muted-foreground font-body">
              Please inform our team of any allergies. Prices are inclusive of
              GST. All items subject to seasonal availability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
