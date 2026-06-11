import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "mr";

interface Translations {
  companyName: string;
  projectName: string;
  tagline: string;
  reraApproved: string;
  reraNo: string;
  nav: {
    home: string;
    wings: string;
    floorPlans: string;
    amenities: string;
    progress: string;
    location: string;
    gallery: string;
    contact: string;
  };
  hero: {
    title1: string;
    title2: string;
    subtitle: string;
    floors: string;
    primeLocation: string;
    earthquakeResistant: string;
    bookVisit: string;
    downloadBrochure: string;
    exploreProject: string;
    happyFamilies: string;
    unitsSold: string;
    possession: string;
    startingPrice: string;
  };
  amenities: {
    title: string;
    subtitle: string;
    description: string;
    reraTitle: string;
    reraDescription: string;
    items: {
      security: { title: string; description: string };
      powerBackup: { title: string; description: string };
      coveredParking: { title: string; description: string };
      evCharging: { title: string; description: string };
      gym: { title: string; description: string };
      gardens: { title: string; description: string };
      kidsPlay: { title: string; description: string };
      clubhouse: { title: string; description: string };
      internet: { title: string; description: string };
      cctv: { title: string; description: string };
      fireSafety: { title: string; description: string };
      water: { title: string; description: string };
    };
  };
  contact: {
    enquireNow: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    contactUs: string;
    legal: string;
    reraRegistration: string;
    reraNote: string;
    copyright: string;
    privacyPolicy: string;
    terms: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    companyName: "Shree Jagdamb Developers",
    projectName: "Royal Synergy",
    tagline: "Premium Living",
    reraApproved: "RERA Approved",
    reraNo: "MH12345678",
    nav: {
      home: "Home",
      wings: "Wings",
      floorPlans: "Floor Plans",
      amenities: "Amenities",
      progress: "Progress",
      location: "Location",
      gallery: "Gallery",
      contact: "Contact",
    },
    hero: {
      title1: "Live Above",
      title2: "The Ordinary",
      subtitle: "Discover premium 2 & 3 BHK residences and commercial spaces at Royal Synergy. Wing A & B now open for booking.",
      floors: "12 Floors",
      primeLocation: "Prime Location",
      earthquakeResistant: "Earthquake Resistant",
      bookVisit: "Book a Visit",
      downloadBrochure: "Download Brochure",
      exploreProject: "Explore Project",
      happyFamilies: "Happy Families",
      unitsSold: "Units Sold",
      possession: "Possession",
      startingPrice: "Starting Price",
    },
    amenities: {
      title: "Premium Amenities",
      subtitle: "Salient Features",
      description: "Experience world-class amenities designed for your comfort and convenience. Every feature is crafted to enhance your lifestyle.",
      reraTitle: "RERA Approved Project",
      reraDescription: "Royal Synergy is a fully RERA compliant project ensuring complete transparency, accountability, and protection of your investment.",
      items: {
        security: { title: "24/7 Security", description: "Round the clock surveillance and security personnel" },
        powerBackup: { title: "Power Backup", description: "100% power backup for common areas and lifts" },
        coveredParking: { title: "Covered Parking", description: "Spacious covered parking facility for all residents" },
        evCharging: { title: "EV Charging Points", description: "Dedicated electric vehicle charging stations in parking" },
        gym: { title: "Modern Gym", description: "State-of-the-art fitness center with equipment" },
        gardens: { title: "Landscaped Gardens", description: "Beautiful green spaces and walking paths" },
        kidsPlay: { title: "Kids Play Area", description: "Safe and fun playground for children" },
        clubhouse: { title: "Club House", description: "Premium clubhouse with multiple facilities" },
        internet: { title: "High Speed Internet", description: "Fiber optic connectivity ready" },
        cctv: { title: "CCTV Coverage", description: "Complete CCTV surveillance system" },
        fireSafety: { title: "Fire Safety", description: "Advanced fire detection and safety systems" },
        water: { title: "Water Treatment", description: "Rainwater harvesting and water treatment plant" },
      },
    },
    contact: {
      enquireNow: "Enquire Now",
    },
    footer: {
      description: "RERA Approved luxury residential and commercial project featuring Wing A & B with world-class amenities.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      legal: "Legal",
      reraRegistration: "RERA Registration",
      reraNote: "This project is registered under MahaRERA. For more details, visit:",
      copyright: "© 2024 Royal Synergy by Shree Jagdamb Developers. All rights reserved.",
      privacyPolicy: "Privacy Policy",
      terms: "*Terms of Service, details may vary.",
    },
  },
  mr: {
    companyName: "श्री जगदंब डेव्हलपर्स",
    projectName: "रॉयल सिनर्जी",
    tagline: "उत्कृष्ट जीवनशैली",
    reraApproved: "रेरा मंजूर",
    reraNo: "MH12345678",
    nav: {
      home: "मुख्यपृष्ठ",
      wings: "विंग्स",
      floorPlans: "मजला आराखडे",
      amenities: "सुविधा",
      progress: "प्रगती",
      location: "स्थान",
      gallery: "गॅलरी",
      contact: "संपर्क",
    },
    hero: {
      title1: "सामान्यापेक्षा",
      title2: "वर जगा",
      subtitle: "रॉयल सिनर्जी येथे प्रीमियम 2 आणि 3 BHK निवासस्थाने आणि व्यावसायिक जागा शोधा. विंग A आणि B आता बुकिंगसाठी खुले.",
      floors: "12 मजले",
      primeLocation: "उत्तम स्थान",
      earthquakeResistant: "भूकंप प्रतिरोधक",
      bookVisit: "भेट बुक करा",
      downloadBrochure: "ब्रोशर डाउनलोड करा",
      exploreProject: "प्रकल्प पहा",
      happyFamilies: "आनंदी कुटुंबे",
      unitsSold: "युनिट्स विकले",
      possession: "ताबा",
      startingPrice: "सुरुवातीची किंमत",
    },
    amenities: {
      title: "प्रीमियम सुविधा",
      subtitle: "वैशिष्ट्यपूर्ण वैशिष्ट्ये",
      description: "तुमच्या सोयी आणि आरामासाठी डिझाइन केलेल्या जागतिक दर्जाच्या सुविधांचा अनुभव घ्या. प्रत्येक वैशिष्ट्य तुमची जीवनशैली वाढवण्यासाठी तयार केले आहे.",
      reraTitle: "रेरा मंजूर प्रकल्प",
      reraDescription: "रॉयल सिनर्जी हा पूर्णपणे रेरा अनुपालन प्रकल्प आहे जो तुमच्या गुंतवणुकीची संपूर्ण पारदर्शकता, जबाबदारी आणि संरक्षण सुनिश्चित करतो.",
      items: {
        security: { title: "24/7 सुरक्षा", description: "चोवीस तास पाळत ठेवणे आणि सुरक्षा कर्मचारी" },
        powerBackup: { title: "पॉवर बॅकअप", description: "सार्वजनिक क्षेत्र आणि लिफ्टसाठी 100% पॉवर बॅकअप" },
        coveredParking: { title: "झाकलेले पार्किंग", description: "सर्व रहिवाशांसाठी विस्तीर्ण झाकलेली पार्किंग सुविधा" },
        evCharging: { title: "ईव्ही चार्जिंग पॉइंट्स", description: "पार्किंगमध्ये समर्पित इलेक्ट्रिक वाहन चार्जिंग स्टेशन" },
        gym: { title: "आधुनिक जिम", description: "उपकरणांसह अत्याधुनिक फिटनेस सेंटर" },
        gardens: { title: "लँडस्केप गार्डन्स", description: "सुंदर हिरवीगार जागा आणि चालण्याचे मार्ग" },
        kidsPlay: { title: "मुलांचे खेळण्याचे क्षेत्र", description: "मुलांसाठी सुरक्षित आणि मजेदार खेळाचे मैदान" },
        clubhouse: { title: "क्लब हाउस", description: "अनेक सुविधांसह प्रीमियम क्लबहाउस" },
        internet: { title: "हाय स्पीड इंटरनेट", description: "फायबर ऑप्टिक कनेक्टिव्हिटी तयार" },
        cctv: { title: "सीसीटीव्ही कव्हरेज", description: "संपूर्ण सीसीटीव्ही पाळत ठेवणे प्रणाली" },
        fireSafety: { title: "अग्निशमन सुरक्षा", description: "प्रगत अग्नि शोध आणि सुरक्षा प्रणाली" },
        water: { title: "जल उपचार", description: "पावसाचे पाणी साठवणे आणि जल उपचार प्रकल्प" },
      },
    },
    contact: {
      enquireNow: "आता चौकशी करा",
    },
    footer: {
      description: "जागतिक दर्जाच्या सुविधांसह विंग A आणि B असलेला रेरा मंजूर लक्झरी निवासी आणि व्यावसायिक प्रकल्प.",
      quickLinks: "द्रुत दुवे",
      contactUs: "संपर्क करा",
      legal: "कायदेशीर",
      reraRegistration: "रेरा नोंदणी",
      reraNote: "हा प्रकल्प महारेरा अंतर्गत नोंदणीकृत आहे. अधिक माहितीसाठी, भेट द्या:",
      copyright: "© 2025 श्री जगदंब डेव्हलपर्स द्वारा रॉयल सिनर्जी. सर्व हक्क राखीव.",
      privacyPolicy: "गोपनीयता धोरण",
      terms: "सेवा अटी",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
