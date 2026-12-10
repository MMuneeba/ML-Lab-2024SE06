# Used-Car Price Estimator

A small web app that estimates the price of a used car in Pakistan. You pick a car, its model year, kilometres driven and fuel type, and the app shows an estimated price in PKR, a price range, and a photo of that car.

The model comes from **Lab 06** (multiple Linear Regression). It is saved, served by a **FastAPI** API, and used by a simple **HTML / CSS / JavaScript** page.

**Live links**

| Link | What it is |
| --- | --- |
| https://car-price-estimator-bsb3.vercel.app/ | The web app (live demo) |
| https://car-price-estimator-bsb3.vercel.app/health | Health check: shows whether the model is loaded |
| https://car-price-estimator-bsb3.vercel.app/docs | Interactive API documentation (try `POST /predict` here) |

**Author:** Muneeba Arshad, BSc Software Engineering, University of Azad Jammu & Kashmir (UAJK)

---

## What it does

1. Choose a **brand and model** (six cars are supported).
2. Enter the **model year** (2005 to 2018), **kilometres driven** and **fuel** (Petrol or CNG).
3. Get an **estimated price**, a **price range** and any **cautions** (for example, unusually high mileage).
4. The photo changes with the car **and** the model year, so a 2008 Corolla and a 2016 Corolla show different shapes.

### Supported cars

| Car | Years in the data |
| --- | --- |
| Suzuki Mehran VXR | 2005 - 2018 |
| Suzuki Alto | 2005 - 2018 |
| Suzuki Cultus VXR | 2005 - 2018 |
| Honda City IVTEC | 2005 - 2018 |
| Honda Civic VTi Oriel Prosmatec | 2005 - 2018 |
| Toyota Corolla GLI | 2005 - 2018 |

---

## How it works

```
Lab06.ipynb  ──►  saved-model/  ──►  api/ (FastAPI)  ◄──  ui/ (HTML, CSS, JS)
```

| Path | Purpose |
| --- | --- |
| `Lab06.ipynb` | Lab 06 tasks 1-8, plus Task 9 which saves the model |
| `pakistan_used_cars_clean.csv` | Cleaned used-car ads used for training |
| `saved-model/` | `model.joblib`, `metadata.json`, `input_schema.json`, `metrics.json` |
| `api/main.py` | Routes: `GET /health`, `GET /options`, `POST /predict`; also serves the web page |
| `api/schemas.py` | Checks the input (known model, year 2005-2018, km 1,000-300,000, Petrol/CNG) |
| `api/service.py` | Loads the model once, builds the estimate, range and cautions |
| `ui/` | `index.html`, `styles.css`, `app.js`: the form and result screen |
| `ui/img/` | Car photos (see below) |
| `app.py` | Entry point used by Vercel |
| `tests/` | Tests for good and bad requests |
| `Dockerfile`, `render.yaml` | Optional deployment on Docker or Render |

---

## Car photos

Photos are optional. If a photo is missing, the app shows a drawn illustration instead, so nothing breaks.

Put photos in `ui/img/` and name them **`<car>-<first year of that shape>.webp`**. `.jpg` and `.png` also work. The app picks the photo with the biggest start year that is not later than the chosen model year.

| Car | Files | Years covered |
| --- | --- | --- |
| Corolla | `corolla-2005`, `corolla-2009`, `corolla-2014` | 2005-08, 2009-13, 2014-18 |
| Civic | `civic-2006`, `civic-2012`, `civic-2016` | 2006-11, 2012-15, 2016-18 |
| City | `city-2005`, `city-2009`, `city-2015` | 2005-08, 2009-14, 2015-18 |
| Alto | `alto-2005` | all years |
| Cultus | `cultus-2005`, `cultus-2017` | 2005-16, 2017-18 |
| Mehran | `mehran-2005` | all years |

The list of start years is the `GENERATIONS` table at the top of `ui/app.js`. If you add or change a photo, edit that table to match.

Photo tips: side or three-quarter view, transparent background, same size for every photo (800 x 400 here), under 300 KB. If photos come from PakWheels, Wikimedia Commons or a company press site, check their licence and credit the source.

---

## Run it locally

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn api.main:app --reload
```

Open http://127.0.0.1:8000 for the page, or http://127.0.0.1:8000/docs for the interactive API docs.

---

## API

`POST /predict`

```json
{ "model": "Civic", "year": 2014, "km": 85000, "fuel": "Petrol" }
```

Returns an estimate in PKR and lakh, a price range, a list of warnings, and the model version. Wrong input returns HTTP 422 with a message saying what to fix.

`GET /options` lists the allowed choices (the form is filled from it). `GET /health` says whether the model is loaded.

---

## Tests

```bash
pip install -r requirements-dev.txt
python -m pytest tests
```

---

## Deploy

### Vercel (used for this project)

1. Push this project to a GitHub repository with `app.py`, `api/`, `ui/` and `saved-model/` at the **top level** of the repo.
2. On https://vercel.com choose **Add New, Project**, import the repository and keep Root Directory as `./`.
3. Click **Deploy**. Vercel finds `app.py` and `requirements.txt` by itself.
4. After each change pushed to GitHub, Vercel deploys again automatically. Use `Ctrl + Shift + R` to see the new version.

### Render or Docker (optional)

Use the included `Dockerfile` (health check path `/health`). `render.yaml` has the Render settings.

---

## Retrain the model

Put `pakistan_used_cars_clean.csv` next to `Lab06.ipynb` and run all cells. Task 9 rewrites `saved-model/`. If library versions change, update `requirements.txt` to match `saved-model/metadata.json`.

---

## Limits of the model

- Trained on **3,828 cash ads** for the six cars above, model years 2005-2018, petrol or CNG, prices of 1-40 lakh and 1,000-300,000 km.
- It is a **Linear Regression**: one shared effect of age and one of kilometres for all cars, plus a different base level for each car.
- On unseen test ads (766) the overall error is about **1.24 lakh** (MAE) and R² is about **0.90**. Civic estimates are the least accurate (about 3.4 lakh error).
- The price range is the estimate plus or minus the typical test error of that car. About 58 % of real test prices fell inside it, so treat it as a guide, not a guarantee.
- The ads are older listings (Age = 2020 minus year), so today's market prices can differ.
- Photos are for illustration. The price does not depend on the photo.

---

## Tools used

Python, scikit-learn, pandas, FastAPI, Uvicorn, Pydantic, HTML, CSS, JavaScript, GitHub, Vercel.
