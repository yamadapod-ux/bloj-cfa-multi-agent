// dashboard/watchPrices.js — Auto-managed by scripts/watch_prices.js (อย่าแก้มือ)
// ราคาปิดล่าสุดจริงของ ticker ที่ rating BUY ใน REPORTS หรืออยู่ใน portfolio/buy_list.md
// ใช้แทน REPORTS[].price (ราคา ณ วันวิเคราะห์) ในการ์ด "Closest to Buy Zone" และแท็บ Watchlist
// ที่มา: Yahoo chart API + CNBC quote API (>=2 แหล่ง ต่างกันเกิน 2% = ไม่เขียน ticker นั้น)
// งานด่วน (Opus 2026-12-07 · CIO เจอเอง) — แก้บั๊ก RKLB โชว์ $25 ทั้งที่ราคาจริง $55.93
const WATCH_PRICES = {
  "ACN": {
    "close": 243.7,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 243.7,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 243.7,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ADI": {
    "close": 345.51,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 345.51,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 345.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ALL": {
    "close": 265.14,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 265.14,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 265.14,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMT": {
    "close": 190.65,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 190.65,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 190.65,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AMZN": {
    "close": 257.55,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 257.55,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 257.55,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "APLD": {
    "close": 13.05,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 13.05,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 13.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AVGO": {
    "close": 316.37,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 316.37,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 316.37,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AXP": {
    "close": 311.72,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 311.72,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 311.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "AYI": {
    "close": 328.26,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 328.26,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 328.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BNTX": {
    "close": 91.94,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 91.94,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 91.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "BWXT": {
    "close": 135.13,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 135.13,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 135.13,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CBRE": {
    "close": 140.47,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 140.47,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 140.47,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCI": {
    "close": 87.26,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 87.26,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 87.26,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CCL": {
    "close": 29.8,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 29.8,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 29.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "CEG": {
    "close": 242.32,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 242.32,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 242.32,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "KR": {
    "close": 68.12,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 68.12,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 68.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LMT": {
    "close": 621.81,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 621.81,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 621.81,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LRCX": {
    "close": 191.72,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 191.72,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 191.72,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LUV": {
    "close": 42.84,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 42.84,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 42.84,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "LVS": {
    "close": 37.09,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 37.09,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 37.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MCHP": {
    "close": 60.91,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 60.91,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 60.91,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MELI": {
    "close": 1462.01,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1462.01,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1462.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MGM": {
    "close": 33.3,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 33.3,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 33.3,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MKSI": {
    "close": 202.2,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 202.2,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 202.2,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MOS": {
    "close": 21.07,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 21.07,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 21.07,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MPWR": {
    "close": 1357.8,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1357.8,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1357.8,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "MRVL": {
    "close": 153.88,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 153.88,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 153.88,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NFLX": {
    "close": 59.94,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 59.94,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 59.94,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "NXT": {
    "close": 72.5,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 72.5,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 72.5,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ONTO": {
    "close": 180.4,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 180.4,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 180.4,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "OSCR": {
    "close": 24.98,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 24.98,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 24.98,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PDD": {
    "close": 89.12,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 89.12,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 89.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "PHM": {
    "close": 128.05,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 128.05,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 128.05,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "POWL": {
    "close": 167.41,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 167.41,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 167.41,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "QCOM": {
    "close": 160.97,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 160.97,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 160.97,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "REGN": {
    "close": 1052.01,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 1052.01,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 1052.01,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "RKLB": {
    "close": 58.06,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 58.06,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 58.06,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SBUX": {
    "close": 108.08,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 108.08,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 108.08,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "SLM": {
    "close": 15.86,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 15.86,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 15.86,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "T": {
    "close": 22.33,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 22.33,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 22.33,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TSN": {
    "close": 62.61,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 62.61,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 62.61,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TTWO": {
    "close": 240.51,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 240.51,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 240.51,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TU": {
    "close": 10.09,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 10.09,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 10.09,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "TXT": {
    "close": 82.34,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 82.34,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 82.34,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VMC": {
    "close": 290.63,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 290.63,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 290.63,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "VST": {
    "close": 137.04,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 137.04,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 137.04,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WDC": {
    "close": 315.12,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 315.12,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 315.12,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "WPM": {
    "close": 143.62,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 143.62,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 143.62,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "YUM": {
    "close": 169.14,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 169.14,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 169.14,
        "marketStatus": "POST_MKT"
      }
    ]
  },
  "ZETA": {
    "close": 34.83,
    "date": "2026-12-09",
    "sources": [
      {
        "name": "yahoo-chart-api",
        "close": 34.83,
        "date": "2026-12-09"
      },
      {
        "name": "cnbc-quote-api",
        "close": 34.83,
        "marketStatus": "POST_MKT"
      }
    ]
  }
};
const WATCH_PRICES_META = { generatedAt: "2026-12-10T00:01:27.340Z", staleDays: 4, skipped: ["CHYM: no cnbc quote","CMCSA: no cnbc quote","DECK: no cnbc quote","EL: no cnbc quote","EMN: no cnbc quote","ENPH: no cnbc quote","FIS: no cnbc quote","FSLR: no cnbc quote","GCT: no cnbc quote","HRL: no cnbc quote","HUBB: no cnbc quote","INTU: no cnbc quote","IRM: no cnbc quote","ISRG: no cnbc quote","JBHT: no cnbc quote"] };
