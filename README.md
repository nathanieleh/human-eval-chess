# human-eval-chess

A web app that compares Stockfish's evaluation of a chess position against a rating-aware
"practical" evaluation: first a baseline model (Maia-2), and eventually a custom model.

- `core/`: installable Python package with the shared logic (data loading/cleaning, features, models, evaluation)
- `api/`: FastAPI backend that imports `core`
- `web/`: React + TypeScript frontend (Vite); `/api` is proxied to the backend in dev
- `notebooks/`: Jupyter notebooks for research and data cleaning
- `data/`: `raw/` and `processed/` (contents are gitignored)

All commands below are for **PowerShell on Windows** and are run from the repo root unless noted.

## First-time setup

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python -m pip install --upgrade pip
.\.venv\Scripts\python -m pip install -e .
.\.venv\Scripts\python -m ipykernel install --user --name human-eval-chess --display-name "Python (human-eval-chess)"
cd web; npm install; cd ..
```

## Start the backend (terminal 1)

```powershell
.\.venv\Scripts\python -m uvicorn api.main:app --reload --port 8000
```

Check: http://127.0.0.1:8000/api/health

## Start the frontend (terminal 2)

```powershell
cd web; npm run dev
```

Open http://localhost:5173. The page calls `/api/health` through the Vite proxy, so the backend must be running.

## Launch Jupyter (terminal 3)

```powershell
.\.venv\Scripts\python -m jupyter lab --notebook-dir=notebooks
```

Choose the **Python (human-eval-chess)** kernel. Start with `00_smoke_test.ipynb`.

## Notes

- `core` is installed in editable mode, so changes to `core/` are picked up without reinstalling.
  (In a notebook that is already running, restart the kernel to pick them up.)
- If you add a dependency to `pyproject.toml`, re-run `.\.venv\Scripts\python -m pip install -e .`
