# design.md

## System Architecture Overview

The system follows a layered architecture:

User Layer
Presentation Layer
Application Layer
Processing Layer
Data Layer

---

## High-Level Architecture Flow

User
→ Frontend (React / Next.js)
→ Backend API (FastAPI)
→ Eligibility Engine
→ AI Explanation Layer
→ Database
→ Notification Service

---

## Layer-wise Design

### 1. User Layer

Components:

* Mobile browser
* Desktop browser

Responsibilities:

* Input queries
* View results

---

### 2. Presentation Layer (Frontend)

Technologies:

* React / Next.js
* Tailwind CSS

Modules:

* Landing Page
* Login & Signup
* Dashboard
* Chat Interface
* Scheme Results
* Scheme Details
* Profile Page
* Notifications

Responsibilities:

* Collect user input
* Display responses
* Handle navigation

---

### 3. Application Layer (Backend)

Technologies:

* FastAPI (Python)

Modules:

* Authentication
* Profile Builder
* Scheme Retrieval
* Notification Scheduler

Responsibilities:

* Process requests
* Manage APIs
* Coordinate services

---

### 4. Processing Layer

Components:

Eligibility Engine

* Rule-based filtering
* Match schemes

AI Layer

* Explanation generation
* Translation

OCR Module (Optional)

* Document text extraction

Responsibilities:

* Analyze data
* Generate responses

---

### 5. Data Layer

Technologies:

* PostgreSQL
* File Storage (Local or Cloud)

Tables:
Users
Profiles
Schemes
Eligibility Rules
Saved Schemes
Notifications

Responsibilities:

* Store structured data
* Retrieve scheme data

---

## UI Design Principles

* Mobile-first design
* Large buttons and readable fonts
* Minimal text
* Clear navigation
* High contrast colors

---

## Navigation Flow

Landing Page
→ Signup/Login
→ Dashboard
→ Chat
→ Scheme Results
→ Scheme Details
→ Save or Track

---

## Security Design

* OTP authentication
* Input validation
* Secure API endpoints

---

## Future Enhancements

* Voice interaction
* OCR-based document verification
* Government API integration
* Application tracking integration
