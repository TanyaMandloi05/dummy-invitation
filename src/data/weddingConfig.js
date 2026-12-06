/**
 * Minimal Wedding Configuration for Liam & Elena (Customizable Dummy Template)
 */

export const weddingConfig = {
  couple: {
    groom: "Liam",
    bride: "Elena",
    initials: "L & E",
    monogram: "LE",
    hashtag: "#LiamAndElena",
    groomTitle: "Groom",
    brideTitle: "Bride",
    groomParents: "S/o Evelyn & Richard Mercer",
    brideParents: "D/o Claire & Julian Sinclair",
  },

  weddingDate: {
    fullDateString: "19 June 2027",
    weekday: "Saturday",
    ceremonyTime: "6:30 PM onwards",
    countdownTarget: "2027-06-19T18:30:00",
    calendarDatesUtc: "20270620T013000Z/20270620T063000Z",
  },

  invitationMessage: {
    familyHighlight: "Mercer & Sinclair Family",
    tagline: "Three days of sunshine, music & twilight vows.",
    closing: "Can't wait to celebrate with you!",
    thankYou: "Dummy sample — theme & design customizable to your choice.",
  },

  audio: {
    src: "/assets/audio/wedding-music.mp3",
    title: "Twilight Serenade",
    artist: "Wedding Melodies",
    defaultVolume: 0.75,
  },

  photos: {
    coupleMain: {
      src: "/assets/images/couple-main.jpg",
      alt: "Liam and Elena",
    },
    groomPortrait: {
      src: "/assets/images/groom-oliver.jpg",
      alt: "Liam — The Groom",
    },
    bridePortrait: {
      src: "/assets/images/bride-chloe.jpg",
      alt: "Elena — The Bride",
    },
    coupleChibi: {
      src: "/assets/images/couple-chibi.jpg",
      alt: "Liam and Elena illustration",
    },
  },

  // Unified compact event tabs (Haldi, Mehndi, Sangeet, Wedding)
  events: [
    {
      id: "haldi",
      label: "Haldi",
      title: "Haldi Morning",
      date: "Thu, 17 June 2027",
      time: "11:00 AM",
      spot: "Citrus Courtyard",
      dressCode: "Yellow & Cream",
      photoKey: "coupleChibi",
      accent: "bg-[#FFF3BF] text-[#785300] border-[#FFE066]",
      timeline: [
        { time: "11:00 AM", name: "Marigold Welcome & Coolers" },
        { time: "11:45 AM", name: "Haldi Ritual & Petal Shower" },
        { time: "1:00 PM", name: "Garden Brunch" },
      ],
    },
    {
      id: "mehndi",
      label: "Mehndi",
      title: "Mehndi Soirée",
      date: "Fri, 18 June 2027",
      time: "2:00 PM",
      spot: "Wisteria Pergola",
      dressCode: "Lilac & Pastels",
      photoKey: "bridePortrait",
      accent: "bg-[#F4ECFB] text-[#5E476E] border-[#CDB8E3]",
      timeline: [
        { time: "2:00 PM", name: "Organic Henna Lounge" },
        { time: "3:15 PM", name: "Lavender High Tea" },
        { time: "4:15 PM", name: "Floral Bangle Bar" },
      ],
    },
    {
      id: "sangeet",
      label: "Sangeet",
      title: "Sangeet Gala",
      date: "Fri, 18 June 2027",
      time: "7:30 PM",
      spot: "Starlight Pavilion",
      dressCode: "Evening Glam",
      photoKey: "groomPortrait",
      accent: "bg-[#EFE8F9] text-[#564268] border-[#C6B2DE]",
      timeline: [
        { time: "7:30 PM", name: "Cocktails & Canapés" },
        { time: "8:30 PM", name: "Family & Couple Dances" },
        { time: "10:00 PM", name: "DJ Afterparty" },
      ],
    },
    {
      id: "wedding",
      label: "Wedding",
      title: "Wedding & Reception",
      date: "Sat, 19 June 2027",
      time: "6:30 PM onwards",
      spot: "Glasshouse Conservatory",
      dressCode: "Formal / Black Tie",
      photoKey: "coupleMain",
      accent: "bg-[#FCEFF4] text-[#7D3C58] border-[#E5B8CB]",
      showCalendar: true,
      timeline: [
        { time: "6:30 PM", name: "Twilight Vows & Toast" },
        { time: "8:00 PM", name: "Wishes & Portraits" },
        { time: "8:30 PM", name: "Candlelit Banquet" },
      ],
    },
  ],

  venue: {
    name: "Villa Belvedere Conservatory",
    shortName: "Villa Belvedere",
    shortLocation: "Napa Valley, CA",
    address: "740 Silverado Vineyard Way, Napa Valley, CA",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Napa+Valley+California+USA",
    embedMapUrl: "https://www.openstreetmap.org/export/embed.html?bbox=-122.3400%2C38.2600%2C-122.2300%2C38.3400&layer=mapnik&marker=38.2975%2C-122.2869",
  },

  creator: {
    name: "Tanya Mandloi",
    phone: "9399630328",
    phoneHref: "tel:+919399630328",
    whatsappHref: "https://wa.me/919399630328",
    email: "tanyamandloi05@gmail.com",
    emailHref: "mailto:tanyamandloi05@gmail.com",
    demoNote: "Dummy Demo • Theme & design customizable to your choice",
  },
};
