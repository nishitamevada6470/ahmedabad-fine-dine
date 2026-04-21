import { useQuery } from "@tanstack/react-query";
import type { MenuCategory, MenuItem } from "../types";

// Static menu data — 100% vegetarian, all items under ₹1000
const MENU_DATA: MenuItem[] = [
  // Appetizers
  {
    id: 1,
    name: "Paneer Tikka",
    description:
      "Cottage cheese cubes marinated in spiced yogurt, skewered with bell peppers and onions, and grilled in the tandoor until golden.",
    priceRupees: 299,
    category: "Appetizers",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 2,
    name: "Hara Bhara Kabab",
    description:
      "Tender patties of spinach, green peas, and potatoes blended with aromatic spices, pan-griddled to a crisp, served with mint chutney.",
    priceRupees: 249,
    category: "Appetizers",
    dietaryTags: ["Vegetarian", "Vegan", "GlutenFree"],
    available: true,
  },
  {
    id: 3,
    name: "Dahi Ke Sholay",
    description:
      "Crispy fried bread pockets filled with hung curd, herbs, and mild spices, served with sweet tamarind dip.",
    priceRupees: 279,
    category: "Appetizers",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 4,
    name: "Veg Seekh Kabab",
    description:
      "Minced vegetables and cottage cheese shaped on skewers with whole spices and fresh herbs, cooked in a clay tandoor.",
    priceRupees: 269,
    category: "Appetizers",
    dietaryTags: ["Vegetarian", "SpicyHot"],
    available: true,
  },

  // Tandoori Specials
  {
    id: 5,
    name: "Tandoori Paneer",
    description:
      "Thick slices of farm-fresh paneer marinated in a tangy saffron-yogurt blend, charred to perfection in a high-heat tandoor.",
    priceRupees: 349,
    category: "TandooriSpecials",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },
  {
    id: 6,
    name: "Veg Tandoori Platter",
    description:
      "An abundant platter of tandoori paneer, hara bhara kabab, and veg seekh kabab, garnished with sliced onions and lemon wedges.",
    priceRupees: 549,
    category: "TandooriSpecials",
    dietaryTags: ["Vegetarian"],
    available: true,
  },

  // Main Course
  {
    id: 7,
    name: "Dal Makhani",
    description:
      "Black lentils and kidney beans slow-cooked overnight on a wood fire, enriched with farm butter and fresh cream.",
    priceRupees: 349,
    category: "MainCourse",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 8,
    name: "Shahi Paneer",
    description:
      "Pillowy paneer in a velvety tomato-cashew gravy perfumed with cardamom and rosewater, fit for royalty.",
    priceRupees: 399,
    category: "MainCourse",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 9,
    name: "Palak Paneer",
    description:
      "Cubes of fresh cottage cheese nestled in a silky purée of baby spinach, ginger, and roasted spices.",
    priceRupees: 379,
    category: "MainCourse",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },
  {
    id: 10,
    name: "Malai Kofta",
    description:
      "Delicate paneer and potato dumplings simmered in a rich, golden cream-tomato gravy with aromatic whole spices.",
    priceRupees: 429,
    category: "MainCourse",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 11,
    name: "Kadai Paneer",
    description:
      "Paneer and capsicum tossed in a robust freshly-ground kadai masala with tomatoes, finished with julienned ginger.",
    priceRupees: 389,
    category: "MainCourse",
    dietaryTags: ["Vegetarian", "SpicyHot"],
    available: true,
  },

  // Breads & Rice
  {
    id: 12,
    name: "Garlic Naan",
    description:
      "Pillowy leavened bread lathered with roasted garlic butter and fresh cilantro, baked directly on the clay tandoor wall.",
    priceRupees: 79,
    category: "Breads",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 13,
    name: "Lachha Paratha",
    description:
      "Flaky, layered whole-wheat flatbread rolled with clarified butter and toasted on the griddle until golden and crisp.",
    priceRupees: 89,
    category: "Breads",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 14,
    name: "Tandoori Roti",
    description:
      "Classic whole-wheat bread baked on the hot walls of the clay oven — light, earthy, and perfect with any curry.",
    priceRupees: 49,
    category: "Breads",
    dietaryTags: ["Vegetarian", "Vegan"],
    available: true,
  },
  {
    id: 15,
    name: "Jeera Rice",
    description:
      "Fragrant long-grain basmati steamed with cumin seeds and a whisper of ghee — a timeless accompaniment.",
    priceRupees: 199,
    category: "Breads",
    dietaryTags: ["Vegetarian", "GlutenFree", "Jain"],
    available: true,
  },
  {
    id: 16,
    name: "Veg Biryani",
    description:
      "Slow-layered dum biryani with seasonal vegetables, aged Basmati, saffron milk, caramelized onions, and whole spices.",
    priceRupees: 449,
    category: "Breads",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },

  // Desserts
  {
    id: 17,
    name: "Gulab Jamun",
    description:
      "Soft milk-solid dumplings soaked in rose-cardamom sugar syrup, served warm with a scoop of vanilla kulfi.",
    priceRupees: 149,
    category: "Desserts",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 18,
    name: "Rasmalai",
    description:
      "Feather-light chenna patties immersed in chilled saffron-infused milk, crowned with crushed pistachios.",
    priceRupees: 199,
    category: "Desserts",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },
  {
    id: 19,
    name: "Kheer",
    description:
      "Creamy slow-cooked rice pudding with cardamom, saffron strands, and toasted almonds — a timeless Indian classic.",
    priceRupees: 179,
    category: "Desserts",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },
  {
    id: 20,
    name: "Mango Kulfi",
    description:
      "Traditional frozen Indian dessert made with reduced milk and Alphonso mango pulp, served on a stick with rose petals.",
    priceRupees: 229,
    category: "Desserts",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },

  // Beverages
  {
    id: 21,
    name: "Masala Chai",
    description:
      "Hand-ground Assam tea brewed with fresh ginger, cardamom, cinnamon, and cloves in full-cream milk.",
    priceRupees: 99,
    category: "Beverages",
    dietaryTags: ["Vegetarian"],
    available: true,
  },
  {
    id: 22,
    name: "Mango Lassi",
    description:
      "Thick, chilled yogurt blended with Kesar mango pulp, a pinch of cardamom, and a drizzle of honey.",
    priceRupees: 149,
    category: "Beverages",
    dietaryTags: ["Vegetarian", "GlutenFree"],
    available: true,
  },
  {
    id: 23,
    name: "Rose Sharbat",
    description:
      "Chilled rose-petal syrup with basil seeds, fresh lime, and chilled water — refreshing and floral.",
    priceRupees: 129,
    category: "Beverages",
    dietaryTags: ["Vegan", "GlutenFree"],
    available: true,
  },
  {
    id: 24,
    name: "Fresh Lime Soda",
    description:
      "House-pressed lime juice topped with sparkling soda, black salt, and a hint of cumin — sweet or salted.",
    priceRupees: 109,
    category: "Beverages",
    dietaryTags: ["Vegan", "GlutenFree"],
    available: true,
  },
];

export function useMenu() {
  return useQuery<MenuItem[]>({
    queryKey: ["menu"],
    queryFn: async () => {
      // Simulate slight network delay for realistic UX
      await new Promise((r) => setTimeout(r, 400));
      return MENU_DATA;
    },
    staleTime: 1000 * 60 * 10,
  });
}

export function useMenuByCategory(category: MenuCategory | null) {
  return useQuery<MenuItem[]>({
    queryKey: ["menu", "category", category],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      if (!category) return MENU_DATA;
      return MENU_DATA.filter((item) => item.category === category);
    },
    staleTime: 1000 * 60 * 10,
  });
}
