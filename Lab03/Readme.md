# 🚗 Lab 03 · Pandas for Data Manipulation and Cleaning

**Course:** CS-3105 Machine Learning Lab  
**Lab Instructor:** Engr. Muhammad Awais  
**Student:** Muneeba Arshad  
**Roll No:** 2024-SE-06  
**CLO 6** *(C-4 Analyze, PLO 2 Problem Analysis)*: *Analyze real-world datasets by applying data manipulation and visualization techniques.*

---

## 📁 Repository Structure

- `Lab03.ipynb` — Complete Jupyter notebook covering data loading, retrieval, cleaning (6 problem types), analysis, and reflection.
- `pakistan_used_cars.csv` — Raw dataset (24,973 rows × 9 columns) sourced from OLX Pakistan via Open Data Pakistan (*Pakistan Used Cars*, 2021).
- `pakistan_used_cars_clean.csv` — Cleaned and feature-engineered dataset (20,484 rows × 11 columns), ready for Lab 04.

---

## 📊 Dataset Overview

The dataset contains **24,973** real used-car advertisements from OLX Pakistan with **9 original columns**:
`Brand`, `Condition`, `Fuel`, `KMs Driven`, `Model`, `Price`, `Registered City`, `Transaction Type`, `Year`

Two formatting issues were intentionally included for practice:
- Some `Price` values stored as text (e.g., `'Rs 435,000'`)
- Some `Registered City` names in inconsistent case or with extra spaces

After cleaning and feature engineering, **2 new columns** were added (`Price_lakh` and `Age`), bringing the final saved dataset (`pakistan_used_cars_clean.csv`) to **(20,484, 11)**.

---

## 🧹 Data Cleaning Pipeline (Task 3)

All six types of real-world data problems were resolved in order without Python row loops:

1. **Missing Values:** Dropped 2,448 rows missing `Brand` or `Model`; filled missing `Registered City`, `Fuel`, and `Transaction Type` with `"Unknown"`; kept `Year` and `KMs Driven` as `NaN`.
2. **Formatting:** Cleaned `Registered City` with `.str.strip().str.title()` and stripped `"Rs"` and commas from `Price`.
3. **Data Types:** Converted `Price` to `int64` and `Year` to nullable `Int64`.
4. **Inconsistent Categories:** Standardized `"Sukkar"` → `"Sukkur"` (reducing unique cities from 62 to 61) and `"Corrolla Altis"` → `"Corolla Altis"`.
5. **Duplicates:** Identified and dropped 2,028 exact duplicate ads (20,497 rows remaining).
6. **Invalid Values:**
   - Set 2,852 impossible `KMs Driven` values (`< 100`, `> 1,000,000`, or placeholders `12345`/`123456`) to `NaN` — changing mean mileage from **131,160 km** to **93,265 km**.
   - Dropped 3 fake prices (`12,345,678` / `87,654,321`) and 10 Suzuki/Daihatsu ads priced above 5,000,000 PKR.
7. **Self-Check:** Final cleaned shape before adding derived columns is **(20,484, 9)**.

---

## 📈 Key Findings & Analysis (Task 4)

- **Top 5 Brands:** Suzuki (8,621), Toyota (4,535), Honda (3,025), Daihatsu (2,231), Nissan (694).
- **Top 5 Cities** *(excluding 2,040 "Unknown")*: Karachi (15,461), Lahore (1,601), Islamabad (777), Rawalpindi (119), Multan (88).
- **Median Price by Fuel Type (`Price_lakh`):**
  - Hybrid: **16.275 lakh**
  - Diesel: **13.000 lakh**
  - Petrol: **8.7525 lakh**
  - CNG: **3.850 lakh**
  - LPG: **1.575 lakh**
- **Corolla GLI Depreciation (2010–2018):** Median price rises from **12.25 lakh** (2010) to **23.20 lakh** (2018), averaging roughly **1.37 lakh (~7.7%) lost per year of age**.
- **Cash vs. Installment/Leasing:** Cash ads (19,634) have a median price of **6.9 lakh** (median age 13 yrs), while Installment/Leasing ads (850) have a median of **3.0 lakh** (median age 4 yrs, 44% New) — indicating installment ads likely list down payments or monthly installments rather than full vehicle prices.
- **High-Price Outliers:** Several top-5 most expensive ads (e.g., 2015 Prius at 357.5 lakh, 2007 Surf at 410 lakh, 2005 Land Cruiser at 520 lakh) appear inflated by ~10× (likely an extra zero) alongside repeated-digit placeholder mileages (`3,222`, `22,222`, `32,222`).

---

## 🚀 How to Run

1. Place `pakistan_used_cars.csv` in the same directory as `Lab03.ipynb` (or upload it to Google Colab).
2. Open `Lab03.ipynb` and select **Runtime → Restart and run all**.
3. The notebook will reproduce all outputs and export `pakistan_used_cars_clean.csv` (shape `(20484, 11)`).
4. **Submission path:** `ML-Lab-2024-SE-06/Lab03/Lab03.ipynb` (Due: Thursday 5 November 2026, 11:59 PM PKT).

---

## 📄 Data Source & Usage

Original dataset: *Pakistan Used Cars* (OLX Pakistan, Open Data Pakistan, 2021). Shared for educational and academic coursework purposes.
