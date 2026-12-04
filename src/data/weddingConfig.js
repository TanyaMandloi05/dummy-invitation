/**
 * Central Wedding Configuration for Liam & Elena (Twilight Lavender & Velvet Plum Theme)
 */

export const weddingConfig = {
  // Couple Information
  couple: {
    groom: "Liam",
    bride: "Elena",
    groomFull: "Liam Mercer",
    brideFull: "Elena Sinclair",
    initials: "L & E",
    monogram: "LE",
    hashtag: "#LiamAndElena",
    groomTitle: "The Groom",
    brideTitle: "The Bride",
    groomParents: "Son of Evelyn & Richard Mercer",
    brideParents: "Daughter of Claire & Julian Sinclair",
    groomBio: "Always the one with midnight playlist ideas, terrible puns, and the biggest heart—ready for every adventure with Elena.",
    brideBio: "A starry-eyed dreamer who adores twilight skies, fresh peonies, and turning ordinary days into magic with Liam.",
  },

  // Core Wedding Reception Date
  weddingDate: {
    day: "19",
    month: "June",
    year: "2027",
    weekday: "Saturday",
    fullDateString: "19 June 2027",
    ceremonyTime: "6:30 PM onwards",
    countdownTarget: "2027-06-19T18:30:00",
    calendarDatesUtc: "20270620T013000Z/20270620T063000Z",
  },

  // Main Invitation Texts
  invitationMessage: {
    header: "Together with love and joy, Mercer & Sinclair Family invites you to celebrate the wedding weekend of",
    familyHighlight: "Mercer & Sinclair Family",
    subheading: "Two hearts, one starlight love story, and a lifetime of forever.",
    body: "Join us under twilight skies for three unforgettable days of sunshine, henna, music, and vows.",
    closing: "Your Presence Makes Our Starlight Weekend Complete.",
    closingSub: "We cannot wait to laugh, dance, and clink glasses with you beneath the conservatory lights.",
    signoff: "With Endless Love",
    thankYou: "Thank You for Being Part of Our Forever.",
  },

  // Video Invitation Configuration
  video: {
    src: "",
    title: "Liam & Elena — Starlight Wedding Reel",
    duration: 50,
  },

  // Background Audio Configuration
  audio: {
    src: "/assets/audio/wedding-music.mp3",
    title: "Twilight Serenade — Wedding Melodies",
    artist: "Conservatory Strings",
    defaultVolume: 0.75,
  },

  // Uploaded Couple & Character Illustrations
  photos: {
    weddingAttire: {
      id: "couple-main",
      src: "/assets/images/couple-main.jpg",
      alt: "Liam and Elena walking hand in hand",
      title: "Liam & Elena",
    },
    coupleMain: {
      id: "couple-main",
      src: "/assets/images/couple-main.jpg",
      alt: "Liam and Elena",
      title: "Liam & Elena",
    },
    groomPortrait: {
      id: "groom-portrait",
      src: "/assets/images/groom-oliver.jpg",
      alt: "Liam — The Groom",
      title: "Liam (The Groom)",
    },
    bridePortrait: {
      id: "bride-portrait",
      src: "/assets/images/bride-chloe.jpg",
      alt: "Elena — The Bride",
      title: "Elena (The Bride)",
    },
    coupleChibi: {
      id: "couple-chibi",
      src: "/assets/images/couple-chibi.jpg",
      alt: "Liam and Elena storybook illustration",
      title: "Storybook Couple",
    },
    videoExtra1: {
      id: "couple-video-1",
      src: "/assets/images/couple-chibi.jpg",
      alt: "Liam and Elena illustration",
    },
    videoExtra2: {
      id: "couple-video-2",
      src: "/assets/images/couple-main.jpg",
      alt: "Liam and Elena portrait",
    },
  },

  // Multi-Day Dummy Celebration Pages (Haldi, Mehndi, Sangeet)
  celebrations: [
    {
      id: "haldi",
      navLabel: "Haldi",
      badge: "Day 1 • Citrus & Sunshine",
      title: "Haldi Morning",
      subtitle: "Golden Marigolds, Citrus Spritzers & Flower Petals",
      date: "17 June 2027",
      weekday: "Thursday",
      time: "11:00 AM – 2:30 PM",
      location: "Citrus Terrace Courtyard • Villa Belvedere",
      dressCode: "Butter Yellow, Marigold & Soft Cream",
      musicVibe: "Upbeat Acoustic Folk & Morning Dhol",
      photoKey: "coupleChibi",
      description: "Begin our wedding weekend bathed in morning sunshine! Expect turmeric blessings, playful petal showers, sparkling mango coolers, and a laid-back vineyard brunch.",
      theme: {
        pageBg: "from-[#FFFDF4] via-[#FFF6D6] to-[#FFECB8]",
        border: "border-[#E0A800]/35",
        pillBg: "bg-[#FFF0B8] text-[#785300] border-[#E0A800]/35",
        accentText: "text-[#AD7400]",
        headingGradient: "from-[#8F5D00] via-[#CE8E00] to-[#AD7400]",
        buttonBg: "from-[#CC8A00] to-[#9E6800]",
        iconBg: "from-[#FFF3C4] to-[#FFD966]",
      },
      highlights: [
        {
          time: "11:00 AM",
          title: "Marigold Welcome & Coolers",
          desc: "Fresh floral bracelets, chilled yuzu-mint spritzers, and mango coolers by the terrace fountain.",
        },
        {
          time: "11:45 AM",
          title: "Haldi Ritual & Petal Shower",
          desc: "Warm blessings from family followed by a joyful confetti shower of yellow & white rose petals.",
        },
        {
          time: "1:00 PM",
          title: "Vineyard Lawn Brunch",
          desc: "Artisan grazing boards, crispy street-style chaat, and live acoustic melodies in the sun.",
        },
      ],
      notes: [
        "Pastel parasols & floral sunglasses waiting for you at the courtyard entrance.",
        "Wear breezy fabrics you won't mind catching a little celebratory turmeric glow on!",
      ],
    },
    {
      id: "mehndi",
      navLabel: "Mehndi",
      badge: "Day 2 • Lavender Garden High Tea",
      title: "Mehndi Soirée",
      subtitle: "Organic Henna, Lavender Lemonade & Floral Bangles",
      date: "18 June 2027",
      weekday: "Friday",
      time: "2:00 PM – 5:30 PM",
      location: "Wisteria Pergola • Villa Belvedere",
      dressCode: "Lilac, Sage Pastel & Garden Florals",
      musicVibe: "Dreamy Indie Strings & Soft Acoustic",
      photoKey: "bridePortrait",
      description: "Spend the afternoon under blooming wisteria arches with organic henna artists, rose-lavender high tea, and custom floral accessories.",
      theme: {
        pageBg: "from-[#FCF9FE] via-[#F6EFFB] to-[#F0E6F8]",
        border: "border-[#CDB8E3]/50",
        pillBg: "bg-[#F4ECFB] text-[#5E476E] border-[#CDB8E3]/60",
        accentText: "text-[#8A6AA4]",
        headingGradient: "from-[#76588E] via-[#9C7BB5] to-[#B799CF]",
        buttonBg: "from-[#9D7FB7] to-[#82639C]",
        iconBg: "from-[#F7F1FC] to-[#E9DAF6]",
      },
      highlights: [
        {
          time: "2:00 PM",
          title: "Artisan Henna Lounge",
          desc: "Bespoke minimal floral, celestial, and classic bridal henna designs crafted with organic cones.",
        },
        {
          time: "3:15 PM",
          title: "Botanical High Tea",
          desc: "Lavender macarons, cardamom scones, iced rose chai, and sparkling berry spritzers.",
        },
        {
          time: "4:15 PM",
          title: "Bangle & Floral Hair Bar",
          desc: "Choose pastel silk bangles and baby's-breath hairpins to complete your garden soirée look.",
        },
      ],
      notes: [
        "100% pure essential-oil henna cones prepared fresh for rich natural color.",
        "Citrus-sugar mist & drying lounge chairs shaded beneath the pergola.",
      ],
    },
    {
      id: "sangeet",
      navLabel: "Sangeet",
      badge: "Day 2 • Midnight Velvet & Starlight",
      title: "Sangeet & Cocktail Gala",
      subtitle: "Fairy Lights, First Dances & Midnight Sparks",
      date: "18 June 2027",
      weekday: "Friday",
      time: "7:30 PM – 12:30 AM",
      location: "Starlight Glass Pavilion • Villa Belvedere",
      dressCode: "Velvet Plum, Midnight Black & Shimmer",
      musicVibe: "Live Saxophone Fusion & Midnight DJ",
      photoKey: "groomPortrait",
      description: "As twilight deepens, step into the fairy-lit pavilion for family dance performances, signature velvet cocktails, and dancing under the stars.",
      theme: {
        pageBg: "from-[#FAF8FD] via-[#F3EEFA] to-[#ECE4F7]",
        border: "border-[#C6B2DE]/50",
        pillBg: "bg-[#EFE8F9] text-[#564268] border-[#C6B2DE]/60",
        accentText: "text-[#7D6299]",
        headingGradient: "from-[#695082] via-[#8F73AC] to-[#B399CD]",
        buttonBg: "from-[#8F73AC] to-[#745991]",
        iconBg: "from-[#F4EFFB] to-[#E5DBF4]",
      },
      highlights: [
        {
          time: "7:30 PM",
          title: "Starlight Cocktails & Canapés",
          desc: "Blackberry-thyme spritzes, rosemary mocktails, and candlelit grazing platters.",
        },
        {
          time: "8:30 PM",
          title: "Family Dances & Couple Spotlight",
          desc: "Hilarious sibling performances followed by Liam & Elena's choreographed spotlight dance.",
        },
        {
          time: "10:00 PM",
          title: "Glass Floor Afterparty",
          desc: "High-energy DJ set, cold sparklers, and midnight warm churros & espresso martinis.",
        },
      ],
      notes: [
        "Complimentary satin dancing flats provided beside the lounge.",
        "Instant Polaroid keepsake station open all evening by the terrace.",
      ],
    },
  ],

  // Main Wedding Ceremony & Grand Reception Details (Day 3)
  reception: {
    badge: "Day 3 • The Grand Finale",
    title: "Wedding & Starlight Reception",
    subtitle: "Celebrating Liam & Elena",
    invitationText: "With full hearts, the Mercer & Sinclair families invite you to witness the twilight vows and celebrate under the glasshouse chandelier glow.",
    date: "19 June 2027",
    weekday: "Saturday",
    time: "6:30 PM onwards",
    venueName: "Villa Belvedere Conservatory & Gardens",
    venueAddress: "740 Silverado Vineyard Way, Napa Valley, California",
    dressCode: "Evening Formal / Black Tie Optional",
    highlights: [
      {
        id: "welcome",
        time: "6:30 PM",
        title: "Twilight Vows & Champagne",
        desc: "Exchange of vows beneath the white rose arch followed by golden-hour champagne toasts.",
        icon: "Flower2",
      },
      {
        id: "ashirwad",
        time: "8:00 PM",
        title: "Heartfelt Wishes & Portraits",
        desc: "Share your love, laughter, and twilight portraits with Liam & Elena in the conservatory.",
        icon: "Gift",
      },
      {
        id: "dinner",
        time: "8:30 PM onwards",
        title: "Candlelit Glasshouse Banquet",
        desc: "A multi-course vineyard dinner beneath hanging chandeliers, peonies, and live strings.",
        icon: "UtensilsCrossed",
      },
    ],
  },

  // Wedding Venue Information
  venue: {
    name: "Villa Belvedere Conservatory & Gardens",
    shortName: "Villa Belvedere",
    shortLocation: "Napa Valley, CA",
    addressLine1: "740 Silverado Vineyard Way",
    addressRest: "Napa Valley, California, USA",
    address: "740 Silverado Vineyard Way, Napa Valley, CA, USA",
    city: "Napa Valley, California",
    weddingDate: "19 June 2027",
    arrivalTime: "Vows & Reception: 6:30 PM onwards",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Napa+Valley+California+USA",
    embedMapUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-122.3400%2C38.2600%2C-122.2300%2C38.3400&layer=mapnik&marker=38.2975%2C-122.2869",
    embedMapQuery: "Napa Valley, California, USA",
  },

  // Website Creator / Designer Contact Details
  creator: {
    name: "Tanya Mandloi",
    phone: "9399630328",
    phoneHref: "tel:+919399630328",
    whatsappHref: "https://wa.me/919399630328",
    email: "tanyamandloi05@gmail.com",
    emailHref: "mailto:tanyamandloi05@gmail.com",
    demoNote: "Dummy Sample Preview • Customizable Design & Theme",
    tagline: "This is a dummy sample invitation—designs, color themes, photos, music, and pages can be customized completely according to your choice. Reach out to get yours crafted!",
  },
};
