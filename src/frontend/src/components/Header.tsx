import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

type NavLink = {
  label: string;
  to: string;
  scrollId?: string;
};

const NAV_LINKS: NavLink[] = [
  { label: "Menu", to: "/menu" },
  { label: "Reserve", to: "/reservations", scrollId: "reservations" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { location } = useRouterState();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent,
    scrollId?: string,
    to?: string,
  ) => {
    if (isHome && scrollId) {
      e.preventDefault();
      document.getElementById(scrollId)?.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    } else if (to) {
      setOpen(false);
    }
  };

  const headerClass =
    isHome && !scrolled
      ? "sticky top-0 z-50 w-full bg-transparent border-b border-transparent"
      : "sticky top-0 z-50 w-full bg-card/95 backdrop-blur-md border-b border-border shadow-sm";

  return (
    <header
      className={`${headerClass} transition-all duration-400`}
      data-ocid="header"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex flex-col leading-none group flex-shrink-0"
          data-ocid="header.logo_link"
        >
          <span
            className={`font-display text-2xl tracking-widest uppercase transition-colors duration-300 ${
              isHome && !scrolled ? "text-white" : "text-accent"
            }`}
          >
            Suvarna
          </span>
          <span
            className={`text-[9px] font-body tracking-[0.35em] uppercase transition-colors duration-300 ${
              isHome && !scrolled ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            Fine Dining · Ahmedabad
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          data-ocid="header.nav"
        >
          {NAV_LINKS.map(({ label, to, scrollId }) => (
            <Link
              key={to}
              to={to}
              onClick={(e) =>
                handleNavClick(e, scrollId as string | undefined, to)
              }
              className={`text-sm font-body tracking-wide transition-colors duration-200 relative group ${
                isHome && !scrolled
                  ? "text-white/80 hover:text-white"
                  : "text-foreground/70 hover:text-accent"
              }`}
              data-ocid={`header.nav_link.${label.toLowerCase()}`}
            >
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          {isHome ? (
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("reservations")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="button-luxury text-sm px-5 py-2.5 rounded"
              data-ocid="header.reserve_button"
            >
              Reserve a Table
            </button>
          ) : (
            <Link to="/reservations" data-ocid="header.reserve_button">
              <button
                type="button"
                className="button-luxury text-sm px-5 py-2.5 rounded"
              >
                Reserve a Table
              </button>
            </Link>
          )}
        </nav>

        {/* Mobile Hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden transition-colors duration-300 ${
                isHome && !scrolled
                  ? "text-white hover:bg-white/10"
                  : "text-foreground"
              }`}
              data-ocid="header.mobile_menu_button"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-card border-border w-72"
            data-ocid="header.mobile_sheet"
          >
            <SheetHeader className="mb-8">
              <SheetTitle className="font-display text-2xl text-accent tracking-widest uppercase text-left">
                Suvarna
              </SheetTitle>
              <p className="text-xs font-body tracking-[0.25em] text-muted-foreground uppercase text-left">
                Fine Dining · Ahmedabad
              </p>
            </SheetHeader>
            <nav className="flex flex-col gap-0">
              {NAV_LINKS.map(({ label, to, scrollId }, i) => (
                <Link
                  key={to}
                  to={to}
                  onClick={(e) =>
                    handleNavClick(e, scrollId as string | undefined, to)
                  }
                  className="text-base font-body text-foreground hover:text-accent transition-colors py-3.5 border-b border-border last:border-none"
                  data-ocid={`header.mobile_nav.${label.toLowerCase()}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {label}
                </Link>
              ))}
              <div className="pt-6">
                {isHome ? (
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById("reservations")
                        ?.scrollIntoView({ behavior: "smooth" });
                      setOpen(false);
                    }}
                    className="button-luxury text-sm w-full rounded py-3"
                    data-ocid="header.mobile_reserve_button"
                  >
                    Reserve a Table
                  </button>
                ) : (
                  <Link
                    to="/reservations"
                    onClick={() => setOpen(false)}
                    data-ocid="header.mobile_reserve_button"
                  >
                    <button
                      type="button"
                      className="button-luxury text-sm w-full rounded py-3"
                    >
                      Reserve a Table
                    </button>
                  </Link>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Gold accent line — only when scrolled/not on transparent hero */}
      {(!isHome || scrolled) && (
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      )}
    </header>
  );
}
