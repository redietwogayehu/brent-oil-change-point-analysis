from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os


# Create Flask app
app = Flask(__name__)
CORS(app)


# ==========================
# Load datasets
# ==========================

BASE_PATH = "../../data"


def load_csv(filename):
    path = os.path.join(BASE_PATH, filename)

    if not os.path.exists(path):
        print(f"❌ File not found: {path}")
        return pd.DataFrame()

    try:
        df = pd.read_csv(path)

        print("\nLoaded:", filename)
        print("Rows:", len(df))
        print(df.head())

        return df

    except Exception as e:
        print(f"❌ Error loading {filename}: {e}")
        return pd.DataFrame()



oil_df = load_csv("BrentOilPrices.csv")

events_df = load_csv("oil_market_events.csv")

# Updated dashboard impact dataset
impact_df = load_csv("event_impact_analysis.csv")



# ==========================
# Home API
# ==========================

@app.route("/")
def home():

    return jsonify({
        "message": "Brent Oil Change Point Dashboard API",
        "available_endpoints": [
            "/prices",
            "/events",
            "/impact"
        ]
    })



# ==========================
# API 1: Oil Prices
# ==========================

@app.route("/prices")
def prices():

    return jsonify(
        oil_df.to_dict(orient="records")
    )



# ==========================
# API 2: Events
# ==========================

@app.route("/events")
def events():

    return jsonify(
        events_df.to_dict(orient="records")
    )



# ==========================
# API 3: Event Impact
# ==========================

@app.route("/impact")
def impact():

    return jsonify(
        impact_df.to_dict(orient="records")
    )



# ==========================
# Run application
# ==========================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )