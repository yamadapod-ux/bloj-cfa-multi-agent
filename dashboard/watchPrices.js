// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 223.75,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 223.75,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 223.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 356.59,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 356.59,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 356.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 259.43,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 259.43,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 259.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 200.66,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 200.66,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 200.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 272.83,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 272.83,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 272.83,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 10.68,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.68,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 388.94,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 388.94,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 388.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 300.29,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 300.29,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 300.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 309.51,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 309.51,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 309.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 83.76,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.76,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 137.54,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 137.54,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 137.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 136.43,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.43,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 90.37,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 90.37,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 90.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 30.54,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 30.54,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 30.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 279.81,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 279.81,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 279.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.27,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.27,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 26.93,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.93,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 75.24,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.24,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 103.51,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 103.51,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 103.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 55.8,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.8,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.49,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.49,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 24.55,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.55,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.55,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 152.35,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 152.35,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 152.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 69.19,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 69.19,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 69.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.26,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.26,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 432.31,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 432.31,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 432.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 278.02,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 278.02,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 278.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 113.2,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 113.2,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 113.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 431.72,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 431.72,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 431.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 222.05,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 222.05,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 222.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.23,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.23,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.23,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 614.74,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 614.74,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 614.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 180.08,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 180.08,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 180.08,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 41.45,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 41.45,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 41.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 34.99,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.99,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 66.14,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 66.14,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 66.14,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1508.9,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1508.9,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1508.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.49,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.49,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 195.13,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 195.13,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 195.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.76,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.76,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1418.26,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1418.26,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1418.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 161.53,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 161.53,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 161.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 63.2,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.2,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 75.56,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.56,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 168.99,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.99,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 26.39,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.39,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.39,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 89.33,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.33,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 112.77,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 112.77,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 112.77,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 165.78,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.78,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 161.79,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 161.79,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 161.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1032.19,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1032.19,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1032.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 56.24,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.24,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 104.72,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 104.72,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 104.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.04,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.04,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 23.95,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.95,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.95,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 62.25,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.25,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 212.19,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 212.19,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 212.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.93,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.93,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 81.12,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 81.12,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 81.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 278.44,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 278.44,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 278.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 148.22,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 148.22,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 148.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 351.5,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 351.5,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 351.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 133.6,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 133.6,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 133.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 164.29,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.29,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 38.05,
    "date": "2026-12-22",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 38.05,
        "date": "2026-12-22"
      },
      {
        "name": "cnbc-quote-api",
        "close": 38.05,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-23T00:13:21.714Z", staleDays: 4, skipped: [] };
