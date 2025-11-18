export interface GalleryItem {
  id: string;
  title: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  type: "photo" | "video";
  media: string;
  thumbnail?: string;
  event: string;
  state: string;
  date: Date;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: {
      en: "Workers Rally - Mumbai",
      hi: "मजदूर रैली - मुंबई",
    },
    description: {
      en: "Thousands of workers gather to demand fair wages and labor rights",
      hi: "हजारों मजदूर उचित वेतन और श्रमिक अधिकारों की मांग के लिए एकत्रित होते हैं",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=150&fit=crop",
    event: "Workers Rights Campaign",
    state: "Maharashtra",
    date: new Date("2025-01-15"),
  },
  {
    id: "2",
    title: {
      en: "Community Meeting - Delhi",
      hi: "सामुदायिक बैठक - दिल्ली",
    },
    description: {
      en: "Grassroots organizing and community awareness session",
      hi: "जमीनी संगठन और सामुदायिक जागरूकता सत्र",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&h=150&fit=crop",
    event: "Community Awareness",
    state: "Delhi",
    date: new Date("2025-01-10"),
  },
  {
    id: "3",
    title: {
      en: "Agricultural Workers Convention - Karnataka",
      hi: "कृषि मजदूर सम्मेलन - कर्नाटक",
    },
    description: {
      en: "Convention bringing together farmers and agricultural workers",
      hi: "किसानों और कृषि मजदूरों को एक साथ लाने वाला सम्मेलन",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1500595046891-adadeb9e28ce?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1500595046891-adadeb9e28ce?w=200&h=150&fit=crop",
    event: "Agricultural Convention",
    state: "Karnataka",
    date: new Date("2024-12-20"),
  },
  {
    id: "4",
    title: {
      en: "Youth Rally - Bangalore",
      hi: "युवा रैली - बेंगलुरु",
    },
    description: {
      en: "Young activists mobilize for social change",
      hi: "युवा कार्यकर्ता सामाजिक परिवर्तन के लिए एकत्रित होते हैं",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=200&h=150&fit=crop",
    event: "Youth Campaign",
    state: "Karnataka",
    date: new Date("2024-12-15"),
  },
  {
    id: "5",
    title: {
      en: "Women's March - Chennai",
      hi: "महिला मार्च - चेन्नई",
    },
    description: {
      en: "Women's empowerment and equality march",
      hi: "महिला सशक्तिकरण और समानता मार्च",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=150&fit=crop",
    event: "Women's Rights",
    state: "Tamil Nadu",
    date: new Date("2024-12-01"),
  },
  {
    id: "6",
    title: {
      en: "Documentary - Party Formation",
      hi: "वृत्तचित्र - पार्टी गठन",
    },
    description: {
      en: "Video documentary of party formation and early campaigns",
      hi: "पार्टी गठन और प्रारंभिक अभियानों का वीडियो वृत्तचित्र",
    },
    type: "video",
    media: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1606985216979-11beb72ec6d7?w=200&h=150&fit=crop",
    event: "Party Formation",
    state: "National",
    date: new Date("2024-11-01"),
  },
  {
    id: "7",
    title: {
      en: "Educational Camp - West Bengal",
      hi: "शैक्षणिक शिविर - पश्चिम बंगाल",
    },
    description: {
      en: "Skill development and training program for underprivileged youth",
      hi: "वंचित युवाओं के लिए कौशल विकास और प्रशिक्षण कार्यक्रम",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=150&fit=crop",
    event: "Educational Initiative",
    state: "West Bengal",
    date: new Date("2024-11-20"),
  },
  {
    id: "8",
    title: {
      en: "Healthcare Awareness Drive - Rajasthan",
      hi: "स्वास्थ्य सेवा जागरूकता अभियान - राजस्थान",
    },
    description: {
      en: "Free health checkup and awareness camp for rural communities",
      hi: "ग्रामीण समुदायों के लिए मुफ्त स्वास्थ्य जांच और जागरूकता शिविर",
    },
    type: "photo",
    media: "https://images.unsplash.com/photo-1576091160550-112173f7a0e0?w=800&h=600&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1576091160550-112173f7a0e0?w=200&h=150&fit=crop",
    event: "Healthcare Campaign",
    state: "Rajasthan",
    date: new Date("2024-10-25"),
  },
];
