// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 227.78,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 227.78,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 227.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 323.19,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 323.19,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 323.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 246.67,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 246.67,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 246.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 191.53,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 191.53,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 191.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 250.87,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 250.87,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 250.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 10.37,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.37,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 349.95,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 349.95,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 349.95,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 289.59,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 289.59,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 289.59,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 299.29,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 299.29,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 299.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 83.33,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 83.33,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 83.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 126.27,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 126.27,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 126.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 130.05,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 130.05,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 130.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 85.89,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 85.89,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 85.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 28.31,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 28.31,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 28.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 242.28,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 242.28,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 242.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.34,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.34,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 25.79,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 25.79,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 25.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 73,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 73,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 105.84,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.84,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 53.83,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 53.83,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 53.83,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 19.69,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 19.69,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 19.69,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 23.05,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.05,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 138.19,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 138.19,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 138.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 68.73,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.73,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.73,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 18.75,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 18.75,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 18.75,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 411.92,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 411.92,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 411.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 273,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 273,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 273,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 105.58,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 105.58,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 105.58,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 401.79,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 401.79,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 401.79,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 211.13,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 211.13,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 211.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 66.18,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 66.18,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 66.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 588.22,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 588.22,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 588.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 171.27,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 171.27,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 171.27,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 42.34,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 42.34,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 42.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 36.46,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.46,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 56.76,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.76,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1394.98,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1394.98,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1394.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.64,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.64,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 192.22,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 192.22,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 192.22,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 20.84,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.84,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1280.33,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1280.33,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1280.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 149.16,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 149.16,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 149.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 58.57,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 58.57,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 58.57,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 70.25,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 70.25,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 70.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 165.15,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 165.15,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 165.15,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 22.78,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.78,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 87.45,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 87.45,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 87.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 116.13,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 116.13,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 116.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 146.06,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 146.06,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 146.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 145.98,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 145.98,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 145.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1010.46,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1010.46,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1010.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 57.02,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 57.02,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 57.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 102.9,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 102.9,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 102.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.38,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.38,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.38,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.3,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.3,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.42,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.42,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 207.68,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 207.68,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 207.68,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.78,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.78,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.78,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 78.51,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 78.51,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 78.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 276.66,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 276.66,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 276.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 129.42,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 129.42,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 129.42,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 313.16,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 313.16,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 313.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 132.09,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 132.09,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 132.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 168.4,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 168.4,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 168.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 33.52,
    "date": "2026-12-15",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.52,
        "date": "2026-12-15"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.52,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-16T00:01:27.222Z", staleDays: 4, skipped: [] };
