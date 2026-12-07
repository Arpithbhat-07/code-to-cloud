import os
from datetime import datetime, timezone
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

app = FastAPI(
    title="Code to Cloud Demo API",
    description="Backend API for the Code to Cloud workshop demonstration.",
    version="1.0.0",
)

# Read allowed frontend origin from environment variable with local dev fallback
frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
allowed_origins = [origin.strip() for origin in frontend_origin.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


class RootResponse(BaseModel):
    message: str
    service: str
    version: str
    docs_url: str


class HealthResponse(BaseModel):
    status: str
    service: str


class InfoResponse(BaseModel):
    name: str
    description: str
    stage: str
    tech_stack: dict[str, list[str]]


class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(default="", max_length=1000)

    @field_validator("title")
    @classmethod
    def title_must_not_be_blank(cls, value: str) -> str:
        trimmed = value.strip()
        if not trimmed:
            raise ValueError("Task title cannot be empty.")
        return trimmed

    @field_validator("description")
    @classmethod
    def trim_description(cls, value: str) -> str:
        return value.strip()


class TaskUpdate(BaseModel):
    completed: bool


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    completed: bool
    created_at: str


class DeleteTaskResponse(BaseModel):
    message: str
    id: int


# In-memory storage for Stage 2 (tasks reset when the server restarts)
tasks_db: list[dict] = []
next_task_id: int = 1


def find_task_index(task_id: int) -> int | None:
    """Return the list index for a task ID, or None if not found."""
    for index, task in enumerate(tasks_db):
        if task["id"] == task_id:
            return index
    return None


@app.get("/", response_model=RootResponse, status_code=status.HTTP_200_OK)
def read_root() -> RootResponse:
    """Return a welcome message and API identification."""
    return RootResponse(
        message="Welcome to the Code to Cloud Demo API",
        service="code-to-cloud-demo-api",
        version="1.0.0",
        docs_url="/docs",
    )


@app.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
def health_check() -> HealthResponse:
    """Health check endpoint used by the frontend to verify backend connectivity."""
    return HealthResponse(
        status="healthy",
        service="code-to-cloud-demo-api",
    )


@app.get("/api/info", response_model=InfoResponse, status_code=status.HTTP_200_OK)
def get_api_info() -> InfoResponse:
    """Return basic information about the application, tech stack, and stage."""
    return InfoResponse(
        name="Code to Cloud Demo",
        description="Live demonstration application for 'From Code to Cloud: Deploy Your First Full-Stack Application'.",
        stage="Stage 2: Task Manager & Full-Stack Integration",
        tech_stack={
            "frontend": ["React", "Vite", "JavaScript", "Tailwind CSS"],
            "backend": ["Python", "FastAPI", "Uvicorn", "Pydantic"],
            "tooling_and_deployment": ["Git", "GitHub", "Vercel", "Render"],
        },
    )


@app.get("/api/tasks", response_model=list[TaskResponse], status_code=status.HTTP_200_OK)
def list_tasks() -> list[TaskResponse]:
    """Return all tasks in newest-first order."""
    return [TaskResponse(**task) for task in reversed(tasks_db)]


@app.get("/api/tasks/{task_id}", response_model=TaskResponse, status_code=status.HTTP_200_OK)
def get_task(task_id: int) -> TaskResponse:
    """Return a single task by ID, or 404 if not found."""
    index = find_task_index(task_id)
    if index is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found.",
        )
    return TaskResponse(**tasks_db[index])


@app.post("/api/tasks", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskCreate) -> TaskResponse:
    """Create a new task with an incremental ID and ISO 8601 timestamp."""
    global next_task_id
    new_task = {
        "id": next_task_id,
        "title": payload.title,
        "description": payload.description,
        "completed": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    tasks_db.append(new_task)
    next_task_id += 1
    return TaskResponse(**new_task)


@app.patch("/api/tasks/{task_id}", response_model=TaskResponse, status_code=status.HTTP_200_OK)
def update_task(task_id: int, payload: TaskUpdate) -> TaskResponse:
    """Update a task's completion status."""
    index = find_task_index(task_id)
    if index is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found.",
        )
    tasks_db[index]["completed"] = payload.completed
    return TaskResponse(**tasks_db[index])


@app.delete("/api/tasks/{task_id}", response_model=DeleteTaskResponse, status_code=status.HTTP_200_OK)
def delete_task(task_id: int) -> DeleteTaskResponse:
    """Delete a task by ID."""
    index = find_task_index(task_id)
    if index is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found.",
        )
    tasks_db.pop(index)
    return DeleteTaskResponse(message="Task deleted successfully", id=task_id)
