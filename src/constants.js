export const COLORS = {
  sand:      "#E8E0D0",
  sandDark:  "#D4C9B5",
  ink:       "#111111",
  inkMid:    "#2A2A2A",
  stone:     "#7A7060",
  teal:      "#1D6A6A",
  tealLight: "#2A8A8A",
  rust:      "#B85C38",
  gold:      "#B8943F",
  white:     "#FFFFFF",
  offwhite:  "#F8F6F2",
};

export const NAV_LINKS = ["Home", "Services", "Pricing", "About", "Contact"];

export const IMAGES = {
  hero:     "https://images.unsplash.com/photo-1517677129300-07b130802f46?w=1600&q=85&auto=format&fit=crop",
  folded:   "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=900&q=85&auto=format&fit=crop",
  ironing:  "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=85&auto=format&fit=crop",
  bedding:  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85&auto=format&fit=crop",
  delivery: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=85&auto=format&fit=crop",
  washing:  "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=900&q=85&auto=format&fit=crop",
  basket:   "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=900&q=85&auto=format&fit=crop",
  stain:    "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&q=85&auto=format&fit=crop",
  stain2:   "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=900&q=85&auto=format&fit=crop",
  team:     "https://images.unsplash.com/photo-1567515004624-219c11d31f2e?w=900&q=85&auto=format&fit=crop",
  about:    "https://images.unsplash.com/photo-1469504512102-900f29606341?w=900&q=85&auto=format&fit=crop",
};

export const SERVICES = [
  {
    title: "Wash, Dry & Fold",
    desc:  "Professional washing, drying and neatly folded laundry returned to your door — fresh and ready.",
    image: IMAGES.folded,
    tag:   "Most Popular",
    accent: "#1D6A6A",
  },
  {
    title: "Wash & Iron",
    desc:  "Crisp, wrinkle-free clothes ready to wear. Perfect for work shirts or special occasions.",
    image: IMAGES.ironing,
    tag:   "Premium",
    accent: "#B85C38",
  },
  {
    title: "Bedding & Duvets",
    desc:  "Complete bedding care — duvets, blankets and full linen sets washed and returned pristine.",
    image: IMAGES.bedding,
    tag:   "Specialist",
    accent: "#B8943F",
  },
  {
    title: "Stain Removal",
    desc:  "Tough stains meet their match. Our specialist treatment lifts even the most stubborn marks.",
    image: IMAGES.stain,
    tag:   "Expert Care",
    accent: "#1D6A6A",
  },
  {
    title: "Deep Stain Treatment",
    desc:  "For set-in or ground-in stains — grease, wine, grass and more. Pre-soak and specialist solution.",
    image: IMAGES.stain2,
    tag:   "Advanced",
    accent: "#B85C38",
  },
  {
    title: "Free Pickup & Delivery",
    desc:  "We come to you. Schedule a pickup at your door and we return everything clean and fresh.",
    image: IMAGES.delivery,
    tag:   "Included",
    accent: "#B85C38",
  },
  {
    title: "Basket Pricing",
    desc:  "Simple and transparent — choose a small, medium or large basket. No hidden charges.",
    image: IMAGES.basket,
    tag:   "Flexible",
    accent: "#B8943F",
  },
];

export const PRICING_DATA = [
  {
    category: "Baskets — Wash, Dry & Fold",
    accent: "#1D6A6A",
    items: [
      { name: "Small Basket",  price: "R80"  },
      { name: "Medium Basket", price: "R110" },
      { name: "Large Basket",  price: "R160" },
    ],
  },
  {
    category: "Washing With Ironing",
    accent: "#B85C38",
    items: [
      { name: "Small Basket",  price: "R130" },
      { name: "Medium Basket", price: "R160" },
      { name: "Large Basket",  price: "R220" },
    ],
  },
  {
    category: "Blankets",
    accent: "#B8943F",
    items: [
      { name: "Single Ply", price: "R45"  },
      { name: "Double Ply", price: "R60"  },
      { name: "Heavy Ply",  price: "R115" },
    ],
  },
  {
    category: "Duvets With Ironing",
    accent: "#1D6A6A",
    items: [
      { name: "Single Bed", price: "R50" },
      { name: "Double Bed", price: "R60" },
      { name: "Queen Size", price: "R75" },
      { name: "King Size",  price: "R90" },
    ],
  },
  {
    category: "Bedding Set With Ironing",
    accent: "#B85C38",
    items: [
      { name: "Single Bed", price: "R90"  },
      { name: "Double Bed", price: "R110" },
      { name: "Queen Size", price: "R135" },
      { name: "King Size",  price: "R150" },
    ],
  },
  {
    category: "Extras",
    accent: "#B8943F",
    items: [
      { name: "Comfort Sta-Soft", price: "R15" },
    ],
  },
];

export const STEPS = [
  { num: "01", title: "Book & Pay Deposit", desc: "WhatsApp or call us to schedule. A R50 non-refundable deposit secures your slot.", image: IMAGES.delivery },
  { num: "02", title: "We Collect",          desc: "Our team arrives at your door and collects your laundry basket promptly.", image: IMAGES.basket   },
  { num: "03", title: "We Wash",             desc: "Expert washing, drying, folding or ironing performed with care.", image: IMAGES.washing  },
  { num: "04", title: "We Deliver",          desc: "Fresh, clean laundry returned straight to your doorstep.", image: IMAGES.folded   },
];
