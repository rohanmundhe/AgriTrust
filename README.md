# AgriTrust (HackNova) 🚜🌾

AgriTrust is a comprehensive full-stack platform designed to revolutionize the agricultural supply chain by building trust through technology. It connects farmers directly with buyers, ensuring fair prices, quality assurance via AI grading, and complete transparency through traceability.

**Note:** This project connects a React frontend with a Node.js/Express backend and uses Supabase for its database and authentication.

## 🌟 Key Features

*   **Direct Marketplace:** Farmers can list produce directly; buyers can purchase without middlemen.
*   **AI Quality Grading:** Automated quality assessment for crops (Grade, Freshness, Variety) using Gemini AI image analysis.
*   **Smart Insights:** Real-time market trends, demand forecasting, and AI-driven crop suggestions for farmers.
*   **AI Farm Assistant:** Integrated chatbot assistant to help farmers with immediate queries using context-aware AI.
*   **Traceability:** End-to-end tracking of produce history to ensure authenticity.
*   **Secure Authentication:** Role-based access (Farmer/Buyer) powered by Supabase Auth and JWT.

## 🛠️ Technology Stack

### Frontend
*   **Framework:** React.js (Vite)
*   **Styling:** Tailwind CSS, Lucide React (Icons)
*   **State Management:** React Context API
*   **Routing:** React Router DOM

### Backend
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** Supabase (PostgreSQL)
*   **Authentication:** Supabase Auth & JWT
*   **AI Integration:** Google Gemini AI, OpenAI
*   **Storage:** Cloudinary (Image Hosting)

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
*   Node.js (v18 or higher)
*   npm (v9 or higher)
*   Supabase Account & Project
*   Cloudinary Account
*   Gemini/OpenAI API Keys

### Environmental Setup

You need to configure `.env` files for both Client and Server.

**Server (.env)**
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
```

**Client (.env)**
```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd HackNova
    ```

2.  **Install Application Dependencies:**
    
    *Open two separate terminal instances.*

    **Terminal 1 (Server):**
    ```bash
    cd server
    npm install
    npm run dev
    ```

    **Terminal 2 (Client):**
    ```bash
    cd client
    npm install
    npm run dev
    ```

3.  **Run the Application:**
    The client will typically run at `http://localhost:5173` and the server at `http://localhost:5000`.

## 📂 Project Structure

```
HackNova/
├── client/                 # Frontend React Application
│   ├── src/
│   │   ├── components/     # Reusable UI Components
│   │   ├── context/        # Auth & State Contexts
│   │   ├── pages/          # Main Application Views
│   │   ├── services/       # API Services (Axios)
│   │   └── App.jsx         # Main App Component
├── server/                 # Backend Node.js Application
│   ├── controllers/        # Request Handlers (if separated)
│   ├── routes/             # API Endpoints (Auth, Farmer, Buyer)
│   ├── index.js            # Server Entry Point
└── README.md
```

## 🛡️ License

This project is created for **HackNova 2026** and is open-source.
