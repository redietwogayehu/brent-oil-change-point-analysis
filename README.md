# Brent Oil Price Change Point Analysis

## Project Overview

This project analyzes how major geopolitical, economic, and energy-market events influence Brent crude oil prices.

The objective is to identify structural changes (change points) in Brent oil prices and investigate their relationship with major events such as:

* Geopolitical conflicts
* OPEC production decisions
* Economic crises
* International sanctions
* Global energy disruptions

The analysis is conducted for Birhan Energies to provide data-driven insights that support investors, policymakers, and energy-sector stakeholders.

---

# Business Objective

Oil prices are highly volatile and affected by global political and economic developments. This project aims to:

1. Identify significant structural breaks in Brent oil prices.
2. Quantify the magnitude of price changes around major events.
3. Associate detected changes with possible market drivers.
4. Provide interactive visualization tools for stakeholder analysis.

---

# Dataset

## Brent Oil Prices

Source dataset:

`data/BrentOilPrices.csv`

Description:

* Daily Brent oil prices
* Period: May 20, 1987 – September 30, 2022
* Variables:

| Column | Description                        |
| ------ | ---------------------------------- |
| Date   | Trading date                       |
| Price  | Brent crude oil price (USD/barrel) |

---

# Project Structure

```
brent-oil-change-point-analysis/

├── data/
│   ├── BrentOilPrices.csv
│   ├── oil_market_events.csv
│   └── final_change_point_analysis.csv

├── notebooks/
│   ├── 01_eda.ipynb
│   └── 02_change_point_model.ipynb

├── src/
│   ├── data_loader.py
│   ├── preprocessing.py
│   ├── eda.py
│   └── bayesian_model.py

├── dashboard/

├── reports/
│   ├── interim_report.md
│   └── final_report.md

├── requirements.txt
└── README.md
```

---

# Analysis Workflow

The project follows the following workflow:

1. Data Loading

   * Import Brent oil price data.
   * Convert dates into datetime format.
   * Validate data quality.

2. Exploratory Data Analysis

   * Analyze historical trends.
   * Examine volatility patterns.
   * Calculate log returns.
   * Perform stationarity testing.

3. Change Point Modeling

   * Apply Bayesian change point detection using PyMC.
   * Identify structural breaks.
   * Estimate before and after price regimes.

4. Event Association Analysis

   * Compare detected change points with major global events.
   * Quantify price impact.

5. Dashboard Development

   * Build Flask APIs.
   * Create React visualizations.
   * Provide interactive exploration.

---

# Technologies Used

## Programming

* Python 3.11
* Pandas
* NumPy
* Matplotlib
* Statsmodels

## Statistical Modeling

* PyMC
* ArviZ
* Bayesian inference
* MCMC sampling

## Development

* Jupyter Notebook
* GitHub
* Flask
* React

---

# Interim Progress

Completed:

✅ Data preparation
✅ Exploratory data analysis
✅ Log return calculation
✅ Stationarity testing using ADF test
✅ Event dataset preparation
✅ Bayesian change point modeling
✅ Initial event impact analysis

---

# Initial Findings

The analysis identified several structural breaks in Brent oil prices.

Examples:

| Event                    |  Impact |
| ------------------------ | ------: |
| Gulf War                 | +65.31% |
| Global Financial Crisis  | -21.31% |
| Fukushima Disaster       | +15.26% |
| OPEC Production Decision | -29.10% |
| COVID-19 Pandemic        | -57.53% |
| Oil Price Crash Recovery | +86.73% |
| Russia Ukraine War       | +24.30% |

---

# How to Run

Create environment:

```bash
python -m venv .venv
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run notebooks:

```bash
jupyter notebook
```

---

# Future Work

Future improvements include:

* Adding macroeconomic indicators
* Including production and demand variables
* Comparing Bayesian models
* Developing interactive stakeholder dashboard
* Exploring VAR and Markov Switching models

---

# Author

Rediet Wogayehu

Brent Oil Change Point Analysis Project
