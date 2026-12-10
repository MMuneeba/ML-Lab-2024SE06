"""Model-level checks (no web framework needed): python -m pytest tests"""
import pytest

from api.service import ModelService


@pytest.fixture(scope="module")
def svc():
    return ModelService()


def test_matches_lab06_task7c(svc):
    # the three cars predicted in Lab06 Task 7c (20.01, 4.93, 12.37 lakh)
    assert svc.predict("Civic", 2016, 60000, "Petrol")["estimate_lakh"] == pytest.approx(20.01, abs=0.01)
    assert svc.predict("Mehran VXR", 2012, 90000, "CNG")["estimate_lakh"] == pytest.approx(4.93, abs=0.01)
    assert svc.predict("Cultus VXR", 2017, 30000, "Petrol")["estimate_lakh"] == pytest.approx(12.37, abs=0.01)


def test_answer_shape_and_units(svc):
    r = svc.predict("Civic", 2014, 85000, "Petrol")
    assert r["currency"] == "PKR"
    assert r["estimate_pkr"] % 1000 == 0
    assert r["price_range"]["low_pkr"] < r["estimate_pkr"] < r["price_range"]["high_pkr"]


def test_older_car_is_cheaper(svc):
    assert svc.predict("Corolla GLI", 2010, 80000, "Petrol")["estimate_pkr"] < \
           svc.predict("Corolla GLI", 2016, 80000, "Petrol")["estimate_pkr"]


def test_cautions(svc):
    assert any("City IVTEC" in w or "Honda City" in w for w in svc.predict("City IVTEC", 2015, 60000, "Petrol")["warnings"])  # < 300 ads
    assert any("CNG" in w for w in svc.predict("Civic", 2015, 60000, "CNG")["warnings"])                                      # rare fuel
    assert any("mileage" in w.lower() for w in svc.predict("Alto", 2015, 290000, "Petrol")["warnings"])                       # very high km


def test_price_never_below_training_minimum(svc):
    r = svc.predict("Mehran VXR", 2005, 300000, "CNG")
    assert r["estimate_lakh"] >= 1
