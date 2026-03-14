import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "hi" | "ta" | "te" | "bn" | "mr";

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.findJobs": "Find Jobs",
    "nav.myDashboard": "My Dashboard",
    "nav.recruiter": "Recruiter",
    "nav.admin": "Admin",
    "nav.profile": "Profile",
    "nav.signOut": "Sign Out",
    "nav.login": "Login",
    "nav.getStarted": "Get Started",
    "hero.badge": "Over 3,000+ jobs available",
    "hero.title1": "Find Your Next",
    "hero.title2": "Dream Job",
    "hero.subtitle": "Discover thousands of opportunities from top companies. Your next career move starts here with personalized job matching.",
    "hero.search": "Job title, company, or keyword...",
    "hero.searchBtn": "Search",
    "stats.activeJobs": "Active Jobs",
    "stats.candidates": "Candidates",
    "stats.companies": "Companies",
    "stats.placements": "Placements",
    "categories.title": "Explore by Category",
    "categories.subtitle": "Browse jobs across popular industries",
    "categories.technology": "Technology",
    "categories.design": "Design",
    "categories.marketing": "Marketing",
    "categories.healthcare": "Healthcare",
    "categories.education": "Education",
    "categories.sales": "Sales",
    "featured.title": "Latest Opportunities",
    "featured.subtitle": "Fresh roles from leading companies",
    "featured.viewAll": "View all",
    "featured.noJobs": "No jobs posted yet. Be the first recruiter to post!",
    "howItWorks.title": "How It Works",
    "howItWorks.subtitle": "Three simple steps to your next opportunity",
    "howItWorks.step1.title": "Create Your Profile",
    "howItWorks.step1.desc": "Sign up and build your professional profile in minutes.",
    "howItWorks.step2.title": "Discover Opportunities",
    "howItWorks.step2.desc": "Browse curated jobs matching your skills and preferences.",
    "howItWorks.step3.title": "Apply & Get Hired",
    "howItWorks.step3.desc": "Submit applications and track your progress in real-time.",
    "cta.title": "Ready to Take the Next Step?",
    "cta.subtitle": "Whether you're looking for your dream job or the perfect candidate, JobVault has you covered.",
    "cta.createAccount": "Create Free Account",
    "cta.browseJobs": "Browse Jobs",
    "jobs.title": "Browse Jobs",
    "jobs.searchPlaceholder": "Search jobs, companies, skills...",
    "jobs.locationPlaceholder": "Location...",
    "jobs.allTypes": "All Types",
    "jobs.noJobs": "No jobs found",
    "jobs.adjustSearch": "Try adjusting your search or filters",
    "jobs.clearFilters": "Clear Filters",
    "jobs.activeFilters": "Active filters:",
    "jobs.clearAll": "Clear all",
    "jobs.previous": "Previous",
    "jobs.next": "Next",
    "footer.tagline": "Connecting talent with opportunity. Find your dream job or hire top candidates with ease.",
    "footer.forSeekers": "For Job Seekers",
    "footer.forRecruiters": "For Recruiters",
    "footer.company": "Company",
    "language": "Language",
  },
  hi: {
    "nav.home": "होम",
    "nav.findJobs": "नौकरी खोजें",
    "nav.myDashboard": "मेरा डैशबोर्ड",
    "nav.recruiter": "भर्तीकर्ता",
    "nav.admin": "एडमिन",
    "nav.profile": "प्रोफ़ाइल",
    "nav.signOut": "साइन आउट",
    "nav.login": "लॉगिन",
    "nav.getStarted": "शुरू करें",
    "hero.badge": "3,000+ से अधिक नौकरियां उपलब्ध",
    "hero.title1": "अपनी अगली",
    "hero.title2": "सपनों की नौकरी",
    "hero.subtitle": "शीर्ष कंपनियों से हजारों अवसर खोजें। आपका अगला करियर कदम यहीं से शुरू होता है।",
    "hero.search": "नौकरी, कंपनी, या कीवर्ड...",
    "hero.searchBtn": "खोजें",
    "stats.activeJobs": "सक्रिय नौकरियां",
    "stats.candidates": "उम्मीदवार",
    "stats.companies": "कंपनियां",
    "stats.placements": "प्लेसमेंट",
    "categories.title": "श्रेणी के अनुसार खोजें",
    "categories.subtitle": "लोकप्रिय उद्योगों में नौकरियां ब्राउज़ करें",
    "categories.technology": "प्रौद्योगिकी",
    "categories.design": "डिज़ाइन",
    "categories.marketing": "मार्केटिंग",
    "categories.healthcare": "स्वास्थ्य",
    "categories.education": "शिक्षा",
    "categories.sales": "बिक्री",
    "featured.title": "नवीनतम अवसर",
    "featured.subtitle": "प्रमुख कंपनियों की ताज़ा भूमिकाएं",
    "featured.viewAll": "सभी देखें",
    "featured.noJobs": "अभी तक कोई नौकरी पोस्ट नहीं हुई है।",
    "howItWorks.title": "यह कैसे काम करता है",
    "howItWorks.subtitle": "आपके अगले अवसर के लिए तीन सरल कदम",
    "howItWorks.step1.title": "प्रोफ़ाइल बनाएं",
    "howItWorks.step1.desc": "कुछ ही मिनटों में साइन अप करें और अपनी प्रोफ़ाइल बनाएं।",
    "howItWorks.step2.title": "अवसर खोजें",
    "howItWorks.step2.desc": "अपने कौशल से मेल खाती नौकरियां ब्राउज़ करें।",
    "howItWorks.step3.title": "आवेदन करें और नौकरी पाएं",
    "howItWorks.step3.desc": "आवेदन जमा करें और अपनी प्रगति ट्रैक करें।",
    "cta.title": "अगला कदम उठाने के लिए तैयार हैं?",
    "cta.subtitle": "चाहे आप नौकरी खोज रहे हों या सही उम्मीदवार, JobVault आपकी मदद करता है।",
    "cta.createAccount": "मुफ्त खाता बनाएं",
    "cta.browseJobs": "नौकरियां देखें",
    "jobs.title": "नौकरियां ब्राउज़ करें",
    "jobs.searchPlaceholder": "नौकरी, कंपनी, कौशल खोजें...",
    "jobs.locationPlaceholder": "स्थान...",
    "jobs.allTypes": "सभी प्रकार",
    "jobs.noJobs": "कोई नौकरी नहीं मिली",
    "jobs.adjustSearch": "अपनी खोज या फ़िल्टर बदलें",
    "jobs.clearFilters": "फ़िल्टर साफ़ करें",
    "jobs.activeFilters": "सक्रिय फ़िल्टर:",
    "jobs.clearAll": "सभी साफ़ करें",
    "jobs.previous": "पिछला",
    "jobs.next": "अगला",
    "footer.tagline": "प्रतिभा को अवसर से जोड़ना।",
    "footer.forSeekers": "नौकरी चाहने वालों के लिए",
    "footer.forRecruiters": "भर्तीकर्ताओं के लिए",
    "footer.company": "कंपनी",
    "language": "भाषा",
  },
  ta: {
    "nav.home": "முகப்பு",
    "nav.findJobs": "வேலை தேடு",
    "nav.myDashboard": "என் டாஷ்போர்டு",
    "nav.recruiter": "நிறுவனம்",
    "nav.admin": "நிர்வாகி",
    "nav.profile": "சுயவிவரம்",
    "nav.signOut": "வெளியேறு",
    "nav.login": "உள்நுழை",
    "nav.getStarted": "தொடங்கு",
    "hero.badge": "3,000+ வேலைகள் கிடைக்கின்றன",
    "hero.title1": "உங்கள் அடுத்த",
    "hero.title2": "கனவு வேலை",
    "hero.subtitle": "முன்னணி நிறுவனங்களிடம் ஆயிரக்கணக்கான வாய்ப்புகளைக் கண்டறியுங்கள்.",
    "hero.search": "வேலை, நிறுவனம், அல்லது முக்கிய சொல்...",
    "hero.searchBtn": "தேடு",
    "stats.activeJobs": "செயலில் உள்ள வேலைகள்",
    "stats.candidates": "விண்ணப்பதாரர்கள்",
    "stats.companies": "நிறுவனங்கள்",
    "stats.placements": "வேலைவாய்ப்புகள்",
    "categories.title": "வகை வாரியாக ஆராயுங்கள்",
    "categories.subtitle": "பிரபலமான தொழில்களில் வேலைகளை உலாவுங்கள்",
    "featured.title": "சமீபத்திய வாய்ப்புகள்",
    "featured.viewAll": "அனைத்தும் காண்க",
    "cta.title": "அடுத்த படிக்கு தயாரா?",
    "cta.createAccount": "இலவச கணக்கு உருவாக்கு",
    "cta.browseJobs": "வேலைகளை பார்",
    "jobs.title": "வேலைகளை உலாவு",
    "language": "மொழி",
  },
  te: {
    "nav.home": "హోమ్",
    "nav.findJobs": "ఉద్యోగాలు వెతుకు",
    "hero.title1": "మీ తదుపరి",
    "hero.title2": "కలల ఉద్యోగం",
    "hero.searchBtn": "వెతుకు",
    "stats.activeJobs": "యాక్టివ్ ఉద్యోగాలు",
    "stats.candidates": "అభ్యర్థులు",
    "stats.companies": "కంపెనీలు",
    "stats.placements": "ప్లేస్‌మెంట్లు",
    "jobs.title": "ఉద్యోగాలు బ్రౌజ్ చేయండి",
    "language": "భాష",
  },
  bn: {
    "nav.home": "হোম",
    "nav.findJobs": "চাকরি খুঁজুন",
    "hero.title1": "আপনার পরবর্তী",
    "hero.title2": "স্বপ্নের চাকরি",
    "hero.searchBtn": "খুঁজুন",
    "stats.activeJobs": "সক্রিয় চাকরি",
    "stats.candidates": "প্রার্থী",
    "stats.companies": "কোম্পানি",
    "stats.placements": "প্লেসমেন্ট",
    "jobs.title": "চাকরি ব্রাউজ করুন",
    "language": "ভাষা",
  },
  mr: {
    "nav.home": "मुख्यपृष्ठ",
    "nav.findJobs": "नोकऱ्या शोधा",
    "hero.title1": "तुमची पुढची",
    "hero.title2": "स्वप्नातील नोकरी",
    "hero.searchBtn": "शोधा",
    "stats.activeJobs": "सक्रिय नोकऱ्या",
    "stats.candidates": "उमेदवार",
    "stats.companies": "कंपन्या",
    "stats.placements": "प्लेसमेंट",
    "jobs.title": "नोकऱ्या ब्राउझ करा",
    "language": "भाषा",
  },
};

const languageNames: Record<Language, string> = {
  en: "English",
  hi: "हिंदी",
  ta: "தமிழ்",
  te: "తెలుగు",
  bn: "বাংলা",
  mr: "मराठी",
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: { code: Language; name: string }[];
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => key,
  languages: [],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const languages = Object.entries(languageNames).map(([code, name]) => ({
    code: code as Language,
    name,
  }));

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
