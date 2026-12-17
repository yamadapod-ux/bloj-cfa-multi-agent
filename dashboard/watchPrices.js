// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 220.9,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 220.9,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 220.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 339.24,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 339.24,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 339.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 244.88,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 244.88,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 244.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 195.61,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 195.61,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 195.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 250.29,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 250.29,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 250.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 11,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 11,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 360.68,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 360.68,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 360.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 289.07,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 289.07,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 289.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 303.99,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 303.99,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 303.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 83.18,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.18,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 128.6,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 128.6,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 128.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 131.24,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 131.24,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 131.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 87.78,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 87.78,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 87.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 28.68,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 28.68,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 28.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 252,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 252,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 252,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.84,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.84,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 25.59,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.59,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 73.81,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 73.81,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 73.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 105.5,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.5,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 53.35,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 53.35,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 53.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 20.57,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.57,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.57,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 22.98,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.98,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 140.54,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 140.54,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 140.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 68.38,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.38,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.2,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.2,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 420.43,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 420.43,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 420.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 269.89,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 269.89,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 269.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 109.66,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 109.66,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 109.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 407.17,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 407.17,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 407.17,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 210.9,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 210.9,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 210.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 67.35,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 67.35,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 67.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 578.3,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 578.3,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 578.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 184.87,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 184.87,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 184.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 41.23,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 41.23,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 41.23,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 34.24,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.24,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 59.3,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.3,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1418.38,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1418.38,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1418.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.56,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.56,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 205.33,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 205.33,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 205.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 20.88,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.88,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1382.66,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1382.66,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1382.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 159.15,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 159.15,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 159.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 59.6,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.6,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 73.12,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 73.12,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 73.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 175.66,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 175.66,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 175.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 24.06,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.06,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 86.53,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 86.53,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 86.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 114.7,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 114.7,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 114.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 158.31,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 158.31,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 158.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 157.21,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 157.21,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 157.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1022.52,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1022.52,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1022.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 53.79,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 53.79,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 53.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 100.61,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 100.61,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 100.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.62,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.62,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.43,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.43,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.33,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.33,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 201.58,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 201.58,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 201.58,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.62,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.62,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 76.49,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 76.49,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 76.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 278.46,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 278.46,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 278.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 130.27,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 130.27,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 130.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 347.8,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 347.8,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 347.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 132.05,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 132.05,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 132.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 164.99,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.99,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 34.32,
    "date": "2026-12-16",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.32,
        "date": "2026-12-16"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.32,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-17T00:01:27.777Z", staleDays: 4, skipped: [] };
