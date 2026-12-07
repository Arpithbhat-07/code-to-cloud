# Code to Cloud Demo

**Stage 1: Full-Stack Project Foundation**

Code to Cloud Demo is the live demonstration application for the 2-hour college technical awareness workshop:

> **"From Code to Cloud: Deploy Your First Full-Stack Application"**

This Stage 1 foundation sets up a clean, beginner-friendly React + Vite frontend and a FastAPI backend running independently on Windows 11, connected via REST and environment variables.

---

## 1. Technology Stack

**Frontend**
- React (JavaScript)
- Vite
- Tailwind CSS
- Fetch API

**Backend**
- Python 3.11+
- FastAPI
- Uvicorn
- Pydantic

**Tooling & Future Deployment Targets**
- Git & GitHub (source control)
- Vercel (frontend deployment)
- Render (backend deployment)

---

## 2. Folder Structure

```text
code-to-cloud-demo/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── BackendStatus.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── TechStack.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── .gitignore
└── README.md
```

---

## 3. Prerequisites

Make sure the following tools are installed on your Windows 11 machine:

- **Node.js** (v18+ recommended) and **npm**
- **Python** (3.11+) with `pip`
- **Git**

Verify your installations in **Windows PowerShell**:

```powershell
node -v
npm -v
python --version
git --version
```

---

## 4. Backend Setup & Installation (Windows PowerShell)

Open a PowerShell terminal and navigate to the `backend` folder:

```powershell
cd code-to-cloud-demo\backend
```

### Create and Activate a Python Virtual Environment

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

> **Note:** If PowerShell blocks script execution with an `UnauthorizedAccess` error, run this once for your current user and retry activation:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

### Install Backend Dependencies

```powershell
pip install -r requirements.txt
```

### Configure Backend Environment Variables

Copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

`backend/.env.example` contains:

```env
FRONTEND_ORIGIN=http://localhost:5173
```

### Run the Backend Server

```powershell
uvicorn main:app --reload
```

The FastAPI server will start at `http://127.0.0.1:8000`.

---

## 5. Frontend Setup & Installation (Windows PowerShell)

Open a **second** PowerShell terminal and navigate to the `frontend` folder:

```powershell
cd code-to-cloud-demo\frontend
```

### Install Frontend Dependencies

```powershell
npm install
```

### Configure Frontend Environment Variables

Copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

`frontend/.env.example` contains:

```env
VITE_API_URL=http://127.0.0.1:8000
```

> **Security Note:** Variables prefixed with `VITE_` are embedded into browser JavaScript. Never place secrets or API keys in `VITE_` variables.

### Run the Frontend Development Server

```powershell
npm run dev
```

The Vite server will start at `http://localhost:5173`.

---

## 6. Application URLs

| Service | URL | Description |
| --- | --- | --- |
| Frontend Dashboard | `http://localhost:5173` | React + Vite web interface |
| Backend Root | `http://127.0.0.1:8000/` | Welcome message & API info |
| Backend Health | `http://127.0.0.1:8000/health` | Health check JSON endpoint |
| Backend Info | `http://127.0.0.1:8000/api/info` | App metadata & tech stack |
| Swagger Docs | `http://127.0.0.1:8000/docs` | Interactive OpenAPI UI |

---

## 7. How the Frontend Checks Backend Connectivity

1. On load (and whenever you click **Retry Connection**), `frontend/src/components/BackendStatus.jsx` reads `import.meta.env.VITE_API_URL`.
2. It sends a `GET` request to `${VITE_API_URL}/health` using the browser `fetch` API with a 5-second `AbortController` timeout.
3. FastAPI responds with HTTP `200 OK` and `{ "status": "healthy", "service": "code-to-cloud-demo-api" }`, and includes CORS headers allowing `http://localhost:5173`.
4. The UI updates to **Connected** (green indicator) or **Disconnected** (red indicator) if the backend is stopped, unreachable, or times out.

---

## 8. Troubleshooting Common Startup Issues

- **`Activate.ps1 cannot be loaded because running scripts is disabled`**
  Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` in PowerShell, then run `.\.venv\Scripts\Activate.ps1` again.
- **Frontend shows `Disconnected` even when backend is running**
  - Ensure `frontend/.env` exists and defines `VITE_API_URL=http://127.0.0.1:8000`.
  - Restart `npm run dev` after creating or editing `frontend/.env`.
  - Confirm `FRONTEND_ORIGIN=http://localhost:5173` matches the exact URL in your browser (note `localhost` vs `127.0.0.1`).
- **Port `8000` or `5173` already in use**
  Stop the existing process using that port, or check which process is bound with `netstat -ano | findstr :8000`.
- **`uvicorn` is not recognized**
  Make sure your virtual environment is activated (`(.venv)` appears in your PowerShell prompt) and `pip install -r requirements.txt` completed without errors.
