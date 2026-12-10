# Used-car price estimator (Lab 06 model → API → web page)

Lab 06's multiple Linear Regression (Age, mileage, fuel and car model → price in lakh PKR) packaged as a small web service.

```
Lab06.ipynb  (Task 9)  ──►  saved-model/  ──►  api/ (FastAPI)  ◄──  ui/ (HTML · CSS · JS)
```

| Path | Job |
| --- | --- |
| `Lab06.ipynb` | Lab 06 tasks 1–8 plus **Task 9**, which saves the model |
| `saved-model/` | `model.joblib` (preparation + Linear Regression), `metadata.json`, `input_schema.json`, `metrics.json` |
| `api/main.py` | routes `GET /health`, `GET /options`, `POST /predict`; also serves the web page |
| `api/schemas.py` | checks the car details (known model, year 2005–2018, km 1,000–300,000, Petrol/CNG) |
| `api/service.py` | opens the model once, builds the estimate, price range and cautions |
| `ui/` | `index.html`, `styles.css`, `app.js`: the form and result screen |
| `tests/` | good and bad requests |
| `Dockerfile`, `render.yaml` | deployment |

## Run it locally
```bash
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn api.main:app --reload
```
Open http://127.0.0.1:8000 (page) or http://127.0.0.1:8000/docs (interactive API docs).

## API
`POST /predict`
```json
{ "model": "Civic", "year": 2014, "km": 85000, "fuel": "Petrol" }
```
returns
```json
{ "estimate_pkr": 1836000, "estimate_lakh": 18.36, "currency": "PKR",
  "price_range": { "low_pkr": 1496000, "high_pkr": 2176000, "basis": "typical error of this model on unseen ... ads: about 3.4 lakh" },
  "warnings": [], "version": "used-car-price-linear-regression <date>" }
```
Bad input gets HTTP 422 with a message saying what to fix. `GET /options` lists the allowed choices (the form is filled from it), `GET /health` says whether the model is loaded.

## Retrain / re-save
Put `pakistan_used_cars_clean.csv` next to `Lab06.ipynb`, run all cells (Restart and run all). Task 9 rewrites `saved-model/`. If the library versions change, update `requirements.txt` to match `saved-model/metadata.json`.

## Tests
```bash
pip install -r requirements-dev.txt
python -m pytest tests
```

## Deploy (Render, free, one URL for page + API)
1. Push this folder to a **public GitHub repository**.
2. On https://render.com: **New → Web Service →** connect the repository → Language/Runtime **Docker** → plan **Free** → Health Check Path `/health` → **Create Web Service**.
3. When the build is green, your URL is `https://<name>.onrender.com`. Open it for the page, `/docs` for the API.
   The free plan sleeps after ~15 minutes idle, so the first request after a pause can take up to a minute.

The same Dockerfile also works on Railway, Fly.io or a Hugging Face *Docker* Space (set the port to 7860 there, or set `PORT`).

## Limits of the model
Trained on six car models (Mehran VXR, Alto, Cultus VXR, City IVTEC, Civic VTi Oriel Prosmatec, Corolla GLI), cash ads from 2005–2018, petrol or CNG, 1–40 lakh. One shared slope for age and one for kilometres across all car models, so estimates are a guide: overall test MAE ≈ 1.24 lakh, R² ≈ 0.90 (Civic ads are the least accurate, ≈ 3.4 lakh).
The price range shown is the estimate ± the typical test error of that car model; on the test ads about 58 % of real prices fell inside it, so it is a guide, not a guarantee. The ads are older listings (Age = 2020 − year), so current market prices can differ.
