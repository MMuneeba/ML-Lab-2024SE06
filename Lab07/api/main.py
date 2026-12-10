"""FastAPI app: GET /health, GET /options, POST /predict, and the web page at /."""
import logging
import os
import re
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from .schemas import CarIn, PredictOut
from .service import ModelService

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger("car-api")
UI_DIR = Path(__file__).resolve().parent.parent / "ui"


def get_service(app: FastAPI) -> ModelService:
    """Open the saved model once and reuse it (also works where start-up events do not run, e.g. Vercel)."""
    svc = getattr(app.state, "service", None)
    if svc is None:
        svc = ModelService()
        app.state.service = svc
        logger.info("model loaded: %s", svc.metadata["name"])
    return svc


@asynccontextmanager
async def lifespan(app: FastAPI):
    get_service(app)                              # open the saved model at start-up
    yield


app = FastAPI(
    title="Used-car price estimator",
    version="1.0.0",
    description="Linear Regression model from Lab 06 (Pakistan used cars: Alto, City, Civic, Corolla, Cultus, Mehran).",
    lifespan=lifespan,
)

# The page is served by this same app, so CORS is only needed if the UI is hosted elsewhere.
origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()]
if origins:
    app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["GET", "POST"], allow_headers=["Content-Type"])


@app.get("/health")
def health(request: Request):
    try:
        svc = get_service(request.app)
    except Exception:
        logger.exception("model could not be loaded")
        svc = None
    return {"status": "ok" if svc else "unavailable", "model_loaded": svc is not None,
            "model": svc.metadata["name"] if svc else None}


@app.get("/options")
def options(request: Request):
    return get_service(request.app).options()


@app.post("/predict", response_model=PredictOut)
def predict(car: CarIn, request: Request):
    try:
        result = get_service(request.app).predict(**car.model_dump())
    except Exception:
        logger.exception("prediction failed")
        raise HTTPException(status_code=500, detail="The estimate could not be calculated. Please try again later.")
    logger.info("predict ok: %s %s -> %.2f lakh", car.model, car.year, result["estimate_lakh"])
    return result


# The web page is served by plain routes (not a "/" mount) so that /docs, /health, /options
# and /predict keep working on hosts such as Vercel that serve mounted folders from a CDN.
@app.get("/", include_in_schema=False)
def home():
    return FileResponse(UI_DIR / "index.html")


@app.get("/styles.css", include_in_schema=False)
def styles():
    return FileResponse(UI_DIR / "styles.css", media_type="text/css")


@app.get("/img/{filename}", include_in_schema=False)
def picture(filename: str):
    """Optional real car photos: ui/img/<model>.jpg|png|webp (letters, digits and - only)."""
    path = UI_DIR / "img" / filename
    if not re.fullmatch(r"[a-z0-9-]+\.(jpg|png|webp)", filename) or not path.is_file():
        raise HTTPException(status_code=404, detail="No picture with that name.")
    return FileResponse(path)


@app.get("/app.js", include_in_schema=False)
def script():
    return FileResponse(UI_DIR / "app.js", media_type="text/javascript")
