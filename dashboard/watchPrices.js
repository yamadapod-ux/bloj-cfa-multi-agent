// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 256.63,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 256.63,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 256.63,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "ADI": {
    "close": 350.09,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 350.09,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 348.99,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "ALL": {
    "close": 267.39,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 267.39,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 267.39,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "ALLY": {
    "close": 36.87,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.87,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.87,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "AMT": {
    "close": 187.78,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 187.78,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 187.78,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 254.52,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 254.52,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 254.52,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "APLD": {
    "close": 14.49,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.49,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.49,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 317.18,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 317.18,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 317.18,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "AXP": {
    "close": 309.04,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 309.04,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 309.04,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "AYI": {
    "close": 330.84,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 330.84,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 330.84,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 97.9,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 97.9,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 97.9,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 131.03,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 131.03,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 131.03,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 136.08,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.08,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.08,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "CCI": {
    "close": 85.9,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 85.9,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 85.9,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.02,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.02,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.02,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "CEG": {
    "close": 248.05,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 248.05,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 248.05,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 35.24,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.24,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.24,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 24.45,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.45,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.45,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "DECK": {
    "close": 80.31,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 80.31,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 80.31,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "EL": {
    "close": 114.03,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 114.03,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 114.03,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "EMN": {
    "close": 61.17,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 61.17,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 61.17,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.88,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.88,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.88,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "FIS": {
    "close": 26.39,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.39,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.39,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 149.66,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 149.66,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 149.66,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "GCT": {
    "close": 71.71,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 71.71,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 71.71,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "HRL": {
    "close": 20.3,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.3,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.3,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 442.85,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 442.85,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 442.85,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "INTU": {
    "close": 276.65,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 276.65,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 276.65,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "IRM": {
    "close": 105.56,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.56,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.56,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 421.63,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 421.63,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 421.63,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 237.04,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 237.04,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 237.04,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "KR": {
    "close": 70.3,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 70.3,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 70.3,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "LMT": {
    "close": 627.11,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 627.11,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 627.11,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 196.5,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 196.5,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 196.5,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "LUV": {
    "close": 47.23,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 47.23,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 47.23,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "LVS": {
    "close": 36.36,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.36,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.36,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 62.5,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.5,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.5,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1479.54,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1479.54,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1479.54,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.77,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.77,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.77,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 208.82,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 208.82,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 208.82,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.41,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.41,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.41,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1339.74,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1339.74,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1339.74,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 151.91,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 151.91,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 151.91,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 57.98,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 57.98,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 57.98,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "NXT": {
    "close": 74.11,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 74.11,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 74.11,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 188.83,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 188.83,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 188.83,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 25.69,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.69,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.69,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "PDD": {
    "close": 83.94,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.94,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.94,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "PHM": {
    "close": 128.16,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 128.16,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 128.16,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "POWL": {
    "close": 168.85,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.85,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.85,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 161.97,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 161.97,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 161.97,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1018.84,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1018.84,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1018.84,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 55.93,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.93,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.93,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 109.37,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 109.37,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 109.37,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "SLM": {
    "close": 16.05,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 16.05,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 16.05,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "T": {
    "close": 22.9,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.9,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.9,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.52,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.52,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.52,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 232.38,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 232.38,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 232.38,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.41,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.41,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.41,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "TXT": {
    "close": 83.29,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.29,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.29,
        "marketStatus": "REG_MKT"
      }
    ]
  },
  "VMC": {
    "close": 292.15,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 292.15,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 292.15,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "VST": {
    "close": 129.05,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 129.05,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 129.05,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "WDC": {
    "close": 315.64,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 315.64,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 315.64,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "WPM": {
    "close": 139.29,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 139.29,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 139.29,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "YUM": {
    "close": 168.6,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.6,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.6,
        "marketStatus": "PRE_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 35.54,
    "date": "2026-12-04",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.54,
        "date": "2026-12-04"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.54,
        "marketStatus": "PRE_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-07T11:07:51.683Z", staleDays: 4, skipped: [] };
