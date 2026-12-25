# Lab 02: NumPy for Numerical Computing (CS-3105)

**Course:** CS-3105 Machine Learning Lab\
**Instructor:** Engr. Muhammad Awais\
**Student:** Muneeba Arshad (`2024-SE-06`)\
**CLO 5:** *(C-3 Apply, PLO 5 Modern Tool Usage)* — Use Python programming and tools to perform data handling and basic operations.

## Overview

This repository contains the completed Jupyter Notebook (`Lab02.ipynb`) for Lab 02, focusing on vectorized numerical computing with **NumPy** without relying on Python loops. The lab covers array creation, randomness, reshaping, slicing, and real-world data analysis across four datasets.

## Datasets Used

* **D1 — Census 2023:** Pakistan Bureau of Statistics (PBS), 7th Population and Housing Census (provinces, ICT, AJK, GB).
* **D2 — Climate Normals (1991–2020):** PMD / WMO mean daily maximum temperature ($^\circ\text{C}$) and rainfall ($\text{mm}$) for 5 major cities.
* **D3 — CPI Inflation:** Pakistan Economic Survey 2024–25, Chapter 7, Fig 7.1 (PBS year-on-year % for FY2024 vs. FY2025).
* **D4 — Lab Marks:** Sample section marks for 10 students.

## Tasks Summary

| Task | Topic | Key Highlights & Outputs |
| :--- | :--- | :--- |
| **Task 1** | Setup | Imported `numpy` as `np` and verified version (`2.4.6`). |
| **Task 2** | Creating Arrays | Attendance (`zeros`), fee paid (`ones`), grace marks (`full`), roll numbers (`arange`), 3×3 seat map (`reshape`), and identity matrix (`eye`). |
| **Task 3** | Randomness & Reproducibility | Seeded random draws (`2026`, `42`), simulated 10,000 Ludo dice rolls (`P(six) = 0.1657`), and counted 265 back-to-back sixes without loops. |
| **Task 4** | Spacing & Reshaping | Generated 10×10 scaled grid, 20 `linspace` points, and reshaped Lahore rainfall into 4 quarters (wettest: **Q3** with `454.3 mm`). |
| **Task 5** | Indexing & Slicing | Exam hall 5×5 seat selections with invigilator descriptions, total sum (`325`), and standard deviation (`7.21`). |
| **Task 6** | Census 2023 Analysis | Total population (`247,541,947`), shares, units $> 20\text{M}$, and 2017–2023 annual growth rates (fastest: **Balochistan** at `3.19%`; slowest: **AJK** at `1.15%`). |
| **Task 7** | Climate Analysis | Yearly means, hottest months, months $> 35^\circ\text{C}$, Fahrenheit conversion, and monsoon share (**Islamabad** wettest at `763.0 mm`; **Karachi** highest share at `73.8%`). |
| **Task 8** | Inflation Analysis | Average CPI fell from `26.22%` (FY2024) to `4.87%` (FY2025), biggest monthly drop in **Jan** (`25.9` percentage points), and categorized FY2025 with `np.where`. |
| **Task 9** | Grace Marks | Added 5 grace marks capped at 100 (`np.clip`), pass rate reached `90.0%`, identified students saved by grace (indices `[0, 6]`), and computed z-scores. |
| **Task 10** | Image as an Array | Drew an 8×8 digit `7` using slicing, then applied horizontal flip (`fliplr`), inversion, cropping, brightening (`clip`), and pixel counting (`11` white pixels). |
| **Task 11** | Reflection | Summarized key insights from Census, Climate, and Inflation datasets, and highlighted how `np.sum(tmax > 35, axis=1)` replaced nested loops. |

## Prerequisites & Running Locally

* **Python 3** (tested with Python 3.14.6)
* **NumPy** (`pip install numpy`)
* **Matplotlib** (`pip install matplotlib`) — used for optional image display in Task 10
* **Jupyter Notebook** or **JupyterLab**

```bash
jupyter notebook Lab02.ipynb
```
Run Runtime → Restart and run all to reproduce all outputs and plots.

