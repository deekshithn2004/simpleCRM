Simple CRM
A lightweight CRM web application built with React, Firebase, and TailwindCSS.

Features
🔐 Authentication: Email/password signup and login
👥 Customer Management: Add, edit, and manage customers
📝 Interaction Tracking: Log calls, emails, and meetings
⏰ Follow-up Reminders: Set and track follow-up dates
🔍 Search: Find customers by name or email
📊 Dashboard: Overview of customers and upcoming follow-ups
Tech Stack
Frontend: React 18 + Vite
Backend: Firebase (Authentication & Firestore)
Styling: TailwindCSS
State Management: React Query + Context API
Routing: React Router DOM
Quick Start
1. Install Dependencies
npm install
2. Firebase Setup
Go to Firebase Console
Create a new project
Enable Authentication (Email/Password)
Create a Firestore database
Copy your Firebase configuration
3. Configure Firebase
Update src/services/firebase.js with your Firebase config:

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
4. Run the Application
npm run dev
Open http://localhost:5173 in your browser.

Usage
Sign up for a new account
Login with your credentials
Add customers from the Customers page
Track interactions on customer detail pages
Set follow-up dates for reminders
View dashboard for overview and upcoming follow-ups
Database Structure
Customers Collection
{
  user_id: string,
  name: string,
  email: string,
  phone: string (optional),
  company: string (optional),
  status: "Lead" | "Contacted" | "Converted" | "Lost",
  follow_up_date: string (optional, ISO date),
  created_at: string (ISO timestamp)
}
Interactions Collection
{
  customer_id: string,
  note: string,
  type: "call" | "email" | "meeting",
  created_at: string (ISO timestamp)
}
Project Structure
src/
├── components/          # Reusable components
│   ├── ProtectedRoute.js
│   └── Sidebar.js
├── context/            # React Context
│   └── AuthContext.js
├── pages/              # Page components
│   ├── Dashboard.js
│   ├── Customers.js
│   ├── CustomerDetail.js
│   ├── Login.js
│   └── Signup.js
├── services/           # Firebase services
│   ├── firebase.js
│   ├── customerService.js
│   └── interactionService.js
├── app.jsx            # Main app with routing
├── main.jsx           # Entry point
└── index.css          # TailwindCSS styles
Build for Production
npm run build


DEMO video link : https://drive.google.com/file/d/1nrgzP7GUoob1LAvsbzOnIewd5wQJBZys/view?usp=sharing
