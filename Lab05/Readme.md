# Lab 05 · Simple Linear Regression

**Course:** CS-3105 Machine Learning Lab  
**Instructor:** Engr. Muhammad Awais  
**Student:** Muneeba Arshad (`2024-SE-06`)  
**CLO 7** (C-3 Apply, PLO 4 Investigation): *Apply machine learning algorithms and assess their performance using appropriate evaluation metrics.*

---

## Objective
Build a complete used-car price predictor on real-world data by preparing and exploring the dataset, splitting it into train/test sets, implementing **Simple Linear Regression** from scratch using the **Ordinary Least Squares (OLS)** method in NumPy, verifying it with `scikit-learn`, evaluating its performance on unseen ads, and visualizing the fitted line and residuals.

---

## Dataset
* **File:** `pakistan_used_cars_clean.csv` (cleaned OLX Pakistan used-car ads from Lab 03 — Open Data Pakistan, 2021)
* **Full Dataset Shape:** `20,484` rows × `11` columns
* **Columns:** `Brand`, `Condition`, `Fuel`, `KMs Driven`, `Model`, `Price`, `Registered City`, `Transaction Type`, `Year`, `Price_lakh`, `Age`
* **Filtered Subset (`gli`):** `796` rows × `11` columns  
  * `Model == "Corolla GLI"`
  * `Transaction Type == "Cash"`
  * `Year` between `2005` and `2018`
  * `Price_lakh` between `5` and `40`

---

## Summary of Tasks & Results

### 1. Data Exploration
* **Age (years):** mean `6.446`, std `3.108`, min `2.000`, max `15.000`
* **Price (lakh PKR):** mean `16.586`, std `3.984`, min `6.543`, max `30.000`
* **Correlation (`Age` vs `Price_lakh`):** `-0.896` (strong negative linear relationship)

### 2. Feature Selection & Train/Test Split
* **Feature (`X`):** `Age` — shape `(796, 1)`
* **Target (`y`):** `Price_lakh` — shape `(796,)`
* **Split:** 80% Train / 20% Test (`random_state=42`)
  * `X_train`: `(636, 1)`, `y_train`: `(636,)`
  * `X_test`: `(160, 1)`, `y_test`: `(160,)`

### 3. Least Squares Regression (NumPy vs. scikit-learn)
Computed on the training set only (`x̄ = 6.3821` years, `ȳ = 16.6533` lakh):

| Parameter | NumPy (OLS Formula) | scikit-learn (`LinearRegression`) | Match (`np.isclose`) |
| :--- | :---: | :---: | :---: |
| **Slope (`b₁` / `coef_`)** | `-1.1460` lakh/year | `-1.14595569` lakh/year | `True` |
| **Intercept (`b₀` / `intercept_`)** | `23.9669` lakh | `23.96690099` lakh | `True` |

**Fitted Equation:**
$$\text{Price\_lakh} = 23.967 - 1.146 \times \text{Age}$$

* **Slope:** Each additional year of age lowers the expected price by approximately **1.15 lakh PKR** (≈ Rs 114,596).
* **Intercept:** Predicted price at age `0` is **23.97 lakh PKR** (extrapolated beyond the minimum observed age of 2 years).

### 4. Model Evaluation (Test Set)

| Metric | Linear Regression Model | Baseline (Training Mean = `16.653` lakh) |
| :--- | :---: | :---: |
| **MAE** | `1.1849` lakh | `3.5044` lakh |
| **MSE** | `2.7043` lakh² | — |
| **RMSE** | `1.6445` lakh | — |
| **R² (Test)** | `0.8452` | `-0.0064` |
| **R² (Train)** | `0.7897` | — |

* **Verification:** NumPy formulas and `sklearn.metrics` match exactly (`True` for MAE, MSE, and R²).
* **Overfitting Check:** Train R² (`0.7897`) and Test R² (`0.8452`) are close (gap = `-0.0555`), indicating **no overfitting**.
* **Improvement over Baseline:** MAE is reduced by **66.2%** compared to predicting the mean price.

### 5. Visualizations
* **Scatter Plot (Task 1e):** `Price_lakh` vs. `Age` for all 796 filtered Corolla GLI ads.
* **Fitted Line Plot (Task 6a):** Training ads, test ads, and the least squares regression line.
* **Residual Plot (Task 6b):** Test set residuals plotted against predicted prices.

---

## Tech Stack
* Python 3
* `numpy`
* `pandas`
* `matplotlib`
* `scikit-learn`

---

## How to Run
1. Place `pakistan_used_cars_clean.csv` in the same directory as `Lab05.ipynb`.
2. Install dependencies if needed:
   ```bash
   pip install numpy pandas matplotlib scikit-learn
   Open Lab05.ipynb in Jupyter Notebook or Google Colab.

Run Runtime → Restart and run all to reproduce all outputs and plots.
