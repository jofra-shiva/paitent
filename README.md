# DocBook - MERN Appointment Booking System

A premium, full-stack appointment booking system built with MongoDB, Express, React, and Node.js.

## Features

- **Role-Based Access**: Separate dashboards for Patients, Doctors, and Admins.
- **Doctor Discovery**: Search and filter doctors by specialization and availability.
- **Real-time Booking**: Instant appointment booking with conflict detection.
- **Doctor Management**: Doctors can set availability, manage appointments (Accept/Reject), and track earnings.
- **Admin Panel**: Manage user accounts and approve doctor profiles.
- **Modern UI**: Clean, responsive design using Tailwind CSS and Lucide icons.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Axios, Lucide React, React Toastify.
- **Backend**: Node.js, Express.js, JWT Authentication, Morgan.
- **Database**: MongoDB (via Mongoose).

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- MongoDB server running locally or a MongoDB Atlas URI.

### Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project folder.

2. **Backend Setup**:
   - Navigate to the `server` directory: `cd server`
   - Install dependencies: `npm install`
   - Create a `.env` file (one is already provided) and update `MONGODB_URI` if needed.
   - Start the server: `npm start` (or `node index.js`)

3. **Frontend Setup**:
   - Navigate to the `client` directory: `cd client`
   - Install dependencies: `npm install`
   - Start the development server: `npm run dev`

4. **Access the App**:
   - Open your browser and go to the local URL provided by Vite (usually `http://localhost:5173`).

## Sample Users (for testing)

1. **Register as a Patient**: Create an account via the Register page.
2. **Register as a Doctor**: Create an account as a doctor, then fill out your profile in the Doctor Dashboard.
3. **Admin**: You can manually change a user's role to `admin` in the MongoDB database to access the admin panel.

## Folder Structure

```text
├── client/          # React frontend
│   ├── src/
│   │   ├── api/     # Axios config
│   │   ├── components/
│   │   ├── context/ # Auth state
│   │   ├── pages/   # Application pages
│   │   └── App.jsx  # Routes
├── server/          # Node.js backend
│   ├── config/      # DB connection
│   ├── controllers/ # Business logic
│   ├── middleware/  # Auth & Role check
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API endpoints
│   └── index.js     # Entry point
```
