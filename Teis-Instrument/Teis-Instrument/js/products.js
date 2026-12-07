// =========================================================
// PRODUCTS.JS - PRODUCT DATASET FOR TEI'S INSTRUMENT
// Contains 8 musical instruments shared by Home, Shop, Detail & Cart
// =========================================================

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'>
      <rect width='600' height='400' fill='#1b1b26'/>
      <text x='50%' y='50%' fill='#a1a1b5' font-family='sans-serif' font-size='22' text-anchor='middle' dy='.3em'>Tei's Instrument</text>
    </svg>`
  );

const products = [
  {
    id: 1,
    name: "Yamaha F310 Acoustic Guitar",
    category: "Guitar",
    price: 3650000,
    oldPrice: 4100000,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Warm resonant tone and comfortable neck, ideal for beginners.",
    description:
      "The Yamaha F310 is a classic beginner acoustic guitar featuring a Spruce top for bright, balanced tone. String action is pre-adjusted by our technicians for effortless chord playing.",
    specs: {
      "Brand": "Yamaha (Japan)",
      "Top Material": "Spruce Wood",
      "Warranty": "24 Months Official",
      "Included Gifts": "3-Layer Gig Bag, Capo, 3 Picks"
    }
  },
  {
    id: 2,
    name: "Fender Stratocaster Electric Guitar",
    category: "Guitar",
    price: 16900000,
    oldPrice: 18500000,
    badge: "Featured",
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Versatile 3 Single-Coil pickup setup for Pop, Funk, and Rock.",
    description:
      "The Fender Player Stratocaster combines a lightweight Alder body, smooth Maple neck, and 5-way pickup switching for flexible tone in both studio and live performance.",
    specs: {
      "Brand": "Fender (USA)",
      "Pickup Configuration": "SSS (3 Single-Coil)",
      "Warranty": "24 Months Official",
      "Included Gifts": "3m Instrument Cable, Guitar Strap"
    }
  },
  {
    id: 3,
    name: "Roland FP-30X Digital Piano",
    category: "Piano",
    price: 17800000,
    oldPrice: 19200000,
    badge: "Studio",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=800&q=80",
    shortDesc: "88 weighted PHA-4 keys with Bluetooth Audio & MIDI connectivity.",
    description:
      "Roland FP-30X features expressive SuperNATURAL Piano sound technology, powerful onboard stereo speakers, and a compact body ideal for home practice and stage use.",
    specs: {
      "Brand": "Roland (Japan)",
      "Keyboard": "88 Weighted PHA-4 Standard Keys",
      "Warranty": "24 Months Official",
      "Included Gifts": "Sustain Pedal, X-Stand, Piano Bench"
    }
  },
  {
    id: 4,
    name: "Pearl Roadshow Jazz Drum Kit",
    category: "Drums",
    price: 14500000,
    oldPrice: 15900000,
    badge: "Full Set",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Complete 5-piece drum set with cymbals, heavy hardware, and throne.",
    description:
      "Crafted from 9-ply Poplar shells, the Pearl Roadshow 5-Piece delivers punchy kick lows and crisp snare attack. Comes with everything needed to assemble and play immediately.",
    specs: {
      "Brand": "Pearl (Japan)",
      "Configuration": "5 Drums + Hi-Hat + Crash Cymbal",
      "Warranty": "12 Months Official",
      "Included Gifts": "2 Pairs of Maple Drumsticks"
    }
  },
  {
    id: 5,
    name: "Kapok 4/4 Solid Wood Violin",
    category: "Violin",
    price: 2950000,
    oldPrice: 3400000,
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Full 4/4 adult size with clear, smooth classical acoustic tone.",
    description:
      "The Kapok MV005 Violin is built from solid Spruce and Maple wood with a classic gloss finish. Well suited for students and beginners starting classical string training.",
    specs: {
      "Brand": "Kapok",
      "Size": "4/4 (Full Adult Size)",
      "Warranty": "12 Months",
      "Included Gifts": "Hard Case, Bow, Rosin"
    }
  },
  {
    id: 6,
    name: "Arturia KeyLab 49 MIDI Controller",
    category: "Piano",
    price: 5400000,
    oldPrice: 5900000,
    badge: "New Arrival",
    image: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=800&q=80",
    shortDesc: "49 semi-weighted keys, 8 velocity pads, and 9 DAW faders.",
    description:
      "Arturia KeyLab Essential 49 offers plug-and-play USB-C connectivity with seamless DAW integration for FL Studio, Ableton Live, and Logic Pro to accelerate music production.",
    specs: {
      "Brand": "Arturia (France)",
      "Connectivity": "USB-C, MIDI Out, Sustain",
      "Warranty": "12 Months Official",
      "Included Gifts": "USB-C Cable, Analog Lab License"
    }
  },
  {
    id: 7,
    name: "Studio Pro Monitor Headphones",
    category: "Accessories",
    price: 2450000,
    oldPrice: 2800000,
    badge: "Studio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    shortDesc: "45mm drivers for accurate studio monitoring with soft ear cushions.",
    description:
      "Closed-back studio headphones offering strong passive isolation and flat frequency response for tracking guitars, digital pianos, and mixing in home studios.",
    specs: {
      "Brand": "Audio-Technica",
      "Impedance": "38 Ohm (Easy to drive on laptops)",
      "Warranty": "12 Months Official",
      "Included Gifts": "3.5mm to 6.3mm Audio Adapter"
    }
  },
  {
    id: 8,
    name: "Studio X1 Condenser Microphone",
    category: "Accessories",
    price: 3150000,
    oldPrice: 3600000,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Cardioid pickup pattern reduces ambient noise for vocals & guitar.",
    description:
      "Large-diaphragm condenser microphone capturing crisp detail for studio vocals and acoustic instruments. Powered via standard 48V phantom power from any audio interface.",
    specs: {
      "Brand": "Rode / Studio X",
      "Polar Pattern": "Cardioid",
      "Warranty": "24 Months Official",
      "Included Gifts": "Shockmount, Pop Filter"
    }
  }
];
