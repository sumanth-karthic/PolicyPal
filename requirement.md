# requirement.md

## Project Title

LocalGov AI Helper – Multilingual AI Assistant for Citizens

## Problem Statement

Many citizens are unaware of available government schemes or struggle to understand eligibility, required documents, and application procedures due to language barriers, complex terminology, and low digital literacy. This leads to missed opportunities and dependence on middlemen.

## Objective

To build a multilingual AI-powered assistant that helps citizens:

* Discover relevant government schemes
* Understand eligibility criteria
* Get document guidance
* Receive reminders and status updates
* Interact in simple language via text or voice

## Functional Requirements

### User Authentication

* User registration (Name, Phone, Password)
* OTP verification
* Login and logout
* Profile creation and update

### User Profile Module

* Collect:

  * Age
  * Occupation
  * Income range
  * State
  * Education level
  * Category (optional)

### Chat Assistant

* Text-based interaction
* Voice input (optional for MVP)
* Guided questions
* Suggested queries

### Scheme Matching

* Match schemes based on:

  * Age
  * Income
  * State
  * Occupation
* Display:

  * Eligible schemes
  * Reasons for eligibility

### Scheme Details

* Description
* Eligibility checklist
* Required documents
* Steps to apply
* Official links

### Document Upload

* Upload certificates or documents
* Show upload status

### Notifications

* Deadline reminders
* Missing document alerts
* Application status updates

### Saved Schemes

* Save and view schemes
* Remove saved schemes

---

## Non-Functional Requirements

Performance:

* Pages load within 3 seconds
* Responsive UI

Usability:

* Mobile-friendly design
* Simple UI for low-literacy users

Security:

* OTP authentication
* Secure data handling

Scalability:

* Ability to add new schemes easily

---

## Target Users

* Students
* Farmers
* Job seekers
* Rural citizens
* Low digital literacy users

---

## Assumptions

* Users have internet access
* Scheme data is stored in structured format
* AI used only for explanation and translation
