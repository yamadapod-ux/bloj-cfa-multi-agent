// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 225.76,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 225.76,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 225.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 359.32,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 359.32,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 359.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 264.27,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 264.27,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 264.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 204.29,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 204.29,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 204.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 274.21,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 274.21,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 274.21,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 11.76,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 11.76,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 11.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 398.38,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 398.38,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 398.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 306.66,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 306.66,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 306.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 313.37,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 313.37,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 313.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 83.32,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.32,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 141.05,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 141.05,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 141.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 139.8,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 139.8,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 139.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 91.89,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 91.89,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 91.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 30.51,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 30.51,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 30.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 280.65,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 280.65,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 280.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 34.01,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.01,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 27.36,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 27.36,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 27.36,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 76.37,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 76.37,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 76.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 104.07,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 104.07,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 104.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 55.85,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 55.85,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 55.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.76,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.76,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 25.01,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.01,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 149.78,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 149.78,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 149.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 65.32,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 65.32,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 65.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.73,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.73,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 444.82,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 444.82,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 444.82,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 284.41,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 284.41,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 284.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 115.56,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 115.56,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 115.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 438.28,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 438.28,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 438.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 224.32,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 224.32,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 224.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 69.17,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 69.17,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 69.17,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 624.79,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 624.79,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 624.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 179.05,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 179.05,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 179.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 43.65,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 43.65,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 43.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 36.61,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.61,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 67.3,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 67.3,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 67.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1529.8,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1529.8,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1529.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.26,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.26,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 189.89,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 189.89,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 189.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 22.42,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.42,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1435.27,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1435.27,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1435.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 160.61,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 160.61,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 160.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 65.59,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 65.59,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 65.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 74.97,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 74.97,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 74.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 168.72,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.72,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 26,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 90.13,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 90.13,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 90.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 113.93,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 113.93,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 113.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 166.42,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 166.42,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 166.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 164.86,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 164.86,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 164.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1049.51,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1049.51,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1049.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 56.44,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.44,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 106.66,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 106.66,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 106.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.52,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.52,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.52,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 24.44,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.44,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.68,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.68,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 211.25,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 211.25,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 211.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.07,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.07,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 82.41,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 82.41,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 82.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 286.24,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 286.24,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 286.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 148.74,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 148.74,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 148.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 359.77,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 359.77,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 359.77,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 136.91,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.91,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 167.88,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 167.88,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 167.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 37.25,
    "date": "2026-12-24",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 37.25,
        "date": "2026-12-24"
      },
      {
        "name": "cnbc-quote-api",
        "close": 37.25,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-26T00:06:14.161Z", staleDays: 4, skipped: [] };
