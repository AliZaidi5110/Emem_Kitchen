export const site = {
  name: "Emem's Kitchen",
  brandLine1: "Emem's",
  brandLine2: "Kitchen",
  tagline: "Authentic African & Afro-Caribbean home cooking since",
  since: "2025",
  phone: "+44 7468 212407",
  phoneHref: "tel:+447468212407",
  email: "hello@ememskitchen.com",
  orderUrl: "https://www.paywitholivia.com",
  rating: "5.0",
  reviewCount: 24,
  address: {
    line1: "11 Clifton Road",
    line2: "Prestwich",
    city: "Manchester M25 3HQ",
    country: "United Kingdom",
    full: "11 Clifton Road, Prestwich, Manchester M25 3HQ, UK",
  },
  hours: {
    lunch: {
      label: "Collection & Delivery",
      days: "Monday to Sunday",
      time: "11:00am – 9:00pm",
    },
    dinner: {
      label: "Event Catering",
      days: "By appointment",
      time: "Parties · Weddings · Corporate",
    },
  },
  socials: [
    { label: "Order Online", href: "https://www.paywitholivia.com" },
    { label: "Call Us", href: "tel:+447468212407" },
  ],
  story: {
    lead: "Emem's Kitchen is Prestwich's home for authentic African and Afro-Caribbean cooking — generous portions, fresh ingredients, and the flavours of home.",
    body: "Founded by chef Emem Alphonsus Eze, we craft jollof rice, rich stews, and celebration spreads for everyday takeaway and special occasions across Greater Manchester.",
  },
  visit: {
    lead: "Order for collection or delivery from our kitchen on Clifton Road, Prestwich — or book us for birthdays, weddings, anniversaries, and corporate events.",
  },
};

export type MenuItem = {
  name: string;
  price: string;
  ingredients: string;
  badge?: "New" | "Recommended";
  image: string;
  nutrition: {
    calories: number;
    fat: string;
    cholesterol: string;
    sodium: string;
    carbs: string;
    protein: string;
  };
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

const nutrition = {
  calories: 520,
  fat: "22g",
  cholesterol: "55mg",
  sodium: "480 mg",
  carbs: "58g",
  protein: "24g",
};

export const menuCategories: MenuCategory[] = [
  {
    id: "classics",
    title: "Classics",
    items: [
      {
        name: "Jollof Rice with Chicken",
        price: "12.50",
        ingredients: "Tomato rice / Chicken / Peppers",
        badge: "Recommended",
        image: "/images/jollof-chicken.jpg",
        nutrition,
      },
      {
        name: "Jollof Party Tray",
        price: "45.00",
        ingredients: "Jollof / Assorted protein / Plantain",
        badge: "New",
        image: "/images/party-tray.jpg",
        nutrition: { ...nutrition, calories: 680 },
      },
      {
        name: "Fried Rice Bowl",
        price: "11.50",
        ingredients: "Rice / Veg / Seasoning",
        image: "/images/fried-rice.jpg",
        nutrition,
      },
      {
        name: "Rice, Beans & Plantain",
        price: "10.50",
        ingredients: "Rice / Beans / Fried plantain",
        image: "/images/rice-beans.jpg",
        nutrition,
      },
    ],
  },
  {
    id: "stews",
    title: "Stews & Soups",
    items: [
      {
        name: "Beef Stew",
        price: "13.00",
        ingredients: "Beef / Tomato stew / Spices",
        badge: "Recommended",
        image: "/images/beef-stew.jpg",
        nutrition,
      },
      {
        name: "Egusi Soup",
        price: "14.00",
        ingredients: "Melon seed / Leafy greens / Assorted meat",
        image: "/images/egusi.jpg",
        nutrition,
      },
      {
        name: "Peppered Chicken Stew",
        price: "12.00",
        ingredients: "Chicken / Scotch bonnet / Onion",
        image: "/images/pepper-chicken.jpg",
        nutrition,
      },
    ],
  },
  {
    id: "grills",
    title: "Grills & Sides",
    items: [
      {
        name: "Suya Skewers",
        price: "9.50",
        ingredients: "Spiced beef / Peanut rub / Onion",
        badge: "Recommended",
        image: "/images/suya.jpg",
        nutrition,
      },
      {
        name: "Grilled Chicken",
        price: "11.00",
        ingredients: "Chicken / Afro spice / Lemon",
        image: "/images/grilled-chicken.jpg",
        nutrition,
      },
      {
        name: "Fried Plantain (Dodo)",
        price: "4.50",
        ingredients: "Ripe plantain / Light fry",
        image: "/images/plantain.jpg",
        nutrition: { ...nutrition, calories: 280, protein: "2g" },
      },
      {
        name: "Assorted Meat Platter",
        price: "16.00",
        ingredients: "Beef / Chicken / Pepper sauce",
        image: "/images/meat-platter.jpg",
        nutrition,
      },
    ],
  },
];

export const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Jollof rice with chicken skewers",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "African food party tray",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Hearty African stew plate",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Rice, beans and plantains",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Rice with grilled meat and vegetables",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Shared African feast on the table",
  },
];

export const storyImage = "/images/story.jpg";
export const visitImage = "/images/visit.jpg";
export const heroPoster = "/images/hero.jpg";
