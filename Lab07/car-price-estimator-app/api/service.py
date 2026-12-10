"""Opens the saved model once and turns car details into a price estimate."""
import json
from pathlib import Path

import joblib
import pandas as pd

MODEL_DIR = Path(__file__).resolve().parent.parent / "saved-model"
LIMITED_ADS = 300      # fewer training ads than this -> show a caution
RARE_SHARE = 0.05      # a fuel type used by fewer than 5 % of a model's ads -> show a caution


class ModelService:
    def __init__(self, model_dir: Path = MODEL_DIR):
        self.pipeline = joblib.load(model_dir / "model.joblib")        # loaded once, reused for every request
        self.schema = json.loads((model_dir / "input_schema.json").read_text())
        self.metrics = json.loads((model_dir / "metrics.json").read_text())
        self.metadata = json.loads((model_dir / "metadata.json").read_text())
        self._labels = {c["value"]: c["label"] for c in self.schema["fields"]["model"]["choices"]}

    def options(self) -> dict:
        f = self.schema["fields"]
        return {
            "models": [{**c, "limited_data": c["ads"] < LIMITED_ADS} for c in f["model"]["choices"]],
            "years": f["year"],
            "km": f["km"],
            "fuels": f["fuel"]["choices"],
            "currency": "PKR",
            "age_note": f"Age is counted as {self.schema['age_reference_year']} minus the model year, as in the training data.",
        }

    def predict(self, model: str, year: int, km: float, fuel: str) -> dict:
        row = pd.DataFrame([{
            "Age": self.schema["age_reference_year"] - year,
            "KM_k": km / 1000,
            "CNG": int(fuel == "CNG"),
            "Model": model,
        }])
        raw = float(self.pipeline.predict(row)[0])

        pm = self.metrics["per_model"][model]
        floor = self.schema["price_range_lakh"]["min"]
        label = self._labels[model]
        warnings = []

        est = raw
        if raw < floor:                                    # a straight line can dip below any real price
            est = floor
            warnings.append(f"The model's raw estimate was below {floor} lakh, the lowest price it learned from, "
                            f"so {floor} lakh is shown. Treat it as 'very cheap', not as an exact price.")
        if pm["ads"] < LIMITED_ADS:
            warnings.append(f"Only {pm['ads']} {label} ads were used to train the model, so this estimate is less reliable.")
        if km > pm["km_p95"]:
            warnings.append(f"This mileage is higher than for 95% of the {label} ads the model learned from "
                            f"({pm['km_p95']:,.0f} km), so the estimate is less reliable.")
        elif km < pm["km_p5"]:
            warnings.append(f"This mileage is lower than for 95% of the {label} ads the model learned from "
                            f"({pm['km_p5']:,.0f} km), so the estimate is less reliable.")
        share = pm["cng_share"] if fuel == "CNG" else 1 - pm["cng_share"]
        if share < RARE_SHARE:
            warnings.append(f"Only {share * 100:.1f}% of the {label} ads were {fuel}, so the effect of the fuel type is not reliable.")

        mae = pm["test_mae_lakh"]
        return {
            "estimate_pkr": int(round(est * 100)) * 1000,                  # nearest 1,000 PKR
            "estimate_lakh": round(est, 2),
            "currency": "PKR",
            "price_range": {
                "low_pkr": int(round(max(est - mae, floor) * 100)) * 1000,
                "high_pkr": int(round((est + mae) * 100)) * 1000,
                "basis": f"typical error of this model on unseen {label} ads: about {mae:.1f} lakh",
            },
            "warnings": warnings,
            "version": f"{self.metadata['name']} {self.metadata['saved_on']}",
        }
