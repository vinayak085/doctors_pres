# CareFlow - Online Prescription Platform

CareFlow is a modern, electronic prescription and medical consultation platform built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) and styled with **Tailwind CSS v3** (built with PostCSS and custom micro-animations).

---

## 🛠️ Project Technical Stack

* **Frontend**: React.js (Vite compiler), React Router DOM (v6), Axios, Lucide React (icons), and Tailwind CSS v3.
* **Backend**: Node.js, Express.js REST API.
* **Database**: MongoDB (Mongoose Object Modeling).
* **Document Engine**: PDFKit (server-side dynamic PDF compilation).
* **Middlewares**: Multer (profile picture uploads), JWT (stateless session authentication), and BCryptJS (password hashing).

---

## 📂 Directory Structure

```
doctors_prescription/
├── backend/                  # Node.js & Express REST API
│   ├── config/               # Database Connection configuration
│   │   └── db.js             # Mongoose connection setup
│   ├── controllers/          # Business logic controllers
│   │   ├── authController.js         # Doctor/Patient registration & login
│   │   ├── doctorController.js       # Doctor listing operations
│   │   ├── consultationController.js # Patient consultation requests
│   │   └── prescriptionController.js # Prescription PDF compile and edit
│   ├── middleware/           # Request handlers
│   │   ├── auth.js           # JWT verification & role validation
│   │   └── upload.js         # Multer configuration for file uploads
│   ├── models/               # MongoDB Mongoose schemas
│   │   ├── Doctor.js
│   │   ├── Patient.js
│   │   ├── Consultation.js
│   │   └── Prescription.js
│   ├── routes/               # Express endpoints router maps
│   │   ├── auth.js
│   │   ├── doctors.js
│   │   ├── consultation.js
│   │   └── prescription.js
│   ├── uploads/              # Local storage for uploads (profile pictures & prescription PDFs)
│   │   └── prescriptions/    # Subfolder for compiled PDFs
│   ├── .env                  # Backend environment configurations
│   └── server.js             # Express application root startup file
├── frontend/                 # Vite & React SPA (Tailwind CSS v3)
│   ├── public/               # Static assets & hosting redirects
│   │   └── _redirects        # Netlify routing configuration
│   ├── src/
│   │   ├── components/       # Layouts & router guards (Navbar, ProtectedRoute)
│   │   ├── context/          # State management (AuthContext)
│   │   ├── pages/            # View pages (Home, DoctorAuth, PatientAuth, Dashboards, Form)
│   │   ├── App.jsx           # React app router paths
│   │   └── index.css         # Tailwind styles & typography
│   ├── postcss.config.js     # PostCSS configuration
│   ├── tailwind.config.js    # Tailwind configuration & custom keyframes
│   ├── vercel.json           # Vercel routing configuration
│   └── vite.config.js        # Vite compiler configurations
├── package.json              # Root-level routing for Render/Heroku monorepos
└── README.md                 # Project documentation
```

---

## 🧭 Frontend Router & Page Links

All routes are mapped in [App.jsx](file:///c:/Users/Vikas/Desktop/doctors_prescription/frontend/src/App.jsx). Below is the list of links:

| Path | Access / Role | Description |
| :--- | :--- | :--- |
| `/` | Public (All) | **Landing Page**: Role selector cards to navigate to Doctor vs. Patient portal logins. |
| `/doctor/auth` | Public (All) | **Doctor Auth**: Dual-tab Sign-in and Sign-up form (with photo file upload, specialty, experience decimal input). |
| `/patient/auth` | Public (All) | **Patient Auth**: Dual-tab Sign-in and Sign-up form (with surgery history, comma-separated illness text input). |
| `/patient/dashboard` | Protected (Patient) | **Patient Dashboard**: Medical profile sidebar showing illness tag chips, search box, grid of verified doctor cards, and consultation request log. |
| `/patient/consult/:doctorId` | Protected (Patient) | **Consultation Form**: 3-step consult wizard (Illness description, family history, and QR payment). |
| `/doctor/dashboard` | Protected (Doctor) | **Doctor Dashboard**: Doctor profile sidebar, incoming patient requests list, detailed patient background viewer, and prescription editor modals. |

---

## 📡 Backend API Endpoints Reference

### 1. Authentication (`/api/auth`)
* Base path: [auth.js](file:///c:/Users/Vikas/Desktop/doctors_prescription/backend/routes/auth.js)

| Method | Endpoint | Authorization | Body Type | Fields | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/doctor/signup` | Public | `multipart/form-data` | `name`, `email`, `phone`, `specialty`, `experience`, `password`, `profilePic` (File) | Registers a new doctor. Validates unique email and phone. |
| `POST` | `/doctor/signin` | Public | `application/json` | `email`, `password` | Authenticates a doctor. Returns user info + JWT token. |
| `POST` | `/patient/signup` | Public | `multipart/form-data` | `name`, `email`, `phone`, `age`, `historySurgery`, `historyIllness`, `password`, `profilePic` (File) | Registers a patient. Parses illness string by commas. |
| `POST` | `/patient/signin` | Public | `application/json` | `email`, `password` | Authenticates a patient. Returns user info + JWT token. |
| `GET` | `/me` | Private (All) | None (Bearer Token) | *None* | Restores session state from token headers. |

### 2. Doctors (`/api/doctors`)
* Base path: [doctors.js](file:///c:/Users/Vikas/Desktop/doctors_prescription/backend/routes/doctors.js)

| Method | Endpoint | Authorization | Parameters | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Private (All) | *None* | Fetches a list of all registered doctors (excluding passwords). |
| `GET` | `/:id` | Private (All) | `id` (Doctor ID) | Fetches a single doctor's profile details. |

### 3. Consultations (`/api/consultations`)
* Base path: [consultation.js](file:///c:/Users/Vikas/Desktop/doctors_prescription/backend/routes/consultation.js)

| Method | Endpoint | Authorization | Body Type | Fields | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/` | Private (Patient) | `application/json` | `doctorId`, `illnessHistory`, `recentSurgery`, `familyDiabetes`, `familyAllergies`, `familyOthers`, `transactionId` | Creates a new consultation request with 3-step details. |
| `GET` | `/doctor` | Private (Doctor) | None (Bearer Token) | *None* | Fetches all consultation submissions addressed to the logged-in doctor. |
| `GET` | `/patient` | Private (Patient) | None (Bearer Token) | *None* | Fetches all consultation submissions created by the logged-in patient. |

### 4. Prescriptions (`/api/prescriptions`)
* Base path: [prescription.js](file:///c:/Users/Vikas/Desktop/doctors_prescription/backend/routes/prescription.js)

| Method | Endpoint | Authorization | Body Type | Fields | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/` | Private (Doctor) | `application/json` | `consultationId`, `careToBeTaken`, `medicines` | Submits prescription, generates the PDF, and completes the consultation. |
| `PUT` | `/:id` | Private (Doctor) | `application/json` | `careToBeTaken`, `medicines` | Edits prescription details and overwrites/regenerates the PDF. |
| `GET` | `/consultation/:consultationId` | Private (Both) | None (Bearer Token) | *None* | Fetches prescription details and the PDF download URL for a consultation. |

---

## 🚀 Setup & Deployment Instructions

### Local Development Setup
1. **MongoDB**: Verify that your local MongoDB service is running, or get an Atlas Connection string.
2. **Backend**:
   * Navigate to `backend/` and modify `backend/.env` file with your credentials:
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/prescription_db
     JWT_SECRET=supersecretkey1234567890
     ```
   * Install dependencies and run:
     ```bash
     cd backend
     npm install
     npm run server
     ```
3. **Frontend**:
   * Install client packages and start development server:
     ```bash
     cd frontend
     npm install
     npm run dev
     ```
   * Open `http://localhost:5173`.

### Netlify Deployment (Frontend)
1. Push your repository to GitHub.
2. Set up a site on Netlify importing the repository.
3. Configure the build parameters:
   * **Base Directory**: `frontend`
   * **Build Command**: `npm run build`
   * **Publish Directory**: `frontend/dist`
4. The `_redirects` file resolves SPA 404 routes automatically.

### Render Deployment (Backend API)
1. Connect your repository to a new **Web Service** on Render.
2. Configure settings:
   * **Root Directory**: `backend`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
3. Go to the **Environment** tab on Render and add variables:
   * `MONGO_URI`: `mongodb+srv://<username>:<password>@cluster...` (make sure to URL-encode passwords containing special characters like `@` as `%40`).
   * `JWT_SECRET`: `yoursecretkey`
4. Deploy the service.

---

## 🧪 Comprehensive Verification & Test Flow

1. **Patient Signup**: Go to Patient Portal -> Sign Up. Enter details, upload a profile photo, and type illness history as `Asthma, High Blood Pressure, Flu`. Submit and verify the illnesses display as separate chips under **Medical Profile** in the dashboard.
2. **Doctor Signup**: Log out, go to Doctor Portal -> Sign Up. Fill in details, type experience as `4.5` (decimal), and register. Check that the profile card loads correctly.
3. **Consultation Submission**:
   * Log back in as the Patient. Locate the Doctor in the grid list and click **Consult Specialty**.
   - **Step 1**: Enter illness description and surgery history.
   - **Step 2**: Select family diabetes status radio button, enter allergy text.
   - **Step 3**: Verify mock QR code payment ($30.00), enter a Transaction ID, and click submit.
4. **Prescription Generation**: Log in as the Doctor. Find the patient request under **Consultations**. Click **View Details** to read their surgical/medical background. Click **Prescribe**, fill out care instructions (mandatory) and medicines, and submit.
5. **PDF Verification**: Log in as the Patient. Locate the completed consultation log and click **Download**. A PDF will load in a new browser tab with your prescription details.
6. **Prescription Editing**: Log in as the Doctor, click **Edit** on the same card, update care details/medicines, and submit. Reload the PDF link as a patient to verify changes update in real-time.
