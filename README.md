# PolicyPal - AI-Powered Government Scheme Finder

PolicyPal is a modern, AI-driven platform designed to bridge the gap between citizens and government benefits. It simplifies the discovery and application process for government schemes through an intuitive, multi-lingual interface and an intelligent AI assistant.

![PolicyPal Hero](https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80)

## 🚀 Key Features

*   **AI-Powered Matching**: Intelligent analysis of user profiles to recommend the most relevant schemes.
*   **Conversational AI Assistant**: A context-aware chatbot that answers queries about eligibility and application procedures in natural language.
*   **Multi-Lingual Support**: Fully localized interface supporting English, Tamil, Hindi, and Telugu.
*   **Smart Bento Grid UI**: A visually rich, responsive layout for easy navigation of key features.
*   **Real-time Tracking**: Visual timeline to track the status of applications.
*   **Secure Document Vault**: Digital locker for storing and verifying required documents.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **State Management**: React Context API
*   **Language**: TypeScript

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   Node.js 18+
*   pnpm (recommended) or npm/yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/policypal.git
    cd policypal
    ```

2.  **Install dependencies**
    ```bash
    cd frontend
    pnpm install
    ```

3.  **Run the development server**
    ```bash
    pnpm dev
    ```

4.  **Open the app**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
d:\UserData\Desktop\PolicyPal
├── frontend/                 # Frontend application code
│   ├── app/                  # Next.js App Router pages
│   ├── components/           # Reusable UI components
│   │   ├── landing-page.tsx  # Main Landing Page
│   │   ├── dashboard.tsx     # User Dashboard
│   │   ├── scheme-pages.tsx  # Scheme Explorer & Details
│   │   └── ...
│   ├── lib/                  # Utilities and Context
│   └── public/               # Static assets
├── package.json              # Project dependencies
└── README.md                 # Project documentation
```

## 🎨 Design System

The UI follows a **"High-End Glass & Bento"** aesthetic:
*   **Glassmorphism**: Translucent cards with background blurs for depth.
*   **Bento Grids**: Dense, grid-based layouts for efficient information display.
*   **Micro-interactions**: Subtle animations on hover, focus, and state changes.
*   **Smooth Motion**: Fluid transitions between pages and elements.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
