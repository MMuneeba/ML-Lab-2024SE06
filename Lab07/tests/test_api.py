"""API checks for good and bad requests: python -m pytest tests  (needs fastapi, httpx)"""
import pytest

pytest.importorskip("fastapi")
pytest.importorskip("httpx")
from fastapi.testclient import TestClient  # noqa: E402

from api.main import app  # noqa: E402

GOOD = {"model": "Civic", "year": 2016, "km": 60000, "fuel": "Petrol"}


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:          # the with-block runs start-up, which loads the model
        yield c


def test_health(client):
    r = client.get("/health")
    assert r.status_code == 200 and r.json()["model_loaded"] is True


def test_options(client):
    o = client.get("/options").json()
    assert len(o["models"]) == 6 and o["fuels"] == ["Petrol", "CNG"]
    assert o["years"] == {"min": 2005, "max": 2018}


def test_predict_ok(client):
    r = client.post("/predict", json=GOOD)
    assert r.status_code == 200
    body = r.json()
    assert body["currency"] == "PKR" and body["estimate_lakh"] == pytest.approx(20.01, abs=0.01)
    assert set(body) >= {"estimate_pkr", "estimate_lakh", "currency", "price_range", "warnings"}


@pytest.mark.parametrize("change", [
    {"model": "Ferrari"}, {"year": 1990}, {"year": 2030}, {"km": 50}, {"km": 900000},
    {"fuel": "Diesel"}, {"year": "abc"},
])
def test_bad_requests_are_explained(client, change):
    r = client.post("/predict", json={**GOOD, **change})
    assert r.status_code == 422 and r.json()["detail"]


def test_missing_field(client):
    r = client.post("/predict", json={k: v for k, v in GOOD.items() if k != "km"})
    assert r.status_code == 422


def test_home_page_is_served(client):
    r = client.get("/")
    assert r.status_code == 200 and "Used car price estimator" in r.text
