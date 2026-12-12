"""FastAPI backend that also serves the built React frontend.

- /api/*  -> JSON API
- /*      -> files from frontend/dist (the Vite build), with index.html as SPA fallback
"""

from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

DIST_DIR = (Path(__file__).resolve().parent.parent / "frontend" / "dist").resolve()

app = FastAPI(title="Hackathon Demo")


# ---------- API ----------


class ItemIn(BaseModel):
    text: str = Field(min_length=1, max_length=200)


class Item(ItemIn):
    id: int
    created_at: datetime


_items: list[Item] = []


@app.get("/api/hello")
def hello() -> dict[str, str]:
    return {
        "message": "שלום מהשרת בפייתון 🐍",
        "time": datetime.now().astimezone().strftime("%H:%M:%S"),
    }


@app.get("/api/items")
def list_items() -> list[Item]:
    return _items


@app.post("/api/items", status_code=201)
def add_item(item: ItemIn) -> Item:
    new_item = Item(
        id=len(_items) + 1,
        text=item.text.strip(),
        created_at=datetime.now().astimezone(),
    )
    _items.append(new_item)
    return new_item


@app.api_route("/api/{path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
def api_not_found(path: str) -> None:
    # Unknown API paths return a real 404 instead of falling through to index.html
    raise HTTPException(status_code=404, detail=f"Unknown API path: /api/{path}")


# ---------- Frontend (built files) ----------

if (DIST_DIR / "assets").is_dir():
    app.mount("/assets", StaticFiles(directory=DIST_DIR / "assets"), name="assets")


@app.get("/{full_path:path}", include_in_schema=False, response_model=None)
def serve_frontend(full_path: str) -> FileResponse | HTMLResponse:
    index = DIST_DIR / "index.html"
    if not index.is_file():
        return HTMLResponse(
            "<h2>Frontend not built yet</h2><p>Run <code>npm run build</code> (or <code>npm start</code>).</p>",
            status_code=503,
        )
    candidate = (DIST_DIR / full_path).resolve()
    # Serve real files (favicon etc.) only if they live inside dist; everything else -> SPA
    if candidate.is_file() and candidate.is_relative_to(DIST_DIR):
        return FileResponse(candidate)
    return FileResponse(index)
