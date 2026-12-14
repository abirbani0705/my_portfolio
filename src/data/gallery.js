/**
 * CENTRALIZED CREATIVE GALLERY DATA
 * ---------------------------------
 * To add your real images or videos:
 * 1. Drop image files into: src/assets/designs/ or src/assets/photography/ (or public/media/)
 * 2. Drop video files into: src/assets/videos/ (or public/media/videos/)
 * 3. Import local files at the top of this file, e.g.:
 *      import promoReel from "../assets/videos/labo-promo.mp4";
 *      import labelDesign from "../assets/designs/labo-label.jpg";
 * 4. Add or update an entry below with `isPlaceholder: false`, `mediaSrc: ...`,
 *    and for videos optionally `posterSrc: ...`.
 */

export const galleryCategories = [
  { id: "all", label: "All Works" },
  { id: "video", label: "Video Creation" },
  { id: "graphic", label: "Graphic Design" },
  { id: "photography", label: "Photography & Visual Experiments" },
  { id: "product", label: "Product & Handmade Design" },
];

export const galleryItems = [
  {
    id: "vid-promo-01",
    category: "video",
    categoryLabel: "Video Creation",
    title: "Promotional Video Slot — Product & Brand Reels",
    subtitle: "Short-form social media edits, rhythmic cuts & campaign teasers",
    year: "2025 – 2026",
    format: "MP4 / 9:16 & 16:9",
    layoutSize: "tall",
    accent: "orange",
    type: "video",
    isPlaceholder: true,
    mediaSrc: "",
    posterSrc: "",
    uploadPath: "src/assets/videos/",
    description:
      "Dedicated slot for your promotional videos, short-form social reels, and product storytelling edits (such as LABO des senteurs or GORA campaigns). Supports muted preview & full modal playback with controls.",
    tags: ["Promotional Videos", "Short-Form", "Creative Edits"],
  },
  {
    id: "gfx-brand-01",
    category: "graphic",
    categoryLabel: "Graphic Design",
    title: "Social Media Posts & Campaign Visuals",
    subtitle: "Editorial layouts, promotional posters & digital marketing kits",
    year: "2025 – 2026",
    format: "PNG / JPG / Illustrator",
    layoutSize: "wide",
    accent: "cyan",
    type: "image",
    isPlaceholder: true,
    mediaSrc: "",
    uploadPath: "src/assets/designs/",
    description:
      "Placeholder frame ready for your social media carousels, marketing visuals, and promotional posters created in Adobe Illustrator and Photoshop.",
    tags: ["Social Posts", "Marketing Visuals", "Posters"],
  },
  {
    id: "gfx-labels-02",
    category: "graphic",
    categoryLabel: "Graphic Design",
    title: "Product Labels & Packaging Typography",
    subtitle: "Brand-aligned label compositions and visual identity explorations",
    year: "2025",
    format: "Vector / Print-Ready",
    layoutSize: "square",
    accent: "pink",
    type: "image",
    isPlaceholder: true,
    mediaSrc: "",
    uploadPath: "src/assets/designs/",
    description:
      "Slot prepared for your product label designs and packaging concepts. Click to preview upload instructions and metadata.",
    tags: ["Product Labels", "Typography", "Branding"],
  },
  {
    id: "photo-exp-01",
    category: "photography",
    categoryLabel: "Photography & Visual Experiments",
    title: "Light, Framing & Visual Explorations",
    subtitle: "Photography studies and creative color compositions",
    year: "2024 – 2026",
    format: "JPG / RAW Exports",
    layoutSize: "tall",
    accent: "yellow",
    type: "image",
    isPlaceholder: true,
    mediaSrc: "",
    uploadPath: "src/assets/photography/",
    description:
      "Gallery slot for your photography and visual experiments — ready to showcase high-resolution frames in the full lightbox viewer.",
    tags: ["Photography", "Color Study", "Composition"],
  },
  {
    id: "vid-product-02",
    category: "video",
    categoryLabel: "Video Creation",
    title: "Product Video & Motion Storytelling",
    subtitle: "Product highlights, transitions & visual pacing",
    year: "2025",
    format: "MP4 Video",
    layoutSize: "square",
    accent: "cyan",
    type: "video",
    isPlaceholder: true,
    mediaSrc: "",
    posterSrc: "",
    uploadPath: "src/assets/videos/",
    description:
      "Placeholder slot for product videos and motion clips. Drop your MP4 in src/assets/videos/ and reference it in src/data/gallery.js.",
    tags: ["Product Video", "Storytelling", "Color Grading"],
  },
  {
    id: "prod-handmade-01",
    category: "product",
    categoryLabel: "Product & Handmade Design",
    title: "Handmade Accessories & Tactile Concepts",
    subtitle: "Handcrafted jewelry pieces, stand presentation & color curation",
    year: "2024 – 2025",
    format: "Photo Series",
    layoutSize: "wide",
    accent: "pink",
    type: "image",
    isPlaceholder: true,
    mediaSrc: "",
    uploadPath: "src/assets/photography/",
    description:
      "Dedicated showcase slot for your handmade accessories, craft workshop pieces, and product staging photography.",
    tags: ["Handmade Accessories", "Product Staging", "Craft"],
  },
];

export const creativeInterests = [
  {
    title: "Photography",
    note: "Observing light, framing everyday geometry, and capturing mood without over-editing.",
  },
  {
    title: "Graphic Design",
    note: "Balancing bold typography, color contrast, and visual hierarchy across digital and print.",
  },
  {
    title: "Video Editing",
    note: "Turning raw clips into paced, expressive stories for social media and product campaigns.",
  },
  {
    title: "Handmade Accessories",
    note: "Designing tactile pieces by hand — where patience, detail, and palette meet.",
  },
  {
    title: "Visual Storytelling",
    note: "Connecting message, emotion, and identity so an idea feels memorable at first glance.",
  },
];
