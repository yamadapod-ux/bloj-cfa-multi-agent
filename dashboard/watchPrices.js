// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 234.04,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 234.04,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 234.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 350.52,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 350.52,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 350.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 262.09,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 262.09,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 262.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 195.84,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 195.84,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 195.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 270.02,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 270.02,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 270.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 10.71,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.71,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 386.85,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 386.85,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 386.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 298.79,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 298.79,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 298.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 305.07,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 305.07,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 305.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 81.73,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.73,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 137.6,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 137.6,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 137.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 135.7,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 135.7,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 135.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 88.85,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 88.85,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 88.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.02,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.02,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 267.2,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 267.2,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 267.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 32.75,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.75,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.28,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.28,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 72.54,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 72.54,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 72.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 100.79,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 100.79,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 100.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 55.37,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.37,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.42,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.42,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 23.98,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.98,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 147.05,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 147.05,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 147.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 64.68,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.68,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.64,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.64,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 428.6,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 428.6,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 428.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 274.99,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 274.99,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 274.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 112.72,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 112.72,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 112.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 430.44,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 430.44,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 430.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 223.49,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 223.49,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 223.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.1,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.1,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.1,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 628.87,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 628.87,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 628.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 172.29,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 172.29,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 172.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 42.09,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 42.09,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 42.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 35.72,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.72,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 65.04,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 65.04,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 65.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1478.85,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1478.85,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1478.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 31.79,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 31.79,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 31.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 184.49,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 184.49,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 184.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.59,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.59,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1383.47,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1383.47,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1383.47,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 155.54,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 155.54,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 155.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 62.34,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.34,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 75.36,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.36,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.36,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 164.49,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.49,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 24.11,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.11,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 86.48,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 86.48,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 86.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 108.46,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 108.46,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 108.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 153.31,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 153.31,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 153.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 158.28,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 158.28,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 158.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 51.95,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 51.95,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 51.95,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 105.71,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.71,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.49,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.49,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 24.27,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.27,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 64.2,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.2,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 204.85,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 204.85,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 204.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.02,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.02,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 79.66,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 79.66,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 79.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 279.77,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 279.77,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 279.77,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 138.68,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 138.68,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 138.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 346.05,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 346.05,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 346.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 134.44,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 134.44,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 134.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 163.78,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 163.78,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 163.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 36.48,
    "date": "2026-12-31",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.48,
        "date": "2026-12-31"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.48,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2027-01-01T03:02:06.937Z", staleDays: 4, skipped: [] };
