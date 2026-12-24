// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 223.89,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 223.89,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 223.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 362.62,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 362.62,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 362.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 260.9,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 260.9,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 260.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 201.18,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 201.18,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 201.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 273.24,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 273.24,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 273.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 11.58,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 11.58,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 11.58,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 399.65,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 399.65,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 399.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 302.54,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 302.54,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 302.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 311.43,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 311.43,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 311.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 83.29,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.29,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 141.3,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 141.3,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 141.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 137.75,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 137.75,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 137.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 90.51,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 90.51,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 90.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 30.4,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 30.4,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 30.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 281.66,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 281.66,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 281.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.92,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.92,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.1,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.1,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.1,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 75.37,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.37,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 104.96,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 104.96,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 104.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 55.7,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.7,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.46,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.46,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 24.6,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.6,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 150.71,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 150.71,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 150.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 66.9,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 66.9,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 66.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.5,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.5,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 443.03,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 443.03,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 443.03,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 279,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 279,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 279,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 115.06,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 115.06,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 115.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 436,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 436,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 436,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 224.59,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 224.59,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 224.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.28,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.28,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 620.56,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 620.56,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 620.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 181.28,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 181.28,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 181.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 43.01,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 43.01,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 43.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 35.21,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.21,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 66.85,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 66.85,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 66.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1517.36,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1517.36,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1517.36,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.87,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.87,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 194.63,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 194.63,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 194.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 22.52,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.52,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1449.62,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1449.62,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1449.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 164.58,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.58,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.58,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 64.75,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.75,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 75.22,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.22,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 171.42,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 171.42,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 171.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 26.08,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.08,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.08,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 89.88,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.88,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 113.06,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 113.06,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 113.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 169.16,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 169.16,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 169.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 164.19,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.19,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1043.34,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1043.34,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1043.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 57.4,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 57.4,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 57.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 105.4,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.4,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.22,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.22,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 24.18,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.18,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.1,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.1,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.1,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 211.3,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 211.3,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 211.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.97,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.97,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.97,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 82.39,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 82.39,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 82.39,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 283.45,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 283.45,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 283.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 147.92,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 147.92,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 147.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 362.62,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 362.62,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 362.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 135.53,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 135.53,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 135.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 165.73,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.73,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 36.8,
    "date": "2026-12-23",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.8,
        "date": "2026-12-23"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.8,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-24T00:00:47.807Z", staleDays: 4, skipped: [] };
