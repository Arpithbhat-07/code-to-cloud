**From Code to Cloud: Deploy Your First Full-Stack Application**

This project demonstrates how a React frontend communicates with a FastAPI backend through REST APIs, from local development to cloud deployment.

The application supports task creation, completion, deletion, filtering, and live dashboard statistics. It also demonstrates frontend/backend connectivity, environment variables, API error handling, and Git-based development workflows.

## 1. Technology Stack

### Frontend
- React 19 (JavaScript)
- Vite
- Tailwind CSS
- Fetch API

### Backend
- Python 3.11+
- FastAPI
- Uvicorn
- Pydantic

### Development & Deployment Tools
- Git and GitHub – Version control and source code hosting
- Vercel – Frontend hosting
- Render – Backend hosting

## 2. Application Features

- **Task Management:** Create, view, complete, and delete tasks.
- **Dashboard Statistics:** Live total, pending, and completed task counts.
- **Task Filtering:** Filter tasks by All, Pending, and Completed.
- **Backend Connectivity:** Live API connection status with retry functionality.
- **Refresh:** Reload tasks directly from the backend.
- **Error Handling:** Separate loading, empty, disconnected, and error states.
- **Responsive Interface:** Clean, minimal interface for desktop and mobile screens.

## 3. Project Structure

```text
code-to-cloud/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskManager.jsx
│   │   │   └── TaskOverview.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 4. Prerequisites

Install the following tools on your Windows 11 machine:

- Node.js (v18 or later recommended)
- npm
- Python 3.11+
- pip
- Git

Verify the installations using Windows PowerShell:

```powershell
node -v
npm -v
python --version
git --version
```

## 5. Backend Setup (Windows PowerShell)

Open a PowerShell terminal and navigate to the backend directory:

```powershell
cd code-to-cloud/backend
```

### Create and activate a virtual environment

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then activate the virtual environment again.

### Install dependencies

```powershell
pip install -r requirements.txt
```

### Configure environment variables

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

The backend `.env.example` contains:

```env
FRONTEND_ORIGIN=http://localhost:5173
```

`FRONTEND_ORIGIN` specifies the frontend origin allowed by the backend's CORS configuration.

### Start the backend

```powershell
uvicorn main:app --reload
```

The FastAPI server will run at:

**http://127.0.0.1:8000**

Interactive API documentation:

**http://127.0.0.1:8000/docs**

## 6. Frontend Setup (Windows PowerShell)

Open a second PowerShell terminal and navigate to the frontend directory:

```powershell
cd code-to-cloud/frontend
```

### Install dependencies

```powershell
npm install
```

### Configure environment variables

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

The frontend `.env.example` contains:

```env
VITE_API_URL=http://127.0.0.1:8000
```

This variable tells the React application where the FastAPI backend is running.

**Security note:** Variables prefixed with `VITE_` are exposed to browser-side JavaScript. Never store passwords, private API keys, or other secrets in them.

### Start the frontend

```powershell
npm run dev
```

The Vite development server will run at:

**http://localhost:5173**

## 7. API Endpoints

The FastAPI backend exposes the following REST endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Backend health check |
| GET | `/api/info` | Application information |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/{task_id}` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/{task_id}` | Update task completion status |
| DELETE | `/api/tasks/{task_id}` | Delete a task |

All task endpoints communicate using JSON.

## 8. How the Application Works

The application follows a simple client-server architecture.

1. The user interacts with the React frontend.
2. React uses the Fetch API to send HTTP requests to FastAPI.
3. FastAPI processes requests, validates input using Pydantic, and performs the requested operation.
4. The backend returns a JSON response.
5. React updates the interface and dashboard statistics based on the response.

### Application Architecture

```text
          User
           |
           v
    React Frontend
       (Vite)
           |
           | HTTP / JSON
           | Fetch API
           v
     FastAPI Backend
           |
           v
    In-Memory Storage
           |
           v
      JSON Response
           |
           v
    React UI Updates
```

## 9. Task Storage

This demonstration currently uses Python in-memory storage.

- Tasks are stored in the running FastAPI process.
- Tasks remain available across normal browser refreshes while the backend process is running.
- Restarting or stopping the backend clears the stored tasks.

**Note:** Database persistence is intentionally outside the scope of this workshop demonstration. A database can be introduced in a future development stage.

## 10. Application URLs

| Service | Local URL |
|---|---|
| Frontend Application | http://localhost:5173 |
| Backend Root | http://127.0.0.1:8000/ |
| Backend Health Check | http://127.0.0.1:8000/health |
| Backend API Information | http://127.0.0.1:8000/api/info |
| Swagger API Documentation | http://127.0.0.1:8000/docs |

## 11. Troubleshooting

### Backend connection shows Disconnected

- Confirm that the FastAPI server is running.
- Check `frontend/.env` and verify `VITE_API_URL=http://127.0.0.1:8000`.
- Check `backend/.env` and verify `FRONTEND_ORIGIN=http://localhost:5173`.
- Restart the Vite development server after changing environment variables.
- Use the Retry button to check the connection again.

### PowerShell cannot activate the virtual environment

Run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then activate:

```powershell
.\.venv\Scripts\Activate.ps1
```

### Port 8000 or 5173 is already in use

Identify the process using the port:

```powershell
netstat -ano | findstr :8000
```

Replace `8000` with `5173` to check the frontend port.

### Uvicorn is not recognized

Ensure the backend virtual environment is activated and dependencies are installed:

```powershell
pip install -r requirements.txt
```

---

## 12. Deployment

The project is structured for independent frontend and backend deployment.

### Frontend – Vercel
- Root directory: `frontend`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_API_URL`

### Backend – Render
- Root directory: `backend`
- Runtime: Python 3
- Build command: `pip install -r requirements.txt`
- Start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

- Environment variable: `FRONTEND_ORIGIN`

Configure `FRONTEND_ORIGIN` with the deployed Vercel frontend URL and `VITE_API_URL` with the deployed Render backend URL.

Deployment configuration should be completed and verified before considering the application live.

---

**Built with React and FastAPI.**

**Workshop:** From Code to Cloud: Deploy Your First Full-Stack Application
