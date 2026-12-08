from fastapi import FastAPI

import core

app = FastAPI(title="human-eval-chess")


@app.get("/api/health")
def health() -> dict:
    return {"ok": True, "core": core.health()}
