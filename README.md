# Brent Oil Price Change Point Analysis

## Project Overview

This project analyzes structural changes (change points) in Brent crude oil prices and investigates how major geopolitical, economic, and energy-market events influence oil price behavior.

The project was developed for **Birhan Energies** to provide data-driven insights for investors, policymakers, and energy-sector stakeholders.

The main objectives are:

- Identify structural breaks in Brent oil prices.
- Detect significant market regime changes.
- Analyze price behavior before and after major events.
- Quantify event-driven price impacts.
- Provide an interactive dashboard for exploring results.

---

# Business Objective

Brent crude oil prices are influenced by global events such as:

- Geopolitical conflicts
- OPEC production decisions
- Economic crises
- International sanctions
- Energy market disruptions

This project helps answer:

- When did major structural changes occur?
- Which events correspond with significant price movements?
- How large was the impact of these events?

---

# Dataset

## Brent Oil Prices

Source:


data/BrentOilPrices.csv


Description:

| Column | Description |
|---|---|
| Date | Trading date |
| Price | Brent crude oil price (USD/barrel) |

Period:


May 20, 1987 - September 30, 2022


Additional datasets:


data/oil_market_events.csv
data/event_impact_analysis.csv


---

# Project Structure


brent-oil-change-point-analysis/

│
├── data/
│ ├── BrentOilPrices.csv
│ ├── oil_market_events.csv
│ ├── event_impact_analysis.csv
│ └── final_change_point_analysis.csv
│
├── notebooks/
│ ├── 01_eda.ipynb
│ └── 02_change_point_model.ipynb
│
├── src/
│ ├── data_loader.py
│ ├── preprocessing.py
│ ├── eda.py
│ └── bayesian_model.py
│
├── dashboard/
│
│ ├── backend/
│ │ ├── app.py
│ │ └── requirements.txt
│ │
│ └── frontend/
│ ├── src/
│ ├── package.json
│ └── vite.config.js
│
├── reports/
│
├── requirements.txt
└── README.md


---

# Analysis Workflow

## 1. Exploratory Data Analysis

Performed:

- Data quality validation
- Date conversion
- Trend analysis
- Volatility analysis
- Log return calculation
- Stationarity testing using Augmented Dickey-Fuller test

---

## 2. Bayesian Change Point Modeling

Implemented Bayesian change point detection using:

- PyMC
- Bayesian inference
- MCMC sampling
- ArviZ diagnostics

The model identifies periods where Brent oil prices transition into new market regimes.

---

## 3. Event Impact Analysis

Major events were compared with detected market changes.

Examples:

| Event | Impact |
|---|---:|
| Gulf War | +65.31% |
| Global Financial Crisis | -21.31% |
| Fukushima Disaster | +15.26% |
| OPEC Production Decision | -29.10% |
| COVID-19 Pandemic | -57.53% |
| Oil Price Crash Recovery | +86.73% |
| Russia Ukraine War | +24.30% |

---

# Interactive Dashboard

The project includes a Flask + React dashboard for exploring:

- Brent oil price trends
- Major market events
- Event price impacts

## Dashboard Architecture


React Frontend
|
|
Flask REST API
|
|
CSV Analysis Results


---

# Backend API

The Flask backend provides three APIs.

## Oil Prices

Endpoint:


GET /prices


Returns historical Brent oil prices.

---

## Market Events

Endpoint:


GET /events


Returns major geopolitical and economic events.

---

## Event Impact

Endpoint:


GET /impact


Returns before/after event price analysis.

---

# Running the Dashboard

## Backend

Navigate:


cd dashboard/backend


Activate environment:


source ../../.venv/bin/activate


Install dependencies:


pip install -r requirements.txt


Run Flask:


python app.py


Backend runs:


http://127.0.0.1:5000


---

## Frontend

Open another terminal:


cd dashboard/frontend


Install dependencies:


npm install


Start React application:


npm run dev


Frontend runs:


http://localhost:5173


---

# Technologies Used

## Programming

- Python 3.11
- Pandas
- NumPy
- Matplotlib
- Statsmodels

## Statistical Modeling

- PyMC
- ArviZ
- Bayesian Change Point Detection
- MCMC Sampling

## Dashboard

Backend:

- Flask
- Flask-CORS

Frontend:

- React
- Vite
- Axios
- Recharts

## Development

- Git
- GitHub
- Jupyter Notebook

---

# Initial Findings

The analysis identified multiple structural breaks associated with major global events.

Key observations:

- Geopolitical conflicts increased uncertainty and caused price spikes.
- Economic crises caused significant demand-driven declines.
- OPEC decisions created major market regime shifts.
- COVID-19 produced the largest observed market disruption.

---

# Future Improvements

Potential improvements:

- Add macroeconomic indicators.
- Include production and demand variables.
- Compare Bayesian models.
- Add real-time oil price data.
- Deploy dashboard using cloud infrastructure.
- Explore VAR and Markov Switching models.

---

# Author

**Rediet Wogayehu**

Brent Oil Change Point Analysis Project
