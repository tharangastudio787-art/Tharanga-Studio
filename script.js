const STORAGE_CACHE_KEY = "tharanga_studio_lab_cache_v1";
const FS_COLLECTION = "tharangaStudioLab";
const FS_DOC_ID = "mainConfig";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyA4dKN0SFiEUqm_e0EufbdQCgokdgy9Uwk",
  authDomain: "tharanga-studio-f0cfe.firebaseapp.com",
  projectId: "tharanga-studio-f0cfe",
  storageBucket: "tharanga-studio-f0cfe.firebasestorage.app",
  messagingSenderId: "593825200564",
  appId: "1:593825200564:web:637237eed566e5c2339ae1",
  measurementId: "G-61RJ1V68PB"
};

const FONT_FAMILIES = {
  noto_sinhala: '"Noto Sans Sinhala", "Poppins", "Inter", system-ui, sans-serif',
  gemunu_sinhala: '"Gemunu Libre", "Noto Sans Sinhala", system-ui, sans-serif',
  poppins: '"Poppins", "Noto Sans Sinhala", system-ui, sans-serif',
  inter: '"Inter", "Noto Sans Sinhala", system-ui, sans-serif'
};

const DEFAULT_SERVICES = [
  {
    id: "online-id-card",
    name: "Online ID card",
    description: "නිවැරදි ප්‍රමාණ සහ පසුබිම් නියමයන්ට අනුව Online ID Card සඳහා ඡායාරූප සැකසීම සහ මුද්‍රණය.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "online-passpot",
    name: "Online Passpot",
    description: "විදේශ ගමන් බලපත්‍ර (Passport) සහ වීසා අයදුම්පත් සඳහා නිවැරදි මිනුම් සහිත ඡායාරූප සේවාව.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "government-service",
    name: "government service",
    description: "රජයේ ලියකියවිලි, අයදුම්පත් සහ අනෙකුත් රාජ්‍ය සේවා සඳහා අවශ්‍ය ඡායාරූප සහ මුද්‍රණ සහාය.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "photo-frame",
    name: "Photo Frame",
    description: "විවිධ ප්‍රමාණ සහ මෝස්තර වලින් යුත් කල්පවතින Photo Frames නිර්මාණය සහ සවි කිරීම.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "photo-shoot",
    name: "Photo Shoot",
    description: "Studio, Outdoor, Family, Birthday සහ විශේෂ අවස්ථා සඳහා වෘත්තීය ඡායාරූපකරණය.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "color-lab-digital-printing",
    name: "Color lab and Digital Printing",
    description: "නිවැරදි වර්ණ තාක්ෂණයෙන් යුත් Digital Color Lab ඡායාරූප මුද්‍රණය සහ විශාල ප්‍රමාණ Prints.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "mug-print",
    name: "Mug Print",
    description: "ඔබ කැමති ඡායාරූපයක් හෝ නිර්මාණයක් සමඟ කල්පවතින Magic / White Mug Print සේවාව.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "bottle-print",
    name: "Bottle Print",
    description: "දෛනික භාවිතයට ගැළපෙන උසස් නිමාවකින් යුත් Water / Sports Bottle Print.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "cristal-print",
    name: "Cristal Print",
    description: "විශේෂ තෑගි සහ මතක සටහන් සඳහා දිදුලන Crystal Print නිර්මාණ.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "madal-print",
    name: "madal print",
    description: "සම්මාන, උපහාර සහ විශේෂ අවස්ථා සඳහා පදක්කම් (Medal / Madal) මුද්‍රණය.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "gold-cup-print",
    name: "Gold Cup Print",
    description: "තරඟාවලි සහ විශේෂ උත්සව සඳහා Gold Cup / Trophy Print සහ නාම පුවරු සැකසීම.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "silva-and-gold-plate-print",
    name: "Silva and Gold Plate Print",
    description: "Silver සහ Gold Plate මත පැහැදිලි සහ කල්පවතින Engraved / Printed තෑගි තහඩු.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "tile-print",
    name: "Tile print",
    description: "නිවසේ හෝ කාර්යාලයේ අලංකරණයට ගැළපෙන Ceramic Tile Print නිර්මාණ.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "key-tag-print",
    name: "key tag print",
    description: "තනිව හෝ තොග වශයෙන් ලබාගත හැකි හැඩකාර Key Tag Print.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "phone-back-covers-print",
    name: "Phone back covers print",
    description: "විවිධ දුරකථන මාදිලි සඳහා කල්පවතින Custom Phone Back Cover Print.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "light-frames",
    name: "Light frames",
    description: "LED ආලෝකයෙන් දිදුලන නවීන Light Frames නිර්මාණය.",
    orderText: "Tap Your Order",
    media: []
  },
  {
    id: "wood-print",
    name: "Wood Print",
    description: "ස්වභාවික ලී පෘෂ්ඨ මත කලාත්මක පෙනුමකින් යුත් Wood Print නිර්මාණ.",
    orderText: "Tap Your Order",
    media: []
  }
];

const DEFAULT_SITE_CONFIG = {
  studioName: "Tharanga Studio And Digital Color Lab",
  pageTitle: "Tharanga Studio And Digital Color Lab",
  whatsappNumber: "94705537057",
  phoneDisplay: "+94705537057",
  phoneCall: "+94705537057",

  heroPill: "DIGITAL COLOR LAB & CUSTOM PRINTING",
  heroTitle: "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින චායාරූප සදහා",
  heroSubtitle: "උසස් තත්ත්වයේ ඡායාරූපකරණය, ඩිජිටල් මුද්‍රණ සහ විශේෂිත තෑගි නිර්මාණ එකම තැනකින්.",
  heroCtaText: "Explore Services",
  heroWaText: "WhatsApp Order",
  heroBackground:
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=80",
  heroOverlayOpacity: 0.72,

  servicesTag: "OUR SERVICES",
  servicesHeading: "අපගේ සේවාවන්",
  servicesDesc:
    "පහත Tab එකක් තෝරා එම සේවාවේ විස්තර, ඡායාරූප / වීඩියෝ බලා Tap Your Order මඟින් WhatsApp හරහා ඇණවුම යොමු කරන්න.",

  contactHeading: "සම්බන්ධ වන්න",
  contactDesc:
    "ඇණවුම් සහ විමසීම් සඳහා +94705537057 අංකයට WhatsApp පණිවිඩයක් යවන්න, Call කරන්න හෝ Copy කරගන්න.",
  infoCardTitle: "Tharanga Studio And Digital Color Lab",
  infoCardText:
    "කලාත්මක උසස් නිමාවකින් යුත් කල්පවතින ඡායාරූප, ID / Passport සේවා, Framing සහ සියලුම Digital & Gift Printing සේවාවන් විශ්වාසනීයව ඉටු කර දෙනු ලැබේ.",
  footerCopyright: "© 2026 Tharanga Studio And Digital Color Lab. All Rights Reserved.",

  colors: {
    bgColor: "#0b0b0d",
    surfaceColor: "#141418",
    primaryRed: "#dc2626",
    accentRed: "#ef4444",
    cardLightBg: "#ffffff",