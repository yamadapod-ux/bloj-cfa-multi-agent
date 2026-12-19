// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 222.15,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 222.15,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 222.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 367.15,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 367.15,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 367.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 256.24,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 256.24,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 256.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 198.26,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 198.26,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 198.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 264.38,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 264.38,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 264.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 12.27,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 12.27,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 12.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 391.05,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 391.05,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 391.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 302.22,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 302.22,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 302.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 312.39,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 312.39,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 312.39,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 85,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 85,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 136.01,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 136.01,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 136.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 134.67,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 134.67,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 134.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 90.03,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 90.03,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 90.03,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 31.25,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 31.25,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 31.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 273.67,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 273.67,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 273.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.98,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.98,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 26.62,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.62,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 75.7,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 75.7,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 75.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 107.63,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 107.63,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 107.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 54.54,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 54.54,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 54.54,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 21.95,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.95,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.95,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 24.19,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.19,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 149.51,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 149.51,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 149.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 67.13,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 67.13,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 67.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.31,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.31,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 435.4,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 435.4,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 435.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 277.76,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 277.76,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 277.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 112.06,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 112.06,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 112.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 417.49,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 417.49,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 417.49,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 220.74,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 220.74,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 220.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.76,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.76,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 601.16,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 601.16,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 601.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 197.18,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 197.18,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 197.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 42.18,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 42.18,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 42.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 35.28,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 35.28,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 35.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 64.51,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 64.51,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 64.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1456.64,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1456.64,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1456.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.56,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.56,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.56,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 213.27,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 213.27,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 213.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.41,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.41,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1537.67,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1537.67,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1537.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 175.2,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 175.2,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 175.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 61.53,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 61.53,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 61.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 76.19,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 76.19,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 76.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 188.37,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 188.37,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 188.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 25.09,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.09,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 87.51,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 87.51,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 87.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 113.96,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 113.96,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 113.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 166.88,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 166.88,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 166.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 168.85,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.85,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1029.9,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1029.9,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1029.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 59.93,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.93,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.93,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 104.88,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 104.88,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 104.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.89,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.89,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 23.62,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.62,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 62.48,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.48,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 210.01,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 210.01,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 210.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.79,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.79,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 78.66,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 78.66,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 78.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 276.44,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 276.44,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 276.44,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 139.86,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 139.86,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 139.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 365.1,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 365.1,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 365.1,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 133.42,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 133.42,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 133.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 165.65,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.65,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 38.92,
    "date": "2026-12-18",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 38.92,
        "date": "2026-12-18"
      },
      {
        "name": "cnbc-quote-api",
        "close": 38.92,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-19T00:01:22.648Z", staleDays: 4, skipped: [] };
