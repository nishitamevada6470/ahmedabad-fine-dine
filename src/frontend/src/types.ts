export type DietaryTag =
  | "Vegetarian"
  | "Vegan"
  | "GlutenFree"
  | "ContainsNuts"
  | "Jain"
  | "SpicyHot";

export type MenuCategory =
  | "Appetizers"
  | "MainCourse"
  | "Breads"
  | "Desserts"
  | "Beverages"
  | "TandooriSpecials";

export type ReservationStatus = "Pending" | "Confirmed" | "Cancelled";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  priceRupees: number;
  category: MenuCategory;
  dietaryTags: DietaryTag[];
  available: boolean;
}

export interface Reservation {
  id: number;
  confirmationCode: string;
  guestName: string;
  email: string;
  phone: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  specialRequests: string;
  status: ReservationStatus;
  createdAt: number;
}

export interface ReservationRequest {
  guestName: string;
  email: string;
  phone: string;
  partySize: number;
  reservationDate: string;
  reservationTime: string;
  specialRequests: string;
}

export type ReservationResult = { Ok: Reservation } | { Err: string };

export const MENU_CATEGORIES: MenuCategory[] = [
  "Appetizers",
  "TandooriSpecials",
  "MainCourse",
  "Breads",
  "Desserts",
  "Beverages",
];

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  Appetizers: "Appetizers",
  TandooriSpecials: "Tandoori Specials",
  MainCourse: "Main Course",
  Breads: "Breads",
  Desserts: "Desserts & Sweets",
  Beverages: "Beverages",
};

export const DIETARY_COLORS: Record<DietaryTag, string> = {
  Vegetarian: "text-primary border-primary/40 bg-primary/10",
  Vegan: "text-accent border-accent/40 bg-accent/10",
  GlutenFree: "text-secondary-foreground border-secondary bg-secondary/40",
  ContainsNuts: "text-foreground border-border bg-muted",
  Jain: "text-foreground/80 border-border bg-muted/60",
  SpicyHot: "text-destructive border-destructive/40 bg-destructive/10",
};
