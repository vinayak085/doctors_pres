# CareFlow - Online Prescription Platform

CareFlow is a modern, electronic prescription and medical consultation platform built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) and styled with **Tailwind CSS v3**.

---

## Key Features

1. **Dual Portals**: 
   - **Doctor Portal**: Registration (with profile picture, specialty, decimal experience, phone, email, credentials) and sign-in.
   - **Patient Portal**: Registration (with profile picture, name, age, surgery history, comma-separated illness list displayed as tag chips) and sign-in.
2. **Grid-Based Specialty Cards**: Patients can browse verified doctors in a modern card layout showing experience, specialty, and access consult options.
3. **3-Step Consultation Form**:
   - **Step 1**: Current illness history and recent surgeries (with time span).
   - **Step 2**: Family history (Diabetes/Non-Diabetes radio selector, allergies text input, and other medical notes).
   - **Step 3**: Digital QR code scanner for mock fee transactions ($30.00) with a required Transaction ID input field.
4. **Doctor Console & Prescription PDF Engine**:
   - Doctor dashboard lists all pending patient consultations.
   - Doctor can review patient logs and write prescriptions (Care to be taken [mandatory] and Medicines).
   - Once submitted, a formal PDF prescription is generated on the backend using `pdfkit` and stored statically.
   - The doctor can **edit** and **resend** the prescription directly through the panel, which regenerates the PDF instantly.
   - Patients can download their prescription PDF files directly from their consultation log.

---

## Directory Structure

```
doctors_prescription/
├── backend/                  # Node.js & Express REST API
│   ├── config/               # Database Connection configuration
│   ├── controllers/          # Business logic controllers (Auth, Doctors, Consultations, Prescriptions)
│   ├── middleware/           # Authentication guards & Multer file upload setup
│   ├── models/               # MongoDB Mongoose schemas
│   ├── routes/               # Express endpoints router maps
│   ├── uploads/              # Local storage for uploads (profile pictures & prescription PDFs)
│   ├── .env                  # Backend environment configurations
│   └── server.js             # Express application root startup file
└── frontend/                 # Vite & React SPA (Tailwind CSS v3)
    ├── src/
    │   ├── components/       # Global UI layout & Router guards (Navbar, ProtectedRoute)
    │   ├── context/          # Global Authentication state (AuthContext)
    │   ├── pages/            # View pages (Home, DoctorAuth, PatientAuth, Dashboards, Form)
    │   ├── App.jsx           # React app router definitions
    │   └── index.css         # Styling imports & custom scrollbar settings
    ├── tailwind.config.js    # Tailwind layout settings
    └── vite.config.js        # Vite compiler settings
```

---

## Setup & Running Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (Make sure your local MongoDB service is running, or get an Atlas Connection string)

### 1. Database & Backend Server Setup
1. Open a terminal in the `backend/` folder:
   ```bash
   cd backend
   ```
2. Configure your environmental settings in the `backend/.env` file. You can change `MONGO_URI` to use MongoDB Atlas if a local database service is not available:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/prescription_db
   JWT_SECRET=supersecretkey1234567890
   NODE_ENV=development
   ```
3. Run the development server (runs Express API on `http://localhost:5000` via `nodemon`):
   ```bash
   npm run server
   ```

### 2. Frontend React Application Setup
1. Open a new terminal in the `frontend/` folder:
   ```bash
   cd frontend
   ```
2. Run the Vite development server (runs React application on `http://localhost:5173`):
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to `http://localhost:5173`.

---

## Verification Flow (Test Plan)

1. **Patient Registration**: Go to Patient Portal -> Sign Up. Fill in details, type illness history as `"Asthma, Hypertension, Seasonal Allergies"`, upload a picture, and sign up. Note how the illness history is automatically displayed in a panel as distinct tag chips.
2. **Doctor Registration**: Log out, go to Doctor Portal -> Sign Up. Fill in details, enter experience as `5.5` (decimal), upload a picture, and sign up.
3. **Submit Consultation**: Log back in as the patient. You will see the doctor you just created in the grid. Click **Consult Specialty** and progress through:
   - **Step 1**: Describe symptoms and recent surgeries.
   - **Step 2**: Select Diabetes status, list any allergy details.
   - **Step 3**: Verify fee QR, input a mock transaction ID, and submit.
4. **Prescribe & Generate PDF**: Log in as the doctor. You will see the incoming consultation. Click **View Details** to check surgical/illness history. Click **Prescribe**, fill in care instructions and medicines, and submit.
5. **Download PDF**: Log in as the patient. Locate the consultation card, which will now show **Completed**. Click the **Download** button to view the professionally compiled PDF prescription in a new tab.
6. **Edit & Resend**: Log in as the doctor. Click **Edit** on the completed prescription, modify the medicines, and submit. Download the PDF again as either doctor or patient to verify that the PDF has been updated.
