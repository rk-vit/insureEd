# InsureEd – Student Micro-Insurance Platform

InsureEd is a **Progressive Web App (PWA)** prototype designed for students to learn about and enroll in **micro-insurance plans** in a fun, engaging way.  
It combines **education, gamification, blockchain-backed claims, and student-focused insurance categories** into one lightweight platform.  

---

## 🚀 Features

### Authentication
- Secure Login/Signup (Email/Google OAuth)

### Insurance Hub (Main Dashboard)
- 📘 Arrear Insurance – claim if a student fails a subject  
- 💊 Small Health Cover – covers fever, cold, food poisoning, sprains  
- 🎧 Lost/Damaged Items Insurance – gadgets, books, bicycles  
- 🏥 Emergency Fund Insurance – instant payout for urgent needs  
- 📱 ID Card / Canteen Wallet Cover – replacement/refill if lost  
- 🚀 More Coming Soon – placeholder for future products  

### Learning Hub
- Basics of insurance explained simply  
- Interactive quiz (react-quiz-component)  
- Fun animations & gamified badges  

### Chatbot Assistant
- Answers FAQs  
- Guides users through enrollment & claims  

### Claims Flow
- One-click “Claim Now” for each plan  
- Upload proof (arrear result, bill, lost item photo)  
- Step progress: Uploaded → Verified → Paid  
- Blockchain smart contracts ensure transparent, tamper-proof claim records  

### Referral Program
- Invite a friend with unique code/link  
- Track referrals in dashboard  
- Earn rewards (points, coupons, badges)  

---

## 🏗️ Architecture

![Architecture Diagram](./architecture.png)

- **Frontend**: React + Tailwind PWA  
- **Backend**: json-server mock API  
- **Blockchain**: Smart contracts for claims verification  
- **Storage**: User data & claim records (JSON/DB)  
- **Offline Support**: Workbox service workers  

---

## ⚙️ Tech Stack
- React + Tailwind CSS  
- PWA (Progressive Web App)  
- json-server (mock API)  
- Blockchain (for claims)  
- Workbox (offline support)  
- GitHub Actions (auto-deploy to GitHub Pages)  

---

## 📦 Quick Start Guide

1. **Clone the repository**  
   ```bash
   git clone https://github.com/your-username/insureed.git
   cd insureed
