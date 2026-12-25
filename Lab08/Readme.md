# Lab 07 · Logistic Regression (Titanic Survival Prediction)

**Course:** CS-3105 Machine Learning Lab\
**Lab Instructor:** Engr. Muhammad Awais\
**Student:** Muneeba Arshad (`2024-SE-06`)\
**CLO 7 (C-3 Apply, PLO 4 Investigation):** *Apply machine learning algorithms and assess their performance using appropriate evaluation metrics.*

---

## 📌 Project Overview

This lab implements **Logistic Regression** to predict a binary outcome (`Survived`: 0 or 1) using the RMS Titanic passenger dataset. It covers the complete machine learning workflow:

* Exploratory Data Analysis (EDA) and handling missing values.
* Feature encoding (`pd.get_dummies`).
* Manual implementation of the **sigmoid function** to convert weighted sums into probabilities.
* Train/test splitting with stratification (`random_state=42`, `stratify=y`).
* Baseline comparison vs. single-feature and multi-feature Logistic Regression models.
* Model evaluation using **Confusion Matrix, Accuracy, Precision, Recall, F1-Score, and Log Loss** (both by formula and via `scikit-learn`).
* Classification threshold tuning (`0.5`, `0.4`, `0.3`) and predicting on unseen passenger data.

---

## 📂 Repository Structure

```text
ML-Lab-2024-SE-06/
└── Lab07/
    ├── Lab07.ipynb      # Main Jupyter Notebook with code, plots, and written answers
    ├── titanic.csv      # Dataset (891 passenger records, 12 columns)
    └── README.md        # Project documentation
```

---

## 📊 Dataset Summary

* **File:** `titanic.csv` (Kaggle public training set)
* **Shape:** `(891, 12)`
* **Target:** `Survived` (`1` = Survived, `0` = Did not survive)
* **Overall Survival Rate:** `342` survivors (`38.4%`)
* **Missing Values Identified:**
  * `Age`: 177
  * `Cabin`: 687 (dropped)
  * `Embarked`: 2 (dropped)

### Survival Breakdown (Task 1)

| Feature | Group | Survival Rate |
| :--- | :--- | :--- |
| **Sex** | Female | `74.2%` |
|  | Male | `18.9%` |
| **Pclass** | 1st Class | `63.0%` |
|  | 2nd Class | `47.3%` |
|  | 3rd Class | `24.2%` |

---

## 🛠️ Data Preprocessing (Task 2)

1. Retained only: `Survived`, `Pclass`, `Sex`, `Age`, `Fare`.
2. Imputed missing `Age` values with the **median age (`28.0`)**.
3. One-hot encoded `Sex` into `Sex_male` (`1` = male, `0` = female) using `drop_first=True`.
4. Final cleaned dataset shape: `(891, 5)` with `0` missing values.

---

## 📈 Key Results & Model Evaluation

Data was split **80/20** (`X_train`: 712 rows, `X_test`: 179 rows with `69` survivors).

### Model Comparison (Threshold = `0.5`)

| Model | Accuracy | Precision | Recall | F1-Score | Log Loss |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Baseline (Always 0)** | `0.615` | — | `0.000` | — | — |
| **Fare Only** | `0.637` | — | `0.217` | — | `0.655` |
| **4-Feature Model** | **`0.788`** | **`0.746`** | **`0.681`** | **`0.712`** | **`0.477`** |

### 4-Feature Model Coefficients

* **Intercept ($b_0$):** `4.5057`
* **`Pclass`:** `-1.1178`
* **`Sex_male`:** `-2.5096`
* **`Age`:** `-0.0338`
* **`Fare`:** `+0.0013`

### Confusion Matrix (Threshold = `0.5`)

* **True Negatives (TN):** `94`
* **False Positives (FP):** `16`
* **False Negatives (FN):** `22`
* **True Positives (TP):** `47`

### Threshold Tuning (Task 8)

| Threshold | TP | FP | FN | TN | Accuracy | Precision | Recall | F1-Score |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`0.5`** | 47 | 16 | 22 | 94 | `0.788` | **`0.746`** | `0.681` | `0.712` |
| **`0.4`** | 54 | 23 | 15 | 87 | `0.788` | `0.701` | `0.783` | **`0.740`** |
| **`0.3`** | 56 | 30 | 13 | 80 | `0.760` | `0.651` | **`0.812`** | `0.723` |

### Sample Predictions on New Passengers (Task 9)

* **3rd-class man, age 20, fare 7.25:** `11.7%` survival probability (`0.117`)
* **1st-class woman, age 17, fare 100:** `95.0%` survival probability (`0.950`)

---

## ⚙️ How to Run (Jupyter Notebook)

1. Clone this repository:

   ```bash
   git clone https://github.com/<your-username>/ML-Lab-2024-SE-06.git
   cd ML-Lab-2024-SE-06/Lab07
   ```
2. Install required Python packages:

   ```bash
   pip install numpy pandas matplotlib scikit-learn jupyter
   ```
3. Ensure `titanic.csv` is in the same folder as `Lab07.ipynb`.
4. Launch Jupyter Notebook:

   ```bash
   jupyter notebook Lab07.ipynb
   ```
5. Click **Kernel → Restart & Run All** to execute the notebook from start to finish.

---

## 📝 Reflection

Linear regression predicts any continuous number, whereas logistic regression passes the weighted sum through the sigmoid function to output a probability between `0` and `1` for binary classification. Accuracy alone can be misleading (the baseline scored `0.615` without identifying a single survivor). Precision measures how many predicted survivors actually survived, while recall measures how many actual survivors the model successfully found. Proper data preparation—handling missing values and encoding categorical text—was essential before training the model.
