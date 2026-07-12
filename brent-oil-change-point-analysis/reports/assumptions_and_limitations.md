# Assumptions and Limitations

## Assumptions

The Brent oil price change point analysis is based on the following assumptions:

- **Data Quality Assumption:**  
  The Brent oil price dataset is assumed to be accurate, complete, and representative of global crude oil market behavior during the analysis period (1987-2022).

- **Data Frequency Assumption:**  
  Daily Brent oil prices are assumed to provide sufficient resolution for identifying major market regime changes and structural breaks.

- **Event Timing Assumption:**  
  The selected event dates represent approximate points when markets started reacting. Actual market reactions may occur before or after the official event date due to anticipation, announcements, or delayed responses.

- **Event Selection Assumption:**  
  The selected geopolitical, economic, and OPEC events represent some of the most influential factors affecting oil prices; however, they do not represent every possible market influence.

- **Modeling Assumption:**  
  Bayesian change point analysis assumes that significant changes in price behavior can be represented as shifts between different statistical regimes.

- **Window Selection Assumption:**  
  A 30-day window is used to measure price impact around identified events. This provides a consistent approach for comparing short-term market reactions.

- **Stationarity Assumption:**  
  Log returns are assumed to provide a more stable representation of price movements compared with raw prices, making them more suitable for statistical analysis.

---

# Limitations

## Correlation vs Causation

The analysis identifies temporal relationships between detected change points and major events, but temporal correlation does not prove causal impact.

For example, if a Brent oil price change point occurs shortly after an OPEC decision, this indicates that the event and price movement happened close together in time. However, it does not prove that the OPEC decision alone caused the price change.

Oil prices are influenced by multiple interacting factors, including:

- Global supply and demand changes
- OPEC production levels
- Economic growth conditions
- Inflation and interest rates
- Currency exchange rates
- Market speculation
- Inventory levels
- Other simultaneous geopolitical events

Therefore, the findings should be interpreted as evidence of association rather than confirmed causal relationships.

---

## Additional Modeling Limitations

- The current Bayesian change point model focuses mainly on changes in price levels and does not include external explanatory variables.

- The model may detect structural changes caused by multiple simultaneous factors rather than a single event.

- Event impact measurement does not fully capture long-term market adaptation after major disruptions.

- Additional variables such as GDP, inflation, exchange rates, production volumes, and inventory data would be required for stronger causal analysis.

- Future improvements could include multivariate models such as VAR, Markov Switching Models, or Bayesian models incorporating external economic indicators.