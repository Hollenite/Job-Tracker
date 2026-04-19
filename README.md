# Job Tracker

A clean React-based job application tracker for managing applications, tracking progress, and viewing simple analytics in one place.

## Live Demo

[View Project](https://job-tracker-iota-eight.vercel.app)

## Features

- Add, edit, and delete job applications
- Track application status across stages:
  - Applied
  - Interviewing
  - Offer
  - Rejected
- Search applications by company or role
- Filter by status, platform, and work mode
- Sort by newest, oldest, company, or salary
- Bookmark important applications
- Visual analytics dashboard with charts
- Local storage persistence
- Placeholder starter data for first-time use

## Tech Stack

- **React**
- **Vite**
- **React Router DOM**
- **React Hook Form**
- **Yup**
- **React Toastify**
- **Recharts**
- **Axios**
- **date-fns**

## Project Structure

```bash
src/
├── components/
│   ├── Charts.jsx
│   ├── Filters.jsx
│   ├── JobCard.jsx
│   ├── Navbar.jsx
│   └── SearchBar.jsx
├── context/
│   └── ApplicationContext.jsx
├── hooks/
│   ├── useApplications.js
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── pages/
│   ├── AddApplication.jsx
│   ├── Analytics.jsx
│   ├── Applications.jsx
│   └── Dashboard.jsx
├── services/
│   └── api.js
├── utils/
│   └── helpers.js
├── App.jsx
└── main.jsx
