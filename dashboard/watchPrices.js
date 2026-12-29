// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 227.42,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 227.42,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 227.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 362.43,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 362.43,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 362.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 263.74,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 263.74,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 263.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 204.34,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 204.34,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 204.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 274.04,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 274.04,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 274.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 11.91,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 11.91,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 11.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 404.12,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 404.12,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 404.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 306.86,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 306.86,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 306.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 316.64,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 316.64,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 316.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 81.74,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.74,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 140.67,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 140.67,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 140.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 139.98,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 139.98,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 139.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 91.83,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 91.83,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 91.83,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.92,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.92,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 275.06,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 275.06,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 275.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.66,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.66,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.53,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.53,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 74.92,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 74.92,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 74.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 102.3,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 102.3,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 102.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 56.32,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.32,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 22.45,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.45,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 25.16,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.16,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 149.97,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 149.97,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 149.97,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 63.19,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.19,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.93,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.93,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 447.48,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 447.48,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 447.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 279.92,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 279.92,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 279.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 115.87,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 115.87,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 115.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 436.4,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 436.4,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 436.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 226.34,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 226.34,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 226.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 69.5,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 69.5,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 69.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 623.61,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 623.61,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 623.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 185.93,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 185.93,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 185.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 43.27,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 43.27,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 43.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 36.73,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.73,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 68.04,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.04,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1515.59,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1515.59,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1515.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.33,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.33,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 190.71,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 190.71,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 190.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 22.34,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.34,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1444.68,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1444.68,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1444.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 161.91,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 161.91,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 161.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 64.6,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.6,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 77.11,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 77.11,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 77.11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 175,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 175,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 175,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 25.61,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.61,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 89.34,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.34,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 113.81,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 113.81,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 113.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 166.14,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 166.14,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 166.14,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 164.41,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.41,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1040,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1040,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1040,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 54.21,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 54.21,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 54.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 107.89,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 107.89,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 107.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.29,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.29,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 24.48,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.48,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 64.08,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.08,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.08,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 210.2,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 210.2,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 210.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.06,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.06,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 82.36,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 82.36,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 82.36,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 288.13,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 288.13,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 288.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 147.99,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 147.99,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 147.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 358.47,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 358.47,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 358.47,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 136.12,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.12,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 165.72,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.72,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 36.55,
    "date": "2026-12-28",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.55,
        "date": "2026-12-28"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.55,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-29T00:00:38.760Z", staleDays: 4, skipped: [] };
