import { Link } from "@tanstack/react-router";
import {
  Award,
  ChefHat,
  Clock,
  ExternalLink,
  Flame,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Star,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const STATS = [
  { icon: Clock, value: "12", label: "Years in Ahmedabad" },
  { icon: UtensilsCrossed, value: "3", label: "Private Dining Rooms" },
  { icon: Star, value: "5★", label: "TripAdvisor Rating" },
  { icon: Users, value: "50K+", label: "Guests Served" },
];

const TEAM = [
  {
    name: "Vikram Rao",
    role: "Executive Chef",
    bio: "With 20 years of culinary mastery honed in the kitchens of Paris and Mumbai, Chef Vikram Rao is the creative force behind Suvarna's celebrated menu. His life's work is reimagining Gujarat's heirloom recipes with refined technique — honoring tradition while pushing every dish towards its most luminous expression.",
    image: "/assets/generated/chef-vikram-rao.dim_800x1000.jpg",
  },
  {
    name: "Priya Nair",
    role: "Head of Pastry",
    bio: "Classically trained pâtissière, reinterpreting India's sweet traditions with French precision and seasonal Gujarat ingredients.",
    image: "/assets/generated/dish-desserts.dim_800x600.jpg",
  },
  {
    name: "Rahul Desai",
    role: "Sommelier & Beverage Director",
    bio: "Certified sommelier and spirits connoisseur, curating Suvarna's cellar to complement the bold, layered flavours of India's finest cuisine.",
    image: "/assets/generated/gallery-ambiance.dim_800x600.jpg",
  },
];

const VALUES = [
  {
    icon: Leaf,
    title: "Seasonal & Local",
    description:
      "We source from Gujarat's finest farms and artisan producers. Every ingredient has a story rooted in our land.",
  },
  {
    icon: ChefHat,
    title: "Heritage Technique",
    description:
      "Ancient culinary traditions — dum cooking, tandoor mastery, slow-fire alchemy — meet modern culinary science.",
  },
  {
    icon: Flame,
    title: "Contemporary Vision",
    description:
      "Classic recipes are the foundation; our chefs push each dish forward with innovation that honours its origin.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    description:
      "From imported black truffles to hand-ground masalas, quality at every step is non-negotiable.",
  },
];

const HOURS = [
  {
    day: "Tuesday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  {
    day: "Wednesday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  {
    day: "Thursday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  {
    day: "Friday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  {
    day: "Saturday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  {
    day: "Sunday",
    lunch: "12:00 – 15:00",
    dinner: "19:00 – 23:00",
    closed: false,
  },
  { day: "Monday", lunch: "—", dinner: "—", closed: true },
];

export function AboutPage() {
  return (
    <div data-ocid="about.page">
      {/* Page Header */}
      <div
        className="relative py-36 px-6 text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-restaurant.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/72" />
        <motion.div
          className="relative z-10 space-y-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <p className="text-xs font-body tracking-[0.35em] text-accent uppercase">
            Our Story
          </p>
          <h1 className="font-display text-6xl md:text-7xl text-primary-foreground">
            About Suvarna
          </h1>
          <div className="h-px w-24 bg-accent mx-auto opacity-80" />
          <p className="text-primary-foreground/70 font-body max-w-xl mx-auto text-lg leading-relaxed">
            India's culinary heritage, honoured with refined technique in the
            heart of Ahmedabad.
          </p>
        </motion.div>
      </div>

      {/* Restaurant Story */}
      <section className="py-28 bg-background" data-ocid="about.story_section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-body tracking-[0.3em] text-accent uppercase">
                Founded 2012
              </p>
              <h2 className="font-display text-5xl text-foreground leading-tight">
                Twelve Years of Distinction
              </h2>
              <div className="h-px w-16 bg-accent opacity-60" />
              <p className="text-muted-foreground font-body leading-relaxed">
                Suvarna was founded in 2012 in Ahmedabad with a singular
                philosophy: to honour India's extraordinary culinary heritage
                with the refined technique it deserves. Our name — Sanskrit for
                gold — reflects the golden standard we hold ourselves to in
                every plate, every service, every moment.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Over twelve years, we have grown into Ahmedabad's most
                celebrated fine dining destination, earning recognition across
                India's culinary landscape. We are steadfast in our belief that
                honoring India's culinary heritage means never standing still —
                always learning, always refining, always going deeper.
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-4">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="text-center space-y-1"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    data-ocid={`about.stat.${i + 1}`}
                  >
                    <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-1">
                      <stat.icon className="h-4 w-4 text-accent" />
                    </div>
                    <p className="font-display text-3xl text-accent leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-muted-foreground font-body uppercase tracking-wide leading-snug">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <img
                src="/assets/generated/gallery-ambiance.dim_800x600.jpg"
                alt="Suvarna restaurant interior"
                className="w-full h-[420px] object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Executive Chef Feature */}
      <section className="py-28 bg-muted/30" data-ocid="about.chef_section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              The Visionary
            </p>
            <h2 className="font-display text-5xl text-foreground">
              Executive Chef
            </h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-center max-w-5xl mx-auto">
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative">
                <img
                  src="/assets/generated/chef-vikram-rao.dim_800x1000.jpg"
                  alt="Executive Chef Vikram Rao"
                  className="w-full max-h-[520px] object-cover object-top rounded-2xl shadow-lg"
                />
                {/* Gold frame accent */}
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent/30 rounded-2xl pointer-events-none" />
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-3 space-y-6"
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="text-xs font-body tracking-[0.35em] text-accent uppercase">
                20 Years of Mastery
              </p>
              <h3 className="font-display text-4xl md:text-5xl text-foreground leading-tight">
                Vikram Rao
              </h3>
              <div className="h-px w-14 bg-accent opacity-60" />

              <p className="text-muted-foreground font-body leading-relaxed">
                Trained in the haute cuisine kitchens of Paris and later
                perfecting his craft in Mumbai's most acclaimed establishments,
                Chef Vikram Rao brings two decades of mastery to Suvarna's
                kitchen. His journey is defined by an unrelenting passion for
                one singular pursuit — reimagining Gujarat's heirloom recipes
                through the lens of refined contemporary technique.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                "Every dish we serve carries the memory of a grandmother's
                kitchen, the discipline of a Parisian brigade, and the soul of
                India," says Chef Rao. His tasting menus are celebrated for
                their depth: ancient spice combinations elevated by modern
                precision, textures that surprise, and flavours that linger long
                after the last bite.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {[
                  "Paris Trained",
                  "Mumbai Fine Dining",
                  "Gujarati Heritage",
                  "20 Years Experience",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-body tracking-wide uppercase border border-accent/40 text-accent rounded-full bg-accent/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-background" data-ocid="about.values_section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Philosophy
            </p>
            <h2 className="font-display text-5xl text-foreground">
              Our Principles
            </h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, i) => (
              <motion.div
                key={val.title}
                className="card-elevated text-center p-7 space-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`about.value_card.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                  <val.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-xl text-foreground">
                  {val.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-muted/30" data-ocid="about.team_section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Craftspeople
            </p>
            <h2 className="font-display text-5xl text-foreground">
              The Kitchen
            </h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                className="card-elevated overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`about.team_card.${i + 1}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-display text-2xl text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-xs font-body tracking-widest text-accent uppercase">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Hours */}
      <section className="py-24 bg-background" data-ocid="about.hours_section">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              When We're Open
            </p>
            <h2 className="font-display text-5xl text-foreground">Hours</h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>

          <motion.div
            className="card-elevated overflow-hidden p-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-ocid="about.hours_table"
          >
            {/* Table header */}
            <div className="grid grid-cols-3 bg-accent/10 border-b border-border px-6 py-3">
              <span className="text-xs font-body tracking-[0.2em] uppercase text-accent font-medium">
                Day
              </span>
              <span className="text-xs font-body tracking-[0.2em] uppercase text-accent font-medium text-center">
                Lunch
              </span>
              <span className="text-xs font-body tracking-[0.2em] uppercase text-accent font-medium text-center">
                Dinner
              </span>
            </div>

            {HOURS.map((row, i) => (
              <div
                key={row.day}
                className={`grid grid-cols-3 px-6 py-4 border-b border-border last:border-0 items-center transition-smooth hover:bg-muted/30 ${
                  row.closed ? "opacity-50" : ""
                }`}
                data-ocid={`about.hours_row.${i + 1}`}
              >
                <span
                  className={`font-body text-sm font-medium ${
                    row.closed ? "text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {row.day}
                  {row.closed && (
                    <span className="ml-2 text-[10px] uppercase tracking-widest text-destructive font-body">
                      Closed
                    </span>
                  )}
                </span>
                <span
                  className={`text-sm font-body text-center ${
                    row.closed
                      ? "text-muted-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {row.lunch}
                </span>
                <span
                  className={`text-sm font-body text-center ${
                    row.closed
                      ? "text-muted-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {row.dinner}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="py-24 bg-muted/30" data-ocid="about.contact_section">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-body tracking-[0.3em] text-accent uppercase mb-3">
              Visit
            </p>
            <h2 className="font-display text-5xl text-foreground">Find Us</h2>
            <div className="h-px w-24 bg-accent mx-auto mt-4 opacity-60" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Address */}
            <motion.div
              className="card-elevated p-7 text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              data-ocid="about.contact_card.1"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <MapPin className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-display text-xl text-foreground">Address</h3>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-body">
                  12 Vastrapur Lake Road
                </p>
                <p className="text-sm text-muted-foreground font-body">
                  Ahmedabad 380015
                </p>
                <p className="text-sm text-muted-foreground font-body">
                  Gujarat, India
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Vastrapur+Lake+Road,+Ahmedabad+380015,+Gujarat,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-body text-accent hover:underline transition-colors mt-1"
                data-ocid="about.maps_link"
              >
                <ExternalLink className="h-3 w-3" />
                Open in Google Maps
              </a>
            </motion.div>

            {/* Contact */}
            <motion.div
              className="card-elevated p-7 text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              data-ocid="about.contact_card.2"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <Phone className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-display text-xl text-foreground">Contact</h3>
              <div className="space-y-2">
                <a
                  href="tel:+917940005678"
                  className="block text-sm text-muted-foreground font-body hover:text-accent transition-colors"
                  data-ocid="about.phone_link"
                >
                  +91 79 4000 5678
                </a>
                <a
                  href="mailto:reservations@suvarna.in"
                  className="block text-sm text-muted-foreground font-body hover:text-accent transition-colors break-all"
                  data-ocid="about.email_link"
                >
                  reservations@suvarna.in
                </a>
              </div>

              {/* Social */}
              <div className="pt-2">
                <p className="text-xs font-body tracking-widest text-muted-foreground uppercase mb-3">
                  Follow Us
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                    aria-label="Instagram"
                    data-ocid="about.social_instagram"
                  >
                    <SiInstagram className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                    aria-label="Facebook"
                    data-ocid="about.social_facebook"
                  >
                    <SiFacebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                    aria-label="X / Twitter"
                    data-ocid="about.social_x"
                  >
                    <SiX className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Hours Summary */}
            <motion.div
              className="card-elevated p-7 text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              data-ocid="about.contact_card.3"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-display text-xl text-foreground">Hours</h3>
              <div className="space-y-1.5">
                <p className="text-sm text-muted-foreground font-body">
                  <span className="text-foreground font-medium">Lunch</span>
                  <br />
                  Tue – Sun · 12:00 – 15:00
                </p>
                <div className="h-px w-10 bg-border mx-auto my-2" />
                <p className="text-sm text-muted-foreground font-body">
                  <span className="text-foreground font-medium">Dinner</span>
                  <br />
                  Tue – Sun · 19:00 – 23:00
                </p>
                <div className="h-px w-10 bg-border mx-auto my-2" />
                <p className="text-xs text-destructive/80 font-body uppercase tracking-widest">
                  Closed Mondays
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Private Dining CTA */}
      <section
        className="py-28 bg-foreground text-primary-foreground text-center relative overflow-hidden"
        data-ocid="about.private_dining_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-restaurant.dim_1920x1080.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-foreground/80" />
        <motion.div
          className="relative z-10 max-w-2xl mx-auto px-6 space-y-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-body tracking-[0.35em] text-accent uppercase">
            Exclusive Experiences
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-primary-foreground leading-tight">
            Private Dining
          </h2>
          <div className="h-px w-24 bg-accent mx-auto opacity-70" />
          <p className="text-primary-foreground/70 font-body leading-relaxed text-lg">
            Host your most cherished occasions in one of our three private
            dining rooms. From intimate celebrations to distinguished corporate
            gatherings — we craft bespoke menus and immersive experiences for
            parties of 8 to 40 guests.
          </p>
          <Link
            to="/reservations"
            className="button-luxury mt-4 inline-flex"
            data-ocid="about.private_dining_cta"
          >
            Enquire About Private Dining
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
