window.ACADEMY_MASTER_DATA = {
  terms: {
    "Fresh EMA(20)": {
      lvl: 1,
      title: "Fresh EMA(20) Breakout & Trend Anchor",
      en: "Price has recently crossed or bounced above the 20-period Exponential Moving Average without being overextended.",
      ur: "قیمت نے ابھی تازہ تازہ 20-پریڈ ایکسپونینشل موونگ ایوریج سے اوپر اُٹھنا شروع کیا ہے اور ابھی بہت زیادہ اوپر نہیں بھاگی۔",
      quant: "Formula: 0.0% <= (Price - EMA20) / EMA20 <= 1.6% on 15m, aligned with 1H EMA20.",
      example: "If SOL EMA(20) is $140.00 and price is $140.90 (+0.64%), entry is fresh. Buying at $146.00 (+4.3%) risks an immediate pullback.",
      shariah: "Buying near institutional trend support avoids chasing speculative spikes and protects spot capital."
    },
    "3-Touch Support": {
      lvl: 1,
      title: "3-Touch Structural Floor & Liquidity Anchor",
      en: "A horizontal price floor tested and defended by buyers at least 3 separate times across recent candles.",
      ur: "ایک مضبوط افقی فرش جسے خریداروں نے حالیہ کینڈلز میں کم از کم 3 الگ الگ مواقع پر ٹوٹنے سے بچایا ہو۔",
      quant: "Formula: >= 3 candle lows within ±0.40% band below current entry price.",
      example: "If LINK bounced from $12.40 three times in 24 hours, placing Stop-Loss at $12.31 (0.45x ATR below $12.40) prevents wick stop-outs.",
      shariah: "Defined structural risk eliminates gambling (Maysir) and enforces disciplined capital stewardship."
    },
    "Smart TP (0.5% to +2%)": {
      lvl: 2,
      title: "Fee-Adjusted Dynamic Target Ladder (0.5% – +2.0% Net)",
      en: "Targets adapt dynamically to overhead resistance headroom and volume strength, AFTER deducting 0.20% round-trip exchange fees.",
      ur: "ایکسچینج کی 0.20% خرید و فروخت فیس منہا کرنے کے بعد، اوپر موجود خالی جگہ (Headroom) اور والیوم کے مطابق 0.5% سے +2.0% تک خالص ہدف۔",
      quant: "Gross Target = Entry * (1 + Net_Target% + 0.0020). Tiers: 0.5%, 1.0%, 1.0%+, 1.5%, 2.0%, +2.0% Net.",
      example: "At $100.00 entry: 0.5% Net = $100.70 | 1.0% Net = $101.20 | 1.5% Net = $101.70 | 2.0% Net = $102.20.",
      shariah: "Transparent fee accounting ensures honest profit calculation without hidden leverage."
    },
    "Upper Wick Trap": {
      lvl: 3,
      title: "Upper Wick Rejection & Supply Trap Guard",
      en: "A long upper shadow (>35%–45% of candle range) reveals heavy institutional selling overhead—a classic bull trap.",
      ur: "کینڈل کے اوپر لمبی بتی (35%–45% سے زائد) اس بات کی علامت ہے کہ اوپر بڑے سیلرز بیٹھے ہیں جو قیمت کو دبا رہے ہیں۔",
      quant: "Rejection Ratio = (High - max(Open, Close)) / (High - Low). Blocked automatically when > 0.42.",
      example: "If a coin spikes from $5.00 to $5.30 but closes at $5.08, the upper wick is 73%—entering here frequently hits Stop-Loss.",
      shariah: "Filtering deceptive supply traps protects students from impulsive FOMO losses."
    },
    "BTC-Independent RS": {
      lvl: 4,
      title: "Bearish Market Survival & Relative Strength (Tier 1 & Tier 2)",
      en: "When Bitcoin drops, standard setups lock automatically. Only coins showing strong independent buying volume remain active.",
      ur: "جب بٹ کوائن گر رہا ہو تو عام ٹریڈز خودکار لاک ہو جاتی ہیں، اور صرف وہ کوائنز کھلتے ہیں جو بٹ کوائن کے خلاف اپنی مضبوط طاقت دکھائیں۔",
      quant: "Tier 1 RS: 24h Coin Change >= BTC + 2.0% & Price >= EMA20 & Vol >= 1.15x. Tier 2 RS: Coin >= BTC + 1.0%.",
      example: "If BTC is -3.5% today while AVAX is +1.2% above EMA(20) on 1.5x volume, AVAX qualifies as Tier 1 RS.",
      shariah: "Capital preservation during market downturns is the highest principle of prudent wealth management."
    },
    "News Catalyst (+)": {
      lvl: 3,
      title: "Fundamental News Catalyst & Sentiment Verification",
      en: "Live positive ecosystem news (mainnet upgrade, institutional adoption, token burn) supporting technical momentum.",
      ur: "کوائن سے متعلق تازہ مثبت بنیادی خبر (مثلاً اپ گریڈ یا پارٹنرشپ) جو چارٹ کی تیزی کو سہارا دے رہی ہے۔",
      quant: "Verified via live crypto news headlines matched to coin ticker + bullish EMA(20) confirmation.",
      example: "Never buy a headline blindly if price is already +12% above EMA(20); wait for a controlled pullback near support.",
      shariah: "Combining technical structure with verified real-world utility avoids blind speculation."
    }
  },
