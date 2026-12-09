// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 251.95,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 251.95,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 251.95,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 338.2,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 338.2,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 338.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 266.73,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 266.73,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 266.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALLY": {
    "close": 36.82,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.82,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.82,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 186.76,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 186.76,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 186.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 259.43,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 259.43,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 259.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 12.92,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 12.92,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 12.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 312.04,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 312.04,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 312.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 309.88,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 309.88,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 309.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 324.41,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 324.41,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 324.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 94.32,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 94.32,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 94.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 131.35,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 131.35,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 131.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 138.83,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 138.83,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 138.83,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 85.16,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 85.16,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 85.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.01,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.01,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 240.12,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 240.12,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 240.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 36.16,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.16,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.31,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.31,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 75.75,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.75,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 115.18,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 115.18,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 115.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 59.54,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.54,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 20.7,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.7,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 25.19,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.19,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 145.04,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 145.04,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 145.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 70.51,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 70.51,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 70.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 19.4,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 19.4,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 19.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 433.18,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 433.18,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 433.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 283,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 283,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 283,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 105.18,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.18,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 423.17,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 423.17,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 423.17,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 232.46,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 232.46,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 232.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 69.51,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 69.51,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 69.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 623.01,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 623.01,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 623.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 188.96,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 188.96,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 188.97,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 44.11,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 44.11,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 44.11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 37.26,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 37.26,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 37.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 58.6,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 58.6,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 58.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1479.13,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1479.13,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1479.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.71,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.71,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 198.66,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 198.66,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 198.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 20.16,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.16,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1299.29,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1299.29,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1299.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 146.79,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 146.79,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 146.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 59.46,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.46,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 71.56,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 71.56,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 71.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 178.71,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 178.71,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 178.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 25.12,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.12,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 89.15,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.15,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 123.12,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 123.12,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 123.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 159.12,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 159.12,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 159.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 156.7,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 156.7,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 156.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1060.48,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1060.48,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1060.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 57.14,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 57.14,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 57.14,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 108.55,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 108.55,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 108.55,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 16.02,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 16.02,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 16.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.89,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.89,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 64,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 237.24,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 237.24,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 237.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.09,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.09,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 81.82,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.82,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.82,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 278.15,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 278.15,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 278.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 131.05,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 131.05,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 131.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 298.52,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 298.52,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 298.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 138.53,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 138.53,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 138.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 168.54,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.54,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 35.13,
    "date": "2026-12-08",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.13,
        "date": "2026-12-08"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.13,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-09T00:00:59.028Z", staleDays: 4, skipped: [] };
