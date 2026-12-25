# Python Basics Practice Notebook

## Overview

This repository contains a Jupyter Notebook covering fundamental Python concepts through 10 practical tasks. It includes exercises on arithmetic operations, string manipulation, nested data structure indexing, data type differences, and custom functions.

## Tasks Summary

| Task | Description | Key Concept |
| :--- | :--- | :--- |
| **Task 01** | Calculate $7^4$ (`2401`). | Exponentiation (`**`) |
| **Task 02** | Split `"Hi there Sam!"` into a list of words. | String `.split()` |
| **Task 03** | Print the diameter of Earth using string formatting. | String `.format()` |
| **Task 04** | Extract `"hello"` from a deeply nested list. | List indexing |
| **Task 05** | Extract `"hello"` from a deeply nested dictionary. | Dictionary & list indexing |
| **Task 06** | Explain the difference between a list (mutable) and a tuple (immutable). | Data structures |
| **Task 07** | Write `get_domain(email)` to extract the domain from an email address. | Functions & string splitting |
| **Task 08** | Write `find_dog(text)` to check if `"dog"` appears in a string (case-insensitive). | Membership (`in`) & `.lower()` |
| **Task 09** | Write `count_dog(text)` to count occurrences of `"dog"` (case-insensitive). | String `.count()` & `.lower()` |
| **Task 10** | Write `caught_speeding(speed, is_birthday)` to determine speeding tickets with a 5 mph birthday allowance. | Conditional logic (`if`/`elif`/`else`) |

## Prerequisites & Setup

* **Python 3** (tested with Python 3.14.6)
* **Jupyter Notebook** or **JupyterLab**

### Running Locally

1. Clone or download this repository.
2. Open a terminal in the project folder and launch Jupyter:

   ```bash
   jupyter notebook
   ```
3. Open the `.ipynb` notebook file and run the cells sequentially.

## Quick Note

* In **Task 03**, the variable is currently named `plant` instead of `planet`, though the formatted output still prints correctly as `"The diameter of Earth is 12742 kilometers."`.
