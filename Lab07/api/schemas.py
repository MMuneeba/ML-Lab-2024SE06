"""Describes the car details the API accepts and the answer it returns."""
import json
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field, field_validator

_SCHEMA = json.loads(
    (Path(__file__).resolve().parent.parent / "saved-model" / "input_schema.json").read_text()
)
_FIELDS = _SCHEMA["fields"]
MODELS = [c["value"] for c in _FIELDS["model"]["choices"]]
YEAR, KM = _FIELDS["year"], _FIELDS["km"]


class CarIn(BaseModel):
    model: str = Field(..., examples=["Civic"], description="Car model, one of GET /options")
    year: int = Field(..., ge=YEAR["min"], le=YEAR["max"], examples=[2014])
    km: float = Field(..., ge=KM["min"], le=KM["max"], examples=[85000], description="Kilometres driven")
    fuel: Literal["Petrol", "CNG"]

    @field_validator("model")
    @classmethod
    def known_model(cls, v: str) -> str:
        if v not in MODELS:
            raise ValueError(f"Unsupported car model. Choose one of: {', '.join(MODELS)}")
        return v


class PriceRange(BaseModel):
    low_pkr: int
    high_pkr: int
    basis: str


class PredictOut(BaseModel):
    estimate_pkr: int
    estimate_lakh: float
    currency: Literal["PKR"] = "PKR"
    price_range: PriceRange
    warnings: list[str]
    version: str
