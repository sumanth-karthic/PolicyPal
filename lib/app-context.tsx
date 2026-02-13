"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type Language = "en" | "ta" | "hi" | "te"

export interface UserProfile {
  name: string
  phone: string
  email: string
  age: string
  gender: string
  occupation: string
  income: string
  state: string
  education: string
  category: string
}

export interface SavedScheme {
  id: string
  name: string
  description: string
  eligibility: string
  status: "saved" | "applied" | "approved" | "rejected"
}

export interface Notification {
  id: string
  title: string
  message: string
  time: string
  read: boolean
}

export interface UploadedDocument {
  id: string
  name: string
  type: string
  status: "uploaded" | "processing" | "verified"
}

export interface ChatMessage {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
}

interface AppContextType {
  language: Language
  setLanguage: (lang: Language) => void
  isLoggedIn: boolean
  setIsLoggedIn: (v: boolean) => void
  user: UserProfile
  setUser: (u: UserProfile) => void
  savedSchemes: SavedScheme[]
  setSavedSchemes: (s: SavedScheme[]) => void
  addSavedScheme: (s: SavedScheme) => void
  removeSavedScheme: (id: string) => void
  notifications: Notification[]
  setNotifications: (n: Notification[]) => void
  markNotificationRead: (id: string) => void
  documents: UploadedDocument[]
  setDocuments: (d: UploadedDocument[]) => void
  addDocument: (d: UploadedDocument) => void
  chatMessages: ChatMessage[]
  setChatMessages: (m: ChatMessage[]) => void
  addChatMessage: (m: ChatMessage) => void
  currentPage: string
  setCurrentPage: (p: string) => void
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    appName: "LocalGov AI Helper",
    tagline: "Find government schemes made for you",
    getStarted: "Get Started",
    login: "Login",
    signup: "Sign Up",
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
    documents: "Documents",
  },
  ta: {
    appName: "LocalGov AI",
    tagline: "உங்களுக்கான அரசு திட்டங்கள்",
    getStarted: "தொடங்கு",
    login: "உள்நுழை",
    signup: "பதிவு",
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
    documents: "ஆவணங்கள்",
  },
  hi: {
    appName: "LocalGov AI",
    tagline: "आपके लिए सरकारी योजनाएं खोजें",
    getStarted: "शुरू करें",
    login: "लॉगिन",
    signup: "साइनअप",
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
    documents: "दस्तावेज़",
  },
  te: {
    appName: "LocalGov AI",
    tagline: "మీ కోసం ప్రభుత్వ పథకాలు",
    getStarted: "ప్రారంభించండి",
    login: "లాగిన్",
    signup: "సైనప్",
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
    documents: "పత్రాలు",
  },
}

export function useTranslation() {
  const { language } = useAppContext()
  return useCallback(
    (key: string) => translations[language]?.[key] || translations.en[key] || key,
    [language]
  )
}

const defaultUser: UserProfile = {
  name: "Priya Sharma",
  phone: "+91 98765 43210",
  email: "priya@example.com",
  age: "28",
  gender: "Female",
  occupation: "Student",
  income: "Below 2.5 Lakhs",
  state: "Tamil Nadu",
  education: "Graduate",
  category: "OBC",
}

const defaultNotifications: Notification[] = [
  { id: "1", title: "Deadline Alert", message: "PM Scholarship deadline is in 3 days", time: "2 hours ago", read: false },
  { id: "2", title: "Document Missing", message: "Income certificate needed for PMAY", time: "1 day ago", read: false },
  { id: "3", title: "Application Update", message: "Your Mudra Loan application is approved!", time: "2 days ago", read: true },
]

const defaultSavedSchemes: SavedScheme[] = [
  { id: "1", name: "PM Kisan Samman Nidhi", description: "Financial support of Rs.6000 per year for farmers", eligibility: "Land-owning farmer families", status: "applied" },
  { id: "2", name: "Pradhan Mantri Awas Yojana", description: "Housing assistance for economically weaker sections", eligibility: "Income below 3 Lakhs", status: "saved" },
]

const defaultDocuments: UploadedDocument[] = [
  { id: "1", name: "Aadhaar Card.pdf", type: "Identity", status: "verified" },
  { id: "2", name: "Income Certificate.pdf", type: "Income Proof", status: "processing" },
]

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<UserProfile>(defaultUser)
  const [savedSchemes, setSavedSchemes] = useState<SavedScheme[]>(defaultSavedSchemes)
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications)
  const [documents, setDocuments] = useState<UploadedDocument[]>(defaultDocuments)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [currentPage, setCurrentPage] = useState("landing")

  const addSavedScheme = useCallback((s: SavedScheme) => {
    setSavedSchemes((prev) => [...prev, s])
  }, [])

  const removeSavedScheme = useCallback((id: string) => {
    setSavedSchemes((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const addDocument = useCallback((d: UploadedDocument) => {
    setDocuments((prev) => [...prev, d])
  }, [])

  const addChatMessage = useCallback((m: ChatMessage) => {
    setChatMessages((prev) => [...prev, m])
  }, [])

  return (
    <AppContext.Provider
      value={{
        language, setLanguage,
        isLoggedIn, setIsLoggedIn,
        user, setUser,
        savedSchemes, setSavedSchemes, addSavedScheme, removeSavedScheme,
        notifications, setNotifications, markNotificationRead,
        documents, setDocuments, addDocument,
        chatMessages, setChatMessages, addChatMessage,
        currentPage, setCurrentPage,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useAppContext must be used within AppProvider")
  return context
}
