# 🌍 WanderGenie - AI-Powered Travel Planner

WanderGenie is a modern, full-stack web application that leverages the power of **Google Gemini AI** to generate highly personalized, day-by-day travel itineraries. Built with the MERN stack, it features a sleek, premium dark-mode UI with glassmorphism effects, ensuring a seamless user experience from authentication to trip planning.

## ✨ Key Features

- **🧠 AI Itinerary Generation:** Utilizes the latest Google Gemini API (`gemini-1.5-flash`) to craft dynamic travel plans based on destination, duration, budget, and traveler count.
- **🔐 Secure Authentication:** Robust user registration and login system using JSON Web Tokens (JWT) and Bcrypt password hashing.
- **🎨 Premium UI/UX:** A futuristic, responsive dark theme built with Tailwind CSS, featuring glassmorphism, animated glows, and interactive timelines.
- **🔔 Real-time Notifications:** Integrated `react-toastify` for elegant, non-intrusive user feedback.
- **💾 Persistent Storage:** User profiles and generated travel plans are securely stored and linked in a MongoDB database.

## 🛠️ Technology Stack

**Frontend:**
- React 18 (Bootstrapped with Vite)
- Tailwind CSS (For styling and animations)
- React Router DOM v6 (For protected routing and layouts)
- React Toastify (For notifications)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose (ODM)
- Google GenAI SDK (`@google/genai`)
- JSON Web Token (JWT) & Bcrypt.js

## 📁 Project Structure

```text
WanderGenie/
├── client/                 # Frontend React Application
│   ├── src/
│   │   ├── components/     # Reusable UI & Layouts (Navbar, Footer)
│   │   ├── pages/          # Page Components (Generator, Login, Register)
│   │   ├── App.jsx         # Main Router & Layout Configuration
│   │   └── index.css       # Global Tailwind Styles
│   └── package.json
│
└── server/                 # Backend Node.js Application
    ├── config/             # Database Connection setup
    ├── controllers/        # Business Logic (Auth & Itinerary)
    ├── middleware/         # JWT Verification (protectRoute)
    ├── model/              # Mongoose Schemas (User, Itinerary)
    ├── routes/             # Express API Routes
    ├── app.js              # Express App Setup & CORS
    └── server.js           # Server Entry Point