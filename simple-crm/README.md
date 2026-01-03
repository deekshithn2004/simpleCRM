# Simple CRM

A lightweight CRM web application built with React, Firebase, and TailwindCSS.

## Features

- 🔐 **Authentication**: Email/password signup and login
- 👥 **Customer Management**: Add, edit, and manage customers
- 📝 **Interaction Tracking**: Log calls, emails, and meetings
- ⏰ **Follow-up Reminders**: Set and track follow-up dates
- 🔍 **Search**: Find customers by name or email
- 📊 **Dashboard**: Overview of customers and upcoming follow-ups

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Firebase (Authentication & Firestore)
- **Styling**: TailwindCSS
- **State Management**: React Query + Context API
- **Routing**: React Router DOM

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Copy your Firebase configuration

### 3. Configure Firebase

Update `src/services/firebase.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

1. **Sign up** for a new account
2. **Login** with your credentials
3. **Add customers** from the Customers page
4. **Track interactions** on customer detail pages
5. **Set follow-up dates** for reminders
6. **View dashboard** for overview and upcoming follow-ups

## Database Structure

### Customers Collection
```javascript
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
```

### Interactions Collection
```javascript
{
  customer_id: string,
  note: string,
  type: "call" | "email" | "meeting",
  created_at: string (ISO timestamp)
}
```

## Project Structure

```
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
```

## Build for Production

```bash
npm run build
```

## License

MIT License
