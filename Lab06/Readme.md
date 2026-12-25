# 🚗 Pakistan Used Cars Dataset

A comprehensive dataset containing listings of used cars across major cities in Pakistan. This dataset is ideal for Exploratory Data Analysis (EDA), market trend analysis, data visualization, and building machine learning models for used car price prediction.

---

## 📊 Dataset Overview

The dataset captures detailed information about used vehicles listed for sale in Pakistan, including their make, model, manufacturing year, mileage, engine capacity, transmission, fuel type, location, and asking price in PKR.

### Typical Columns

| Column Name | Description | Data Type |
| :--- | :--- | :--- |
| `company` / `make` | Car manufacturer (e.g., Toyota, Honda, Suzuki) | Categorical |
| `model` | Specific model name (e.g., Corolla, Civic, Alto) | Categorical |
| `year` | Year of manufacture / model year | Numerical |
| `price` | Listed selling price (in PKR) | Numerical |
| `mileage` | Total distance driven (in km) | Numerical |
| `engine_type` / `fuel` | Fuel type (e.g., Petrol, Diesel, Hybrid, CNG) | Categorical |
| `engine_capacity` | Engine size (in cc or kWh) | Numerical |
| `transmission` | Transmission type (Manual / Automatic) | Categorical |
| `body_type` | Vehicle category (Sedan, Hatchback, SUV, etc.) | Categorical |
| `color` | Exterior color of the car | Categorical |
| `city` / `location` | City where the car is listed (e.g., Lahore, Karachi, Islamabad) | Categorical |
| `assembly` | Local or Imported | Categorical |

*(Note: Adjust column names above if your CSV file uses slightly different headers.)*

---

## 🚀 Quick Start (Python)

Load and inspect the dataset using `pandas`:

```python
import pandas as pd

# Load the dataset
df = pd.read_csv('pakistan_used_cars.csv')

# View the first 5 rows
print(df.head())

# Check shape and column info
print(df.shape)
print(df.info())

# Summary statistics
print(df.describe())
```

---

## 🧹 Recommended Data Cleaning Steps

1. **Handle Missing Values:** Check for nulls in columns like `engine_capacity`, `mileage`, or `body_type` and impute or drop them as appropriate.
2. **Clean Numeric Columns:** Strip currency symbols (`PKR`, commas) from `price`, and units (`km`, `cc`) from `mileage` and `engine_capacity` if stored as strings.
3. **Remove Duplicates:** Drop duplicate car listings to avoid skewing analysis or model evaluation.
4. **Outlier Detection:** Filter out unrealistic prices or mileage values (e.g., placeholder entries like `0` or `99999999`).

---

## 💡 Project Ideas

- **Price Prediction:** Train regression models (Random Forest, XGBoost, LightGBM) to estimate fair market prices.
- **City-Wise Market Analysis:** Compare average car prices and demand across Lahore, Karachi, Islamabad, and other cities.
- **Brand Depreciation:** Analyze how quickly different brands (Toyota vs. Honda vs. Suzuki) lose value over time.
- **Transmission & Fuel Trends:** Explore the price gap between automatic and manual, or hybrid and petrol vehicles.

---
🤝 Contributing

Contributions, issues, and feature requests are welcome! If you find any data inconsistencies or would like to add updated scraped records, feel free to open an issue or submit a pull request.
---
## 📄 License & Usage

This dataset is shared for educational, research, and non-commercial analytical purposes. Please verify the original source's terms of use before commercial deployment.
