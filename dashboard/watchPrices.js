// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 240.05,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 240.05,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 240.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 327.89,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 327.89,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 327.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 260.53,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 260.53,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 260.53,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 188.02,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 188.02,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 188.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 249.89,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 249.89,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 249.89,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 11.64,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 11.64,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 11.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 322.66,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 322.66,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 322.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 302.18,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 302.18,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 302.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 308.86,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 308.86,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 308.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 89.29,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.29,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 126.24,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 126.24,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 126.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 132.66,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 132.66,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 132.66,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 86.18,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 86.18,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 86.18,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.11,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.11,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.11,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 233.16,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 233.16,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 233.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CHYM": {
    "close": 33.43,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.43,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.43,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CMCSA": {
    "close": 26.28,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 26.28,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 26.28,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "DECK": {
    "close": 74.63,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 74.63,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 74.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EL": {
    "close": 107.24,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 107.24,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 107.24,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "EMN": {
    "close": 56.36,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.36,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.36,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ENPH": {
    "close": 19.7,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 19.7,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 19.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FIS": {
    "close": 23.32,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.32,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "FSLR": {
    "close": 140.74,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 140.74,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 140.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "GCT": {
    "close": 68.76,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.76,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HRL": {
    "close": 19.06,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 19.06,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 19.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "HUBB": {
    "close": 418.48,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 418.48,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 418.48,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "INTU": {
    "close": 279.31,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 279.31,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 279.31,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "IRM": {
    "close": 102.16,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 102.16,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 102.16,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ISRG": {
    "close": 395.64,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 395.64,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 395.64,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "JBHT": {
    "close": 223.45,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 223.45,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 223.45,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 67.63,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 67.63,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 67.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 618.35,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 618.35,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 618.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 177.87,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 177.87,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 177.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 40.94,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 40.94,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 40.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 36.91,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 36.91,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 36.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 57.2,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 57.2,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 57.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1420,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1420,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1420,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 32.96,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 32.96,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 32.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 191.76,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 191.76,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 191.76,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 20.69,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 20.69,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 20.69,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1289.46,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1289.46,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1289.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 145.17,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 145.17,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 145.17,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 59.99,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.99,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 68.25,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.25,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.25,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 167.99,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 167.99,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 167.99,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 23.92,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 23.92,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 23.92,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 87.46,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 87.46,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 87.46,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 123.69,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 123.69,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 123.69,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 147.35,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 147.35,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 147.35,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 151.96,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 151.96,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 151.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1035.6,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1035.6,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1035.6,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 56.67,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 56.67,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 56.67,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 104.19,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 104.19,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 104.19,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 14.9,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 14.9,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 14.9,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.47,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.47,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.47,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 63.29,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 63.29,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 63.29,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 225.8,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 225.8,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 225.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 9.94,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 9.94,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 9.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 80.87,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 80.87,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 80.87,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 281.02,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 281.02,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 281.02,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 131.62,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 131.62,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 131.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 296.74,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 296.74,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 296.74,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 132.85,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 132.85,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 132.85,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 167.96,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 167.96,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 167.96,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 34.09,
    "date": "2026-12-10",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.09,
        "date": "2026-12-10"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.09,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-11T00:01:32.741Z", staleDays: 4, skipped: [] };
