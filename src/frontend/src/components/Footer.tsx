import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      {/* Gold accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-3xl text-accent tracking-widest uppercase">
                Suvarna
              </span>
              <p className="text-[10px] font-body tracking-[0.3em] text-muted-foreground uppercase mt-0.5">
                Fine Dining · Ahmedabad
              </p>
            </Link>
            <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-xs">
              An unparalleled culinary journey through India's rich heritage,
              reimagined through the lens of contemporary fine dining in the
              heart of Ahmedabad.
            </p>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-body tracking-[0.25em] text-muted-foreground uppercase">
              Visit Us
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2.5 text-sm text-foreground/80">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="font-body leading-snug">
                  12 Vastrapur Lake Road
                  <br />
                  Ahmedabad 380015, Gujarat
                </span>
              </li>
              <li className="flex gap-2.5 text-sm text-foreground/80">
                <Phone className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="font-body">+91 79 4000 5678</span>
              </li>
              <li className="flex gap-2.5 text-sm text-foreground/80">
                <Mail className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="font-body">reservations@suvarna.in</span>
              </li>
              <li className="flex gap-2.5 text-sm text-foreground/80">
                <Clock className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span className="font-body leading-snug">
                  Lunch: 12:30 – 3:00 PM
                  <br />
                  Dinner: 7:00 – 11:00 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-body tracking-[0.25em] text-muted-foreground uppercase">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Menu", to: "/menu" },
                { label: "Reservations", to: "/reservations" },
                { label: "Gallery", to: "/gallery" },
                { label: "About Us", to: "/about" },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm font-body text-foreground/70 hover:text-accent transition-colors"
                    data-ocid={`footer.nav_link.${label.toLowerCase().replace(" ", "_")}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10 opacity-50" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-body">
          <span>
            © {year} Suvarna Fine Dining, Ahmedabad. All rights reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
