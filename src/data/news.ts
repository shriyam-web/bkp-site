export interface NewsArticle {
  id: string;
  title: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  content: {
    en: string;
    hi: string;
  };
  author: string;
  category: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: {
      en: "BKP Launches National Campaign for Worker's Rights",
      hi: "BKP ने श्रमिकों के अधिकारों के लिए राष्ट्रीय अभियान शुरू किया",
    },
    description: {
      en: "Bahujan Kranti Party announces a comprehensive campaign to protect workers' rights across India",
      hi: "बहुजन क्रांति पार्टी ने भारत भर में श्रमिकों के अधिकारों की सुरक्षा के लिए एक व्यापक अभियान की घोषणा की",
    },
    content: {
      en: "The Bahujan Kranti Party today launched its nationwide campaign aimed at protecting the rights of workers and ensuring fair wages across all sectors. The campaign focuses on organizing workers at grassroots levels and raising awareness about labor laws.",
      hi: "बहुजन क्रांति पार्टी ने आज श्रमिकों के अधिकारों की सुरक्षा और सभी क्षेत्रों में उचित वेतन सुनिश्चित करने के लिए एक राष्ट्रव्यापी अभियान शुरू किया। यह अभियान जमीनी स्तर पर श्रमिकों को संगठित करने और श्रम कानूनों के बारे में जागरूकता बढ़ाने पर केंद्रित है।",
    },
    author: "Admin",
    category: "Campaign",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date("2025-01-15"),
  },
  {
    id: "2",
    title: {
      en: "BKP Expands to 10 New Districts",
      hi: "BKP ने 10 नए जिलों में विस्तार किया",
    },
    description: {
      en: "Party presence grows with new organizational units established across rural and urban areas",
      hi: "पार्टी की उपस्थिति ग्रामीण और शहरी क्षेत्रों में नई संगठनात्मक इकाइयों के साथ बढ़ी है",
    },
    content: {
      en: "Bahujan Kranti Party celebrates its expansion into 10 new districts, strengthening its grassroots presence across the country. The expansion marks a significant milestone in the party's growth and outreach efforts.",
      hi: "बहुजन क्रांति पार्टी 10 नए जिलों में अपने विस्तार का जश्न मनाती है, जो देश भर में अपनी जमीनी उपस्थिति को मजबूत करता है। यह विस्तार पार्टी की वृद्धि और पहुंच प्रयासों में एक महत्वपूर्ण मील का पत्थर है।",
    },
    author: "Admin",
    category: "Expansion",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-10"),
    updatedAt: new Date("2025-01-10"),
  },
  {
    id: "3",
    title: {
      en: "Community Awareness Program on Social Justice",
      hi: "सामाजिक न्याय पर सामुदायिक जागरूकता कार्यक्रम",
    },
    description: {
      en: "BKP organizes education sessions on constitutional rights and social equality",
      hi: "BKP संवैधानिक अधिकारों और सामाजिक समानता पर शिक्षा सत्र का आयोजन करता है",
    },
    content: {
      en: "The party successfully conducted awareness programs across 50 villages discussing fundamental rights, constitutional provisions, and the vision of social equality. Thousands of participants joined the sessions.",
      hi: "पार्टी ने 50 गांवों में सफलतापूर्वक जागरूकता कार्यक्रम का संचालन किया जहां मौलिक अधिकार, संवैधानिक प्रावधान और सामाजिक समानता की दृष्टि पर चर्चा की गई। हजारों प्रतिभागियों ने सत्रों में भाग लिया।",
    },
    author: "Admin",
    category: "Awareness",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-05"),
    updatedAt: new Date("2025-01-05"),
  },
  {
    id: "4",
    title: {
      en: "Youth Wing Launches Educational Initiative",
      hi: "युवा विंग ने शैक्षणिक पहल शुरू की",
    },
    description: {
      en: "New scholarship program for underprivileged students announced across 15 states",
      hi: "15 राज्यों में वंचित छात्रों के लिए नई छात्रवृत्ति कार्यक्रम की घोषणा की गई",
    },
    content: {
      en: "BKP Youth Wing has announced a new educational initiative providing scholarships to 5000+ underprivileged students. The program aims to ensure equal access to quality education across rural and urban areas.",
      hi: "BKP युवा विंग ने 5000+ वंचित छात्रों को छात्रवृत्ति प्रदान करने के लिए एक नई शैक्षणिक पहल की घोषणा की है। कार्यक्रम का उद्देश्य ग्रामीण और शहरी क्षेत्रों में गुणवत्तापूर्ण शिक्षा तक समान पहुंच सुनिश्चित करना है।",
    },
    author: "Admin",
    category: "Education",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-12"),
    updatedAt: new Date("2025-01-12"),
  },
  {
    id: "5",
    title: {
      en: "Women Empowerment Summit Held Successfully",
      hi: "महिला सशक्तिकरण शिखर सम्मेलन सफलतापूर्वक आयोजित",
    },
    description: {
      en: "BKP hosts major summit on women's rights and economic independence",
      hi: "BKP महिला अधिकारों और आर्थिक स्वतंत्रता पर प्रमुख शिखर सम्मेलन का आयोजन करता है",
    },
    content: {
      en: "The Women Empowerment Summit brought together over 2000 women leaders, activists, and entrepreneurs to discuss strategies for economic independence and social equality. Key outcomes include new micro-finance initiatives and skill development programs.",
      hi: "महिला सशक्तिकरण शिखर सम्मेलन में 2000 से अधिक महिला नेताओं, कार्यकर्ताओं और उद्यमियों को एकत्रित किया गया। प्रमुख परिणामों में नई सूक्ष्म-वित्त पहल और कौशल विकास कार्यक्रम शामिल हैं।",
    },
    author: "Admin",
    category: "Women Rights",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-08"),
    updatedAt: new Date("2025-01-08"),
  },
  {
    id: "6",
    title: {
      en: "Agricultural Reform Bill Advocated by BKP",
      hi: "BKP द्वारा कृषि सुधार विधेयक की वकालत",
    },
    description: {
      en: "Party presents comprehensive proposal to ensure farmer welfare and fair pricing",
      hi: "पार्टी किसान कल्याण और उचित मूल्य निर्धारण सुनिश्चित करने के लिए व्यापक प्रस्ताव प्रस्तुत करती है",
    },
    content: {
      en: "BKP has presented a comprehensive agricultural reform bill focusing on ensuring minimum support prices, crop insurance schemes, and debt relief for farmers. The proposal has been welcomed by agricultural organizations nationwide.",
      hi: "BKP ने न्यूनतम समर्थन मूल्य, फसल बीमा योजनाओं और किसान ऋण राहत पर ध्यान केंद्रित करते हुए एक व्यापक कृषि सुधार विधेयक प्रस्तुत किया है। प्रस्ताव को देशभर के कृषि संगठनों द्वारा स्वागत किया गया है।",
    },
    author: "Admin",
    category: "Agriculture",
    image: "https://images.unsplash.com/photo-1500595046891-adadeb9e28ce?w=800&h=400&fit=crop",
    createdAt: new Date("2025-01-03"),
    updatedAt: new Date("2025-01-03"),
  },
];
