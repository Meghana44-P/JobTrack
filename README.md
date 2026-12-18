# JobTrack – Job Application Tracker

A full-stack MERN application that helps job seekers manage and track their job applications in one place.

Users can add applications, update their status, search and filter records, and view application statistics through a simple, responsive dashboard.

## Features

- Create, view, edit and delete job applications.
- Store company, role, status, location, job link, notes and application date.
- Update application status: Applied, Interview, Offer or Rejected.
- Filter applications by status.
- Search by company name or job role with debounced search.
- View live application statistics.
- Server-side validation and meaningful error messages.
- Centralized API error handling.
- Responsive interface with loading and empty states.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API Testing | Jest, Supertest |
| Test Database | mongodb-memory-server |

## Project Structure

```text
JobTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── app.js
│   │   ├── index.js
│   │   ├── models/
│   │   │   └── Application.js
│   │   └── routes/
│   │       └── applications.js
│   ├── tests/
│   │   └── api.test.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve applications |
| GET | `/api/applications?status=Applied` | Filter by status |
| GET | `/api/applications?q=Google` | Search applications |
| GET | `/api/applications/stats` | Get application statistics |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Installation and Setup

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Meghana44-P/JobTrack.git
cd JobTrack
```

### 2. Configure the backend

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Open `server/.env` and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB connection string. Never commit your `.env` file or database credentials.

### 3. Install frontend dependencies

Open another terminal:

```powershell
cd client
npm install
```

## Running the Application

Start the backend:

```powershell
cd server
npm run dev
```

Backend URL: `http://localhost:5000`

Start the frontend in a second terminal:

```powershell
cd client
npm run dev
```

Frontend URL: `http://localhost:5173`

Open the frontend URL in your browser.

## Testing

Run backend automated tests:

```powershell
cd server
npm test
```

### Actual Test Results

**Status: All tests passed**

- Test Suites: 1 passed
- Tests: 5 passed, 5 total
- Snapshots: 0
- Execution time: 2.132 seconds

### Test Coverage

1. Creates an application with default values.
2. Rejects missing fields and invalid links or statuses.
3. Tests status filtering and search.
4. Tests application updates and invalid IDs.
5. Tests application deletion and statistics.

### Manual Testing

The following application features were also checked in the browser:

- Adding an application.
- Editing application details.
- Updating application status.
- Searching applications.
- Deleting applications.

## Known Limitations

- No user authentication; application data is shared.
- No pagination.
- No automated frontend tests.

## Screenshots and Demo

Add screenshots of the actual running application here:

1. Dashboard overview.
2. Add application form.
3. Application list with status.
4. Filtered search results.
5. Responsive/mobile layout.

Demo video: Add your demo link here after recording.

## AI Development Experience – Code0

Document genuine Code0 extension activities completed during development.

For each activity, include:

- **Task:** What part of the project you worked on.
- **Prompt:** What you asked Code0.
- **Assistance:** How Code0 helped.
- **Verification:** What you checked or tested yourself.
- **Outcome:** What you completed.

Add 3–5 real activities from your Code0 usage. Do not claim activities that you did not perform.

## Author

**Meghana Pasupula**

GitHub: https://github.com/Meghana44-P

## Repository

https://github.com/Meghana44-P/JobTrack
