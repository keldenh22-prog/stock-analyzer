# Stock Analyzer

A browser-based stock analysis dashboard. Enter any ticker symbol to see key statistics, financials, and quarterly performance charts for the past four quarters.

## Features

- Company overview: market cap, P/E, EPS, 52-week range, beta, dividend yield
- Quarterly revenue & net income (bar chart)
- EPS reported vs. estimated with beat/miss coloring (bar + line chart)
- Gross profit / operating income trends (line chart)
- Earnings surprise summary badges
- Demo mode for AAPL, MSFT, GOOGL (no API key needed)
- Session caching to minimize API calls

## Setup

1. Open `index.html` in your browser
2. On first use, enter your free [Alpha Vantage API key](https://www.alphavantage.co/support/#api-key)
3. Type any ticker symbol and click **Analyze**

> **Demo mode:** Search for `AAPL`, `MSFT`, or `GOOGL` without an API key to try the app with built-in mock data.

## API Limits

Alpha Vantage free tier: 25 requests/day (~6 full stock lookups). The app caches results per session to avoid repeat calls.
