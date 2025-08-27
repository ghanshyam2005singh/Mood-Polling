# Mood Polling

A real-time mood tracking and AI insights dashboard built with React, Vite, TailwindCSS, Recharts, and Socket.IO.

---

## Features
- Submit daily mood (Happy, Sad, Excited, Stressed, etc.)
- Live dashboard showing overall mood distribution
- Real-time updates via WebSockets
- AI-powered suggestions (via Gemini API)

---

## Tech Stack
- **React** - Frontend framework
- **TailwindCSS** - Styling
- **Recharts** - Charts & visualizations
- **Socket.IO Client** - Real-time communication
- **Axios** - API calls to backend

---

## Getting Started

### 1. Clone Repository
```bash
git clone <repo-url>
cd mood-ai-frontend
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env` file:

```
BACKEND_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

---

## Project Structure

```
src/
├── components/       # UI Components
├── pages/            # Pages (MoodForm, Dashboard)
├── App.tsx           # Main App component
└── main.tsx          # Entry point
```

---

## Build for Production

```bash
npm run build
npm run preview
```