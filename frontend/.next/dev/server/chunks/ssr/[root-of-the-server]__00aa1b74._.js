module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/frontend/lib/app-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProvider",
    ()=>AppProvider,
    "useAppContext",
    ()=>useAppContext,
    "useTranslation",
    ()=>useTranslation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const translations = {
    en: {
        appName: "PolicyPal",
        tagline: "Find government schemes made for you",
        getStarted: "Get Started",
        login: "Login",
        signup: "Sign Up",
        watchDemo: "Watch Demo",
        heroBadge: "AI-Powered Scheme Finder",
        heroTitle: "Find Government Benefits",
        heroTitleHighlight: "Instantly",
        heroDesc: "Don't let confusion stop you. Our AI reads through thousands of policies to find exactly what you qualify for—in seconds, in your language.",
        stats_schemes_value: "500+",
        stats_schemes_label: "Schemes Found",
        stats_citizens_value: "10L+",
        stats_citizens_label: "Citizens Helped",
        stats_success_value: "98%",
        stats_success_label: "Success Rate",
        stats_states_value: "28",
        stats_states_label: "States Covered",
        chat_user_1: "I am a final year engineering student from Tamil Nadu. Are there any scholarships?",
        chat_ai_1_intro: "Yes! Based on your profile, you are eligible for:",
        chat_ai_1_scheme_1: "Post Matric Scholarship (100% Fee)",
        chat_ai_1_scheme_2: "First Graduate Scheme",
        chat_user_2: "How do I apply?",
        chat_ai_2_text: "I can help you apply right now. Just upload your income certificate.",
        chat_ai_2_status: "Application in progress...",
        liveDemo: "Live Demo",
        step1_title: "1. Create Your Profile",
        step1_desc: "Tell us a bit about yourself. Age, location, occupation. That's all we need to start searching.",
        step2_title: "2. AI Finds Best Matches",
        step2_desc: "Our engine scans thousands of government documents to find the ones that match YOU perfectly.",
        step3_title: "3. Apply & Track",
        step3_desc: "We guide you through the paperwork and keep you updated on your application status until money hits the bank.",
        cta_title: "Ready to claim what's yours?",
        cta_desc: "Join thousands of citizens who have already unlocked their government benefits using PolicyPal.",
        cta_button: "Start Free Check",
        footer_desc: "Making government schemes accessible, transparent, and easy for every citizen of India.",
        footer_col1: "Platform",
        footer_col2: "Resources",
        footer_col3: "Legal",
        // New Keys
        marquee_title: "Trusted by Government Bodies & NGOs",
        bento_1_title: "Smart AI Matching",
        bento_1_desc: "Our engine analyzes 500+ active schemes to find your perfect eligibility match instantly.",
        bento_2_title: "Multilingual",
        bento_2_desc: "Accessible in 4+ Indian languages.",
        bento_3_title: "Secure Locker",
        bento_3_desc: "Bank-grade encryption for all your documents.",
        bento_4_title: "Real-time Tracking",
        bento_4_desc: "Live updates on your application status via SMS & WhatsApp.",
        testimonials_title: "Citizen Stories",
        home: "Home",
        chat: "Chat",
        saved: "Saved",
        profile: "Profile",
        findSchemes: "Find Schemes",
        uploadDocuments: "Upload Documents",
        savedSchemes: "Saved Schemes",
        search: "Search for schemes...",
        greeting: "Welcome back",
        send: "Send",
        typeMessage: "Type a message...",
        settings: "Settings",
        logout: "Logout",
        notifications: "Notifications",
        viewDetails: "View Details",
        save: "Save Scheme",
        apply: "Apply Now",
        documents: "Documents"
    },
    ta: {
        appName: "பாலிசிபால்",
        tagline: "உங்களுக்கான அரசு திட்டங்கள்",
        getStarted: "தொடங்கு",
        login: "உள்நுழை",
        signup: "பதிவு",
        watchDemo: "விளக்கம் பார்",
        heroBadge: "AI மூலம் திட்டங்களை கண்டறியுங்கள்",
        heroTitle: "அரசு சலுகைகளை",
        heroTitleHighlight: "உடனே பெறுங்கள்",
        heroDesc: "குழப்பம் வேண்டாம். ஆயிரக்கணக்கான திட்டங்களை அலசி, உங்களுக்குத் தகுதியானவற்றை நொடிகளில், உங்கள் மொழியில் கண்டறிவோம்.",
        stats_schemes_value: "500+",
        stats_schemes_label: "திட்டங்கள்",
        stats_citizens_value: "10 லட்சம்+",
        stats_citizens_label: "பயனாளர்கள்",
        stats_success_value: "98%",
        stats_success_label: "வெற்றி விகிதம்",
        stats_states_value: "28",
        stats_states_label: "மாநிலங்கள்",
        chat_user_1: "நான் தமிழ்நாட்டில் கடைசி ஆண்டு பொறியியல் மாணவன். எனக்கு ஏதேனும் உதவித்தொகை உள்ளதா?",
        chat_ai_1_intro: "ஆம்! உங்கள் சுயவிவரத்தின் அடிப்படையில், நீங்கள் இதற்குத் தகுதியானவர்:",
        chat_ai_1_scheme_1: "போஸ்ட் மெட்ரிக் உதவித்தொகை (100% கட்டணம்)",
        chat_ai_1_scheme_2: "முதல் பட்டதாரி திட்டம்",
        chat_user_2: "நான் எப்படி விண்ணப்பிப்பது?",
        chat_ai_2_text: "நான் இப்போதே உதவ முடியும். உங்கள் வருமானச் சான்றிதழைப் பதிவேற்றவும்.",
        chat_ai_2_status: "விண்ணப்பம் நடைபெறுகிறது...",
        liveDemo: "நேரடி செயல்விளக்கம்",
        step1_title: "1. சுயவிவரத்தை உருவாக்கவும்",
        step1_desc: "உங்களைப் பற்றி சொல்லுங்கள். வயது, இடம், தொழில். தேடலைத் தொடங்க இதுவே போதும்.",
        step2_title: "2. சிறந்த திட்டங்களை AI கண்டறியும்",
        step2_desc: "எங்கள் AI ஆயிரக்கணக்கான அரசு ஆவணங்களை ஸ்கேன் செய்து உங்களுக்குச் சரியானவற்றைக் கண்டறியும்.",
        step3_title: "3. விண்ணப்பி & கண்காணிக்கவும்",
        step3_desc: "பணம் வங்கிக்கு வரும் வரை விண்ணப்ப நிலை மற்றும் ஆவணங்களில் நாங்கள் உங்களுக்கு வழிகாட்டுவோம்.",
        cta_title: "உங்கள் உரிமையைப் பெறத் தயரா?",
        cta_desc: "ஏற்கனவே பாலிசிபால் மூலம் அரசு சலுகைகளைப் பெற்ற ஆயிரக்கணக்கான மக்களுடன் இணையுங்கள்.",
        cta_button: "இலவச சோதனை",
        footer_desc: "அனைத்து இந்தியக் குடிமக்களுக்கும் அரசுத் திட்டங்களை எளிதாகவும், தெளிவாகவும் கொண்டு சேர்ப்பதே எங்கள் நோக்கம்.",
        footer_col1: "தளம்",
        footer_col2: "வளங்கள்",
        footer_col3: "சட்டம்",
        // New Keys
        marquee_title: "அரசு அமைப்புகளால் நம்பப்படுகிறது",
        bento_1_title: "AI பொருத்தம்",
        bento_1_desc: "500+ திட்டங்களை அலசி உங்களுக்கானதை கண்டறியும்.",
        bento_2_title: "பன்மொழி",
        bento_2_desc: "தமிழ் உட்பட 4 மொழிகளில்.",
        bento_3_title: "பாதுகாப்பு பெட்டகம்",
        bento_3_desc: "வங்கி அளவிலான பாதுகாப்பு.",
        bento_4_title: "நேரடி கண்காணிப்பு",
        bento_4_desc: "விண்ணப்ப நிலையை உடனுக்குடன் அறியலாம்.",
        testimonials_title: "பயனாளர் கருத்துக்கள்",
        home: "முகப்பு",
        chat: "அரட்டை",
        saved: "சேமிப்பு",
        profile: "சுயவிவரம்",
        findSchemes: "திட்டங்கள்",
        uploadDocuments: "ஆவணங்கள்",
        savedSchemes: "சேமித்தவை",
        search: "திட்டங்களை தேடு...",
        greeting: "வணக்கம்",
        send: "அனுப்பு",
        typeMessage: "செய்தி...",
        settings: "அமைப்புகள்",
        logout: "வெளியேறு",
        notifications: "அறிவிப்புகள்",
        viewDetails: "விவரங்கள்",
        save: "சேமி",
        apply: "விண்ணப்பி",
        documents: "ஆவணங்கள்"
    },
    hi: {
        appName: "पॉलिसीपाल",
        tagline: "आपके लिए सरकारी योजनाएं खोजें",
        getStarted: "शुरू करें",
        login: "लॉगिन",
        signup: "साइनअप",
        watchDemo: "डेमो देखें",
        heroBadge: "AI-संचालित योजना खोजक",
        heroTitle: "सरकारी लाभ पाएं",
        heroTitleHighlight: "तुरंत",
        heroDesc: "भ्रमित न हों। हमारा AI हजारों नीतियों को पढ़कर आपके लिए उपयुक्त योजनाएं सेकंडों में, आपकी भाषा में खोजता है।",
        stats_schemes_value: "500+",
        stats_schemes_label: "योजनाएं",
        stats_citizens_value: "10 लाख+",
        stats_citizens_label: "नागरिक",
        stats_success_value: "98%",
        stats_success_label: "सफलता दर",
        stats_states_value: "28",
        stats_states_label: "राज्य",
        chat_user_1: "मैं तमिलनाडु से अंतिम वर्ष का इंजीनियरिंग छात्र हूं। क्या कोई छात्रवृत्ति है?",
        chat_ai_1_intro: "हाँ! आपकी प्रोफ़ाइल के आधार पर, आप इसके पात्र हैं:",
        chat_ai_1_scheme_1: "पोस्ट मैट्रिक छात्रवृत्ति (100% शुल्क)",
        chat_ai_1_scheme_2: "प्रथम स्नातक योजना",
        chat_user_2: "मैं आवेदन कैसे करूँ?",
        chat_ai_2_text: "मैं अभी मदद कर सकता हूँ। बस अपना आय प्रमाण पत्र अपलोड करें।",
        chat_ai_2_status: "आवेदन प्रगति पर है...",
        liveDemo: "लाइव डेमो",
        step1_title: "1. अपना प्रोफ़ाइल बनाएं",
        step1_desc: "अपने बारे में बताएं। आयु, स्थान, पेशा। खोज शुरू करने के लिए हमें बस इतना ही चाहिए।",
        step2_title: "2. AI द्वारा सर्वोत्तम मैच",
        step2_desc: "हमारा इंजन हजारों सरकारी दस्तावेजों को स्कैन करके आपके लिए एकदम सही योजनाएं ढूंढता है।",
        step3_title: "3. आवेदन और ट्रैक करें",
        step3_desc: "हम कागजी कार्रवाई में आपका मार्गदर्शन करते हैं और पैसे बैंक में आने तक आपको अपडेट रखते हैं।",
        cta_title: "अपना हक पाने के लिए तैयार?",
        cta_desc: "उन हजारों नागरिकों में शामिल हों जिन्होंने पॉलिसीपाल का उपयोग करके अपने सरकारी लाभों को अनलॉक किया है।",
        cta_button: "मुफ्त चेक शुरू करें",
        footer_desc: "भारत के प्रत्येक नागरिक के लिए सरकारी योजनाओं को सुलभ, पारदर्शी और आसान बनाना।",
        footer_col1: "प्लेटफ़ॉर्म",
        footer_col2: "संसाधन",
        footer_col3: "कानूनी",
        // New Keys
        marquee_title: "सरकारी निकायों द्वारा विश्वसनीय",
        bento_1_title: "स्मार्ट AI चयन",
        bento_1_desc: "500+ योजनाओं का विश्लेषण करता है।",
        bento_2_title: "बहुभाषी",
        bento_2_desc: "4+ भारतीय भाषाओं में उपलब्ध।",
        bento_3_title: "सुरक्षित लॉकर",
        bento_3_desc: "दस्तावेजों के लिए बैंक-ग्रेड सुरक्षा।",
        bento_4_title: "रीयल-टाइम ट्रैकिंग",
        bento_4_desc: "सीधे एसएमएस और व्हाट्सएप पर अपडेट।",
        testimonials_title: "सफलता की कहानियां",
        home: "होम",
        chat: "चैट",
        saved: "सेव्ड",
        profile: "प्रोफ़ाइल",
        findSchemes: "योजनाएं खोजें",
        uploadDocuments: "दस्तावेज़",
        savedSchemes: "सेव्ड योजनाएं",
        search: "योजनाएं खोजें...",
        greeting: "स्वागत है",
        send: "भेजें",
        typeMessage: "संदेश लिखें...",
        settings: "सेटिंग्स",
        logout: "लॉगआउट",
        notifications: "सूचनाएं",
        viewDetails: "विवरण देखें",
        save: "सेव करें",
        apply: "आवेदन करें",
        documents: "दस्तावेज़"
    },
    te: {
        appName: "పాలసీపాల్",
        tagline: "మీ కోసం ప్రభుత్వ పథకాలు",
        getStarted: "ప్రారంభించండి",
        login: "లాగిన్",
        signup: "సైనప్",
        watchDemo: "డెమో చూడండి",
        heroBadge: "AI- ఆధారిత స్కీమ్ ఫైండర్",
        heroTitle: "ప్రభుత్వ ప్రయోజనాలను పొందండి",
        heroTitleHighlight: "తక్షణమే",
        heroDesc: "గందరగోళం వద్దు. మా AI వేలాది పాలసీలను చదివి, మీకు అర్హత ఉన్నవాటిని సెకన్లలో, మీ భాషలో కనుగొంటుంది.",
        stats_schemes_value: "500+",
        stats_schemes_label: "పథకాలు",
        stats_citizens_value: "10 లక్షలు+",
        stats_citizens_label: "పౌరులు",
        stats_success_value: "98%",
        stats_success_label: "విజయ శాతం",
        stats_states_value: "28",
        stats_states_label: "రాష్ట్రాలు",
        chat_user_1: "నేను తమిళనాడు నుండి ఫైనల్ ఇయర్ ఇంజనీరింగ్ విద్యార్థిని. ఏదైనా ఉపకారవేతనం ఉందా?",
        chat_ai_1_intro: "అవును! మీ ప్రొఫైల్ ఆధారంగా, మీరు వీటికి అర్హులు:",
        chat_ai_1_scheme_1: "పోస్ట్ మెట్రిక్ స్కాలర్‌షిప్ (100% ఫీజు)",
        chat_ai_1_scheme_2: "మొదటి గ్రాడ్యుయేట్ పథకం",
        chat_user_2: "నేను ఎలా దరఖాస్తు చేయాలి?",
        chat_ai_2_text: "నేను ఇప్పుడే సహాయం చేయగలను. మీ ఆదాయ ధృవీకరణ పత్రాన్ని అప్‌లోడ్ చేయండి.",
        chat_ai_2_status: "దరఖాస్తు పురోగతిలో ఉంది...",
        liveDemo: "లైవ్ డెమో",
        step1_title: "1. మీ ప్రొఫైల్‌ను సృష్టించండి",
        step1_desc: "మీ గురించి కొంచెం చెప్పండి. వయస్సు, స్థానం, వృత్తి. వెతకడం ప్రారంభించడానికి మాకు కావలసింది అంతే.",
        step2_title: "2. AI ఉత్తమ ఎంపికలను కనుగొంటుంది",
        step2_desc: "మా ఇంజిన్ వేలకొద్దీ ప్రభుత్వ పత్రాలను స్కాన్ చేసి మీకు సరిగ్గా సరిపోయే వాటిని కనుగొంటుంది.",
        step3_title: "3. దరఖాస్తు & ట్రాక్",
        step3_desc: "డబ్బు బ్యాంకుకు చేరే వరకు దరఖాస్తు స్థితి మరియు పత్రాల విషయంలో మేము మీకు మార్గనిర్దేశం చేస్తాము.",
        cta_title: "మీకు దక్కాల్సిన దాన్ని పొందడానికి సిద్ధమా?",
        cta_desc: "పాలసీపాల్‌ని ఉపయోగించి ఇప్పటికే తమ ప్రభుత్వ ప్రయోజనాలను పొందిన వేలాది మంది పౌరులతో చేరండి.",
        cta_button: "ఉచిత తనిఖీని ప్రారంభించండి",
        footer_desc: "భారతదేశంలోని ప్రతి పౌరుడికి ప్రభుత్వ పథకాలను అందుబాటులో, పారదర్శకంగా మరియు సులభంగా తీసుకురావడం.",
        footer_col1: "ప్లాట్‌ఫారమ్",
        footer_col2: "వనరులు",
        footer_col3: "చట్టపరమైన",
        // New Keys
        marquee_title: "ప్రభుత్వ సంస్థల ద్వారా విశ్వసించబడింది",
        bento_1_title: "స్మార్ట్ AI మ్యాచింగ్",
        bento_1_desc: "500+ పథకాలను విశ్లేషించి మీకు సరైనదాన్ని కనుగొంటుంది.",
        bento_2_title: "బహుభాషా",
        bento_2_desc: "4+ భాషల్లో అందుబాటులో ఉంది.",
        bento_3_title: "సురక్షిత లాకర్",
        bento_3_desc: "పత్రాల కోసం బ్యాంక్-స్థాయి భద్రత.",
        bento_4_title: "రియల్ టైమ్ ట్రాకింగ్",
        bento_4_desc: "ఎస్ఎంఎస్ మరియు వాట్సాప్ ద్వారా అప్‌డేట్స్.",
        testimonials_title: "విజయ గాథలు",
        home: "హోమ్",
        chat: "చాట్",
        saved: "సేవ్డ్",
        profile: "ప్రొఫైల్",
        findSchemes: "పథకాలు",
        uploadDocuments: "పత్రాలు",
        savedSchemes: "సేవ్ చేసిన",
        search: "పథకాలు వెతకండి...",
        greeting: "స్వాగతం",
        send: "పంపు",
        typeMessage: "సందేశం...",
        settings: "సెట్టింగ్స్",
        logout: "లాగౌట్",
        notifications: "నోటిఫికేషన్లు",
        viewDetails: "వివరాలు",
        save: "సేవ్",
        apply: "దరఖాస్తు",
        documents: "పత్రాలు"
    }
};
function useTranslation() {
    const { language } = useAppContext();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key)=>translations[language]?.[key] || translations.en[key] || key, [
        language
    ]);
}
const defaultUser = {
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "priya@example.com",
    age: "28",
    gender: "Female",
    occupation: "Student",
    income: "Below 2.5 Lakhs",
    state: "Tamil Nadu",
    education: "Graduate",
    category: "OBC"
};
const defaultNotifications = [
    {
        id: "1",
        title: "Deadline Alert",
        message: "PM Scholarship deadline is in 3 days",
        time: "2 hours ago",
        read: false
    },
    {
        id: "2",
        title: "Document Missing",
        message: "Income certificate needed for PMAY",
        time: "1 day ago",
        read: false
    },
    {
        id: "3",
        title: "Application Update",
        message: "Your Mudra Loan application is approved!",
        time: "2 days ago",
        read: true
    }
];
const defaultSavedSchemes = [
    {
        id: "1",
        name: "PM Kisan Samman Nidhi",
        description: "Financial support of Rs.6000 per year for farmers",
        eligibility: "Land-owning farmer families",
        status: "applied"
    },
    {
        id: "2",
        name: "Pradhan Mantri Awas Yojana",
        description: "Housing assistance for economically weaker sections",
        eligibility: "Income below 3 Lakhs",
        status: "saved"
    }
];
const defaultDocuments = [
    {
        id: "1",
        name: "Aadhaar Card.pdf",
        type: "Identity",
        status: "verified"
    },
    {
        id: "2",
        name: "Income Certificate.pdf",
        type: "Income Proof",
        status: "processing"
    }
];
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AppProvider({ children }) {
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("en");
    const [isLoggedIn, setIsLoggedIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultUser);
    const [savedSchemes, setSavedSchemes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultSavedSchemes);
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultNotifications);
    const [documents, setDocuments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(defaultDocuments);
    const [chatMessages, setChatMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("landing");
    const addSavedScheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((s)=>{
        setSavedSchemes((prev)=>[
                ...prev,
                s
            ]);
    }, []);
    const removeSavedScheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setSavedSchemes((prev)=>prev.filter((s)=>s.id !== id));
    }, []);
    const markNotificationRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setNotifications((prev)=>prev.map((n)=>n.id === id ? {
                    ...n,
                    read: true
                } : n));
    }, []);
    const addDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((d)=>{
        setDocuments((prev)=>[
                ...prev,
                d
            ]);
    }, []);
    const addChatMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((m)=>{
        setChatMessages((prev)=>[
                ...prev,
                m
            ]);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
        value: {
            language,
            setLanguage,
            isLoggedIn,
            setIsLoggedIn,
            user,
            setUser,
            savedSchemes,
            setSavedSchemes,
            addSavedScheme,
            removeSavedScheme,
            notifications,
            setNotifications,
            markNotificationRead,
            documents,
            setDocuments,
            addDocument,
            chatMessages,
            setChatMessages,
            addChatMessage,
            currentPage,
            setCurrentPage
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/frontend/lib/app-context.tsx",
        lineNumber: 429,
        columnNumber: 5
    }, this);
}
function useAppContext() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!context) throw new Error("useAppContext must be used within AppProvider");
    return context;
}
}),
"[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__00aa1b74._.js.map