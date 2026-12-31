// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 231.25,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 231.25,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 231.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 354.56,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 354.56,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 354.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 263.38,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 263.38,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 263.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 196.76,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 196.76,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 196.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 271.84,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 271.84,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 271.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 10.94,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.94,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 393.69,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 393.69,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 393.69,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 301.47,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 301.47,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 301.47,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 310.71,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 310.71,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 310.71,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 82.29,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 82.29,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 82.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 136.92,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.92,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 137.3,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 137.3,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 137.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 89.15,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.15,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 30.23,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 30.23,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 30.23,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 270.99,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 270.99,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 270.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 32.97,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.97,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.97,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.37,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.37,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 73.45,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 73.45,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 73.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 101.13,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 101.13,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 101.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 55.77,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.77,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.77,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.63,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.63,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 23.96,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.96,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 146.54,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 146.54,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 146.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 61.81,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 61.81,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 61.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.55,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.55,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.55,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 440.29,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 440.29,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 440.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 275.7,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 275.7,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 275.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 114.96,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 114.96,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 114.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 429.76,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 429.76,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 429.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 224.18,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 224.18,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 224.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.09,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.09,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 634.31,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 634.31,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 634.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 175.84,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 175.84,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 175.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 43.76,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 43.76,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 43.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 35.85,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.85,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 65.9,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 65.9,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 65.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1465.02,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1465.02,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1465.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.15,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.15,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 186.99,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 186.99,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 186.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.43,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.43,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1405.98,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1405.98,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1405.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 157.96,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 157.96,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 157.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 62.28,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.28,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 76.13,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 76.13,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 76.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 168.72,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.72,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 24.38,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.38,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 86.02,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 86.02,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 86.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 110.52,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 110.52,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 110.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 157.2,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 157.2,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 157.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 160.38,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 160.38,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 160.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1038.25,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1038.25,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1038.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 53.46,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 53.46,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 53.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 107.37,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 107.37,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 107.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.65,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.65,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 24.21,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.21,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.76,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.76,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 205.78,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 205.78,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 205.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.99,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.99,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 81.31,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.31,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 283.67,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 283.67,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 283.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 142.48,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 142.48,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 142.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 352.82,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 352.82,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 352.82,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 132.83,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 132.83,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 132.83,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 165.16,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.16,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 36.41,
    "date": "2026-12-30",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.41,
        "date": "2026-12-30"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.41,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-31T00:02:27.907Z", staleDays: 4, skipped: [] };
