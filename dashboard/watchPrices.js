// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 238.93,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 238.93,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 238.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 338.61,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 338.61,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 338.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 251.04,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 251.04,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 251.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 189.2,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 189.2,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 189.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 252.39,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 252.39,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 252.39,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 10.66,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.66,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 350.8,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 350.8,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 350.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 300.52,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 300.52,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 300.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 315.4,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 315.4,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 315.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 88.19,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 88.19,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 88.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 125.85,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 125.85,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 125.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 135.02,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 135.02,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 135.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 85.61,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 85.61,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 85.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.46,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.46,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 225.93,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 225.93,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 225.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.84,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.84,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 26.38,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.38,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 75.66,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.66,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 109.16,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 109.16,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 109.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 56.18,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.18,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 20.28,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.28,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 22.91,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.91,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 144.56,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 144.56,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 144.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 71.2,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 71.2,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 71.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.62,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.62,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 429.44,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 429.44,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 429.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 277.49,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 277.49,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 277.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 102.46,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 102.46,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 102.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 402.67,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 402.67,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 402.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 221.88,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 221.88,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 221.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 66.92,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 66.92,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 66.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 610.34,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 610.34,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 610.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 182.15,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 182.15,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 182.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 43.74,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 43.74,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 43.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 37.85,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 37.85,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 37.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 59.5,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.5,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1456.27,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1456.27,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1456.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.26,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.26,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 198.93,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 198.93,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 198.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 20.67,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.67,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1361.21,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1361.21,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1361.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 148.86,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 148.86,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 148.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 61.89,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 61.89,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 61.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 70.07,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 70.07,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 70.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 172.33,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 172.33,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 172.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 23.98,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.98,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 91.52,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 91.52,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 91.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 123.96,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 123.96,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 123.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 148.78,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 148.78,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 148.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 155.65,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 155.65,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 155.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1041.1,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1041.1,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1041.1,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 55.84,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.84,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 102.76,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 102.76,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 102.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.21,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.21,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.53,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.53,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 62.74,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.74,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 231.96,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 231.96,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 231.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.81,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.81,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 81.06,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.06,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 288.11,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 288.11,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 288.11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 125.45,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 125.45,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 125.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 303.89,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 303.89,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 303.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 133.46,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 133.46,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 133.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 169.13,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 169.13,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 169.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 34.2,
    "date": "2026-12-11",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.2,
        "date": "2026-12-11"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.2,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-13T00:01:16.763Z", staleDays: 4, skipped: [] };
