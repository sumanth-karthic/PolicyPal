(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontend/lib/app-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProvider",
    ()=>AppProvider,
    "useAppContext",
    ()=>useAppContext,
    "useTranslation",
    ()=>useTranslation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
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
    _s();
    const { language } = useAppContext();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTranslation.useCallback": (key)=>translations[language]?.[key] || translations.en[key] || key
    }["useTranslation.useCallback"], [
        language
    ]);
}
_s(useTranslation, "r4YxWh1VukTdNE5yK5BJZDGH3qA=", false, function() {
    return [
        useAppContext
    ];
});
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
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AppProvider({ children }) {
    _s1();
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    const [isLoggedIn, setIsLoggedIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultUser);
    const [savedSchemes, setSavedSchemes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultSavedSchemes);
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultNotifications);
    const [documents, setDocuments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultDocuments);
    const [chatMessages, setChatMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const addSavedScheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[addSavedScheme]": (s)=>{
            setSavedSchemes({
                "AppProvider.useCallback[addSavedScheme]": (prev)=>[
                        ...prev,
                        s
                    ]
            }["AppProvider.useCallback[addSavedScheme]"]);
        }
    }["AppProvider.useCallback[addSavedScheme]"], []);
    const removeSavedScheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[removeSavedScheme]": (id)=>{
            setSavedSchemes({
                "AppProvider.useCallback[removeSavedScheme]": (prev)=>prev.filter({
                        "AppProvider.useCallback[removeSavedScheme]": (s)=>s.id !== id
                    }["AppProvider.useCallback[removeSavedScheme]"])
            }["AppProvider.useCallback[removeSavedScheme]"]);
        }
    }["AppProvider.useCallback[removeSavedScheme]"], []);
    const markNotificationRead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[markNotificationRead]": (id)=>{
            setNotifications({
                "AppProvider.useCallback[markNotificationRead]": (prev)=>prev.map({
                        "AppProvider.useCallback[markNotificationRead]": (n)=>n.id === id ? {
                                ...n,
                                read: true
                            } : n
                    }["AppProvider.useCallback[markNotificationRead]"])
            }["AppProvider.useCallback[markNotificationRead]"]);
        }
    }["AppProvider.useCallback[markNotificationRead]"], []);
    const addDocument = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[addDocument]": (d)=>{
            setDocuments({
                "AppProvider.useCallback[addDocument]": (prev)=>[
                        ...prev,
                        d
                    ]
            }["AppProvider.useCallback[addDocument]"]);
        }
    }["AppProvider.useCallback[addDocument]"], []);
    const addChatMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProvider.useCallback[addChatMessage]": (m)=>{
            setChatMessages({
                "AppProvider.useCallback[addChatMessage]": (prev)=>[
                        ...prev,
                        m
                    ]
            }["AppProvider.useCallback[addChatMessage]"]);
        }
    }["AppProvider.useCallback[addChatMessage]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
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
_s1(AppProvider, "OyJLF6DEH8FcJ0VRtJ1rz7Hwjq4=");
_c = AppProvider;
function useAppContext() {
    _s2();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!context) throw new Error("useAppContext must be used within AppProvider");
    return context;
}
_s2(useAppContext, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AppProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_react$2d$dom$40$19$2e$2$2e$4_react$40$19$2e$2$2e$4_$5f$react$40$19$2e$2$2e$4$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/frontend/node_modules/.pnpm/next@16.1.6_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=frontend_663f6a8d._.js.map