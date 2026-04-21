import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ChefHat,
  MapPin,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { MenuGridSkeleton } from "../components/LoadingSkeleton";
import { useMenu } from "../hooks/useMenu";
import type { MenuItem } from "../types";

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/hero-restaurant.dim_1920x1080.jpg",
    alt: "Suvarna dining room",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/assets/generated/gallery-ambiance.dim_800x600.jpg",
    alt: "Candlelit table setting",
    span: "",
  },
  {
    src: "/assets/generated/gallery-dining.dim_800x600.jpg",
    alt: "Fine dining experience",
    span: "",
  },
  {
    src: "/assets/generated/dish-raan-suvarna.dim_800x600.jpg",
    alt: "Raan-e-Suvarna",
    span: "",
  },
  {
    src: "/assets/generated/dish-galouti-kebab.dim_800x600.jpg",
    alt: "Truffle Galouti Kebab",
    span: "",
  },
];

const HERO_HIGHLIGHTS = [
  { icon: CalendarCheck, label: "Est.", value: "2012" },
  { icon: MapPin, label: "Location", value: "Ahmedabad" },
  { icon: Star, label: "Rating", value: "5-Star Rated" },
];

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const images: Record<number, string> = {
    1: "/assets/generated/dish-paneer-tikka.dim_800x600.jpg",
    2: "/assets/generated/dish-galouti-kebab.dim_800x600.jpg",
    5: "/assets/generated/dish-raan-suvarna.dim_800x600.jpg",
    8: "/assets/generated/dish-dal-makhani.dim_800x600.jpg",
    14: "/assets/generated/dish-desserts.dim_800x600.jpg",
  };
  const img =
    images[item.id] ?? "/assets/generated/dish-dal-makhani.dim_800x600.jpg";

  return (
    <motion.div
      className="card-elevated overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-ocid={`menu.featured_item.${index + 1}`}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        {item.dietaryTags.includes("Vegetarian") && (
          <span className="absolute top-3 right-3 h-5 w-5 rounded-full bg-primary border-2 border-accent-foreground flex items-center justify-center">
            <span className="text-accent-foreground text-[8px] font-bold">
              V
            </span>
          </span>
        )}
        <p className="absolute bottom-3 left-4 font-display text-lg text-white leading-snug">
          {item.name}
        </p>
      </div>
      <div className="p-5 space-y-2">
        <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-body font-semibold text-accent text-lg">
            ₹{item.priceRupees.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-muted-foreground font-body">
            {item.category === "TandooriSpecials" ? "Tandoori" : item.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturedMenu() {
  const { data: menu, isLoading } = useMenu();
  const featured =
    menu?.filter((i) => [1, 2, 5, 8, 14, 17].includes(i.id)) ?? [];

  if (isLoading) return <MenuGridSkeleton count={6} />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {featured.map((item, i) => (
        <MenuItemCard key={item.id} item={item} index={i} />
      ))}
    </div>
  );
}

export function HomePage() {
  const scrollToReservations = () => {
    document
      .getElementById("reservations")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-w-0" data-ocid="home.page">
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col justify-end overflow-hidden"
        data-ocid="home.hero_section"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-restaurant.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Multi-stop overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/10 via-foreground/35 to-foreground/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/30 via-transparent to-transparent" />

        {/* Main hero copy */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-0">
          <div className="max-w-3xl space-y-5">
            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Badge
                variant="outline"
                className="border-accent/60 text-accent bg-background/15 backdrop-blur-sm font-body text-xs tracking-[0.2em] uppercase px-3 py-1"
              >
                <MapPin className="h-3 w-3 mr-1.5" />
                Ahmedabad, India
              </Badge>
            </motion.div>

            {/* Restaurant name */}
            <motion.h1
              className="font-display text-[5.5rem] md:text-[8rem] lg:text-[10rem] text-white leading-[0.9] tracking-wider"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Suvarna
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="font-display text-xl md:text-2xl text-white/85 tracking-wide leading-snug"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
            >
              Where Gujarat Meets Gourmand
            </motion.p>

            {/* Cuisine type */}
            <motion.p
              className="font-body text-sm md:text-base text-white/65 tracking-[0.15em] uppercase"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48 }}
            >
              Contemporary Indian Fine Dining
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button
                type="button"
                onClick={scrollToReservations}
                className="button-luxury text-base px-8 py-4 rounded-lg flex items-center gap-2 shadow-lg"
                data-ocid="home.hero_reserve_button"
              >
                Reserve a Table
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link to="/menu" data-ocid="home.hero_menu_button">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-white/40 text-white/90 font-body text-base hover:bg-white/10 hover:border-white/60 transition-smooth w-full sm:w-auto justify-center"
                >
                  Explore Menu
                </button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Highlights bar */}
        <motion.div
          className="relative z-10 w-full mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <div className="bg-foreground/50 backdrop-blur-md border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-3 divide-x divide-white/15">
                {HERO_HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 py-5 px-4 text-center"
                  >
                    <Icon className="h-4 w-4 text-accent flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-white/50 font-body text-[10px] tracking-[0.2em] uppercase leading-none mb-0.5">
                        {label}
                      </p>
                      <p className="text-white font-display text-base md:text-lg leading-none tracking-wide">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── HERITAGE ── */}
      <section
        className="py-24 md:py-32 bg-background"
        data-ocid="home.heritage_section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-body tracking-[0.3em] text-accent uppercase">
                Our Story
              </p>
              <h2 className="font-display text-5xl text-foreground leading-tight">
                Our Culinary Heritage
              </h2>
              <div className="h-px w-16 bg-accent opacity-60" />
              <p className="text-muted-foreground font-body leading-relaxed">
                Established in 2012 in Ahmedabad's historic quarter, Suvarna is
                a celebration of India's extraordinary culinary legacy. Our
                kitchen is led by Executive Chef Vikram Rao, trained in the
                haute cuisine kitchens of Paris and later perfecting his craft
                in Mumbai's most acclaimed establishments.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Every dish at Suvarna tells a story — of spice routes and royal
                feasts, of seasonal harvests and ancestral technique, elevated
                with the precision of modern gastronomy.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm font-body text-muted-foreground">
                  Rated #1 Fine Dining in Ahmedabad
                </span>
              </div>
              <Link to="/about" data-ocid="home.learn_more_button">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-accent font-body text-sm hover:gap-3 transition-smooth mt-2"
                >
                  Our Heritage <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <img
                src="/assets/generated/chef-plating.dim_800x600.jpg"
                alt="Executive Chef Vikram Rao"
                className="w-full h-80 object-cover rounded-lg shadow-md"
              />
              <img
                src="/assets/generated/dish-dal-makhani.dim_800x600.jpg"
                alt="Signature Dal Bukhara"
                className="w-3/4 h-48 object-cover rounded-lg shadow-sm ml-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURED MENU ── */}
      <section
        className="py-24 bg-muted/30"
        data-ocid="home.featured_menu_section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Cuisine
            </p>
            <h2 className="font-display text-5xl text-foreground">
              Menu Exploration
            </h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
            <p className="text-muted-foreground font-body mt-4 max-w-xl mx-auto">
              Our contemporary and authentic Indian cuisine, featuring heirloom
              recipes elevated with artisanal technique.
            </p>
          </motion.div>
          <FeaturedMenu />
          <div className="text-center mt-12">
            <Link to="/menu" data-ocid="home.view_full_menu_button">
              <button
                type="button"
                className="button-luxury px-10 py-3.5 rounded-lg text-base flex items-center gap-2 mx-auto"
              >
                View Full Menu <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SIGNATURE EXPERIENCES ── */}
      <section
        className="py-24 bg-background"
        data-ocid="home.experience_section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Experiences
            </p>
            <h2 className="font-display text-5xl text-foreground">
              Curated for You
            </h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ChefHat,
                title: "Chef's Table",
                description:
                  "An intimate 8-course tasting experience with Executive Chef Vikram Rao. Available Tuesday–Thursday evenings.",
                price: "₹8,500 per person",
              },
              {
                icon: Award,
                title: "Private Dining",
                description:
                  "Exclusive private rooms for up to 20 guests. Custom menus curated to your occasion and preferences.",
                price: "From ₹25,000",
              },
              {
                icon: Star,
                title: "Culinary Events",
                description:
                  "Monthly heritage dining events celebrating regional Indian cuisines with guest chefs from across the subcontinent.",
                price: "₹3,500 per person",
              },
            ].map((exp, i) => (
              <motion.div
                key={exp.title}
                className="card-elevated text-center space-y-4 p-8"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`home.experience_card.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                  <exp.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-2xl text-foreground">
                  {exp.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {exp.description}
                </p>
                <p className="font-body font-semibold text-accent">
                  {exp.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className="py-24 bg-muted/30" data-ocid="home.gallery_section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Atmosphere
            </p>
            <h2 className="font-display text-5xl text-foreground">Gallery</h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                className={`overflow-hidden rounded-lg ${img.span}`}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`home.gallery_image.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full min-h-[180px] md:min-h-[220px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gallery" data-ocid="home.view_gallery_button">
              <button
                type="button"
                className="inline-flex items-center gap-2 text-accent font-body text-sm hover:gap-3 transition-smooth"
              >
                View Full Gallery <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── RESERVATION CTA ── */}
      <section className="py-24 bg-background" data-ocid="home.cta_section">
        <div className="max-w-3xl mx-auto px-6">
          <div
            id="reservations"
            className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-md"
            data-ocid="home.reservation_section"
          >
            <div className="text-center mb-8">
              <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
                Reserve
              </p>
              <h2 className="font-display text-4xl text-foreground">
                Join Us for Dinner
              </h2>
              <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
              <p className="text-muted-foreground font-body mt-4">
                Book a table online or call us at{" "}
                <a
                  href="tel:+917940005678"
                  className="text-accent hover:underline"
                >
                  +91 79 4000 5678
                </a>
              </p>
            </div>
            <div className="flex justify-center">
              <Link to="/reservations" data-ocid="home.book_table_button">
                <button
                  type="button"
                  className="button-luxury text-base px-8 py-4 rounded-lg flex items-center gap-2"
                >
                  Book a Table
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
