# 🎓 Anyware Software (Fullstack Challenge)

This project is a **Full-Stack Web Application** that presents **student quizzes** and **announcements** for the current semester.

It was developed as part of the **Anyware Software Fullstack Challenge**.  
The application allows users to log in (without credentials), view dashboards with quizzes, announcements, schedules, books, courses, and performance data — all built with **React + Redux + Material UI** on the frontend, and **Node.js + Express + MongoDB (Mongoose)** on the backend.

---

##  Technologies Used

###  Frontend
-  **Vite + React (TypeScript)** — for fast and modern development.
-  **Redux Toolkit** — for global state management.
-  **Material UI (MUI)** — for responsive and elegant UI components.
-  **React Router DOM** — for routing.
-  **Emotion Styled Components** — for styling.
-  **i18n Preparation** — ready for future translation support.
-  **Jest + React Testing Library** — for unit and integration testing.
-  **Framer Motion (optional)** — for UI animations.

###  Backend
-  **Node.js + Express.js** — for API and routing.
-  **MongoDB + Mongoose** — for database and models.
-  **Nodemon** — to auto-restart the backend server on changes.
-  **dotenv + CORS** — for configuration and cross-origin setup.

---

##  Features

###  Authentication
- Simple **Login / Logout** button (no credentials required).
- Dashboard access protected by a **Higher Order Component (HOC)** → `requireAuth`.
- Non-logged-in users are automatically redirected to the home page.

###  Dashboard Sections
-  **Announcements** — view all announcements.
-  **Quizzes** — view subject, marks, and due date.
-  **Schedule** — displays class schedule.
-  **Courses** — card layout showing enrolled courses.
-  **Books** — list of books using MUI Cards.
-  **Performance** — student progress visualized with bars.

###  Design & Responsiveness
- 100% responsive for all screens.
- Sidebar links change background and text color on hover.
- Built using reusable and clean MUI components.
- Ready for dark/light mode.

---

##  Folder Structure

📁 anyware-task/
├── 📁 server/ # Backend (Node + Express + Mongoose)
│ ├── controllers/ # Business logic (CRUD)
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API endpoints (quiz & announcement)
│ ├── app.js # Express app configuration
│ └── server.js # Server entry (runs with nodemon)
│
├── 📁 client/ # Frontend (React + Vite + TypeScript)
│ ├── src/
│ │ ├── components/ # Reusable components
│ │ ├── pages/ # Dashboard pages
│ │ ├── redux/ # Store & slices
│ │ ├── hoc/requireAuth.tsx # Auth HOC
│ │ └── App.tsx # Main routes
│ └── package.json
│
├── README.md


---

## ⚡️ Setup & Run Instructions

### 🧰 Prerequisites
Make sure you have installed:
- **Node.js** ≥ 18  
- **MongoDB** (local or Atlas)

---

### ▶️ Backend Setup

```bash
cd server
npm install


Create .env file:

PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/anyware-challenge


Run backend server with nodemon:

npm run dev


The backend runs at:
👉 http://localhost:3000

API Endpoints
Method	Endpoint	Description
GET	/api/v1/announcement	Get all announcements
POST	/api/v1/announcement	Create new announcement
PUT	/api/v1/announcement/:id	Update announcement
DELETE	/api/v1/announcement/:id	Delete announcement
GET	/api/v1/quiz	Get all quizzes
POST	/api/v1/quiz	Create new quiz
PUT	/api/v1/quiz/:id	Update quiz
DELETE	/api/v1/quiz/:id	Delete quiz
💻 Frontend Setup
cd client
npm install
npm run dev


The frontend runs at:
👉 http://localhost:5173

Make sure the backend is running on port 3000 before starting the frontend.
