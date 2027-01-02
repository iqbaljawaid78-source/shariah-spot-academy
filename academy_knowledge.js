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
  lessons: [
    {
      lvl: 1, tag: "LEVEL 1 · FOUNDATION (FREE)", title: "1. Shariah Spot Ownership vs. Riba & Leverage",
      urTitle: "1. شریعہ اسپاٹ ملکیت بمقابلہ سود اور لیوریج",
      summary: "Why 100% spot asset ownership eliminates interest (Riba), liquidation traps, and gambling.",
      body: "<b>Core Principle:</b> In Islamic finance, valid trade requires real ownership (Qabdh) of a permissible asset. Futures and margin leverage involve interest-bearing loans and selling what one does not own.<br><br><b>Practical Rule:</b> Always trade 1x Spot pairs, verify project utility, and never risk borrowed capital.<br><br><b>اردو خلاصہ:</b> اسلامی اصولِ تجارت میں اصل اثاثے کی حقیقی ملکیت ضروری ہے۔ لیوریج اور فیوچرز میں سود اور غرر پایا جاتا ہے، اس لیے ہم صرف 1x اسپاٹ ٹریڈنگ کرتے ہیں۔"
    },
    {
      lvl: 1, tag: "LEVEL 1 · FOUNDATION (FREE)", title: "2. Reading Candlestick Psychology & Heikin Ashi",
      urTitle: "2. کینڈل اسٹکس کی نفسیات اور ہائیکن آشی چارٹ",
      summary: "How candle bodies and wicks reveal buyer vs. seller control, and how Heikin Ashi smooths noise.",
      body: "<b>Core Principle:</b> A candlestick shows the battle between buyers (Open to Close) and sellers (High/Low wicks). Long lower wicks show demand; long upper wicks show supply rejection.<br><br><b>Worked Example:</b> Switch to Heikin Ashi on 1H timeframe—consecutive green candles without lower wicks confirm clean institutional momentum.<br><br><b>اردو خلاصہ:</b> کینڈل کی باڈی خریداروں اور بیچنے والوں کی اصل طاقت دکھاتی ہے، جبکہ ہائیکن آشی چارٹ مارکیٹ کا غیر ضروری شور کم کر کے اصل رجحان واضح کرتا ہے۔"
    },
    {
      lvl: 2, tag: "LEVEL 2 · TECHNICAL (STARTER $20+)", title: "3. Dual-RSI (7 & 14) + 3-Touch Support Execution",
      urTitle: "3. دوہرا RSI (7 اور 14) اور 3-ٹچ سپورٹ",
      summary: "Combining fast momentum (RSI 7) with trend health (RSI 14) anchored on a verified 3-Touch floor.",
      body: "<b>Quant Rule:</b> RSI(14) between 48–66 confirms healthy uptrend without exhaustion, while RSI(7) bouncing from 40–55 pinpoints exact entry timing.<br><br><b>Worked Example:</b> Entry $20.00 above 3-Touch Support $19.65; ATR Stop-Loss at $19.55 (-2.25% max risk).<br><br><b>اردو خلاصہ:</b> RSI(14) بڑے رجحان کی صحت بتاتا ہے اور RSI(7) انٹری کا درست لمحہ پکڑتا ہے، جبکہ 3-ٹچ سپورٹ اسٹاپ لاس کے لیے مضبوط دیوار بنتی ہے۔"
    },
    {
      lvl: 2, tag: "LEVEL 2 · TECHNICAL (STARTER $20+)", title: "4. Fee-Adjusted Net Targets (0.5% to +2%) & Break-Even",
      urTitle: "4. ایکسچینج فیس کٹوتی کے بعد خالص اہداف اور بریک ایون",
      summary: "Why 0.20% round-trip exchange fees matter and how to lock risk-free trades at +0.9%.",
      body: "<b>Fee Math:</b> Spot exchanges charge ~0.10% on buy and ~0.10% on sell (0.20% total). A gross +1.0% move only yields +0.80% net unless fees are added upfront.<br><br><b>Protocol:</b> Our engine adds +0.20% automatically to every target tier (0.5%, 1.0%, 1.0%+, 1.5%, 2.0%, +2.0% Net). Once price reaches +0.9%, move Stop-Loss to Entry + 0.20% (Net Break-Even).<br><br><b>اردو خلاصہ:</b> خرید و فروخت کی 0.20% فیس پہلے سے ہدف میں جمع کی جاتی ہے تاکہ آپ کو پورا خالص منافع ملے، اور +0.9% پر اسٹاپ لاس انٹری پر لا کر ٹریڈ کو بے خطر بنایا جاتا ہے۔"
    },
    {
      lvl: 3, tag: "LEVEL 3 · QUANT DEFENSE (PRO $15/$50)", title: "5. Multi-Indicator Confluence & Trap Rejection Guards",
      urTitle: "5. ملٹی انڈیکیٹر سنگم اور فیک آؤٹ جال سے بچاؤ",
      summary: "Filtering false breakouts using Bollinger Bands, Money Flow Index (MFI), and Upper Wick Trap Guards.",
      body: "<b>Quant Defense:</b> Single indicators fail in sideways chop. Requiring BOTH (RSI + Bollinger Band + MFI >= 42) ensures real money inflow backs the breakout.<br><br><b>Trap Rejection:</b> Any candle with an Upper Wick > 42% or 4+ consecutive green candles is automatically blocked to prevent buying the top.<br><br><b>اردو خلاصہ:</b> صرف ایک اشارے کے بجائے RSI، بولنگر بینڈز اور منی فلو انڈیکس کا سنگم حقیقی سرمائے کی آمد ثابت کرتا ہے اور لمبی اوپری بتی والے جال سے بچاتا ہے۔"
    },
    {
      lvl: 4, tag: "LEVEL 4 · INSTITUTIONAL (ANNUAL VIP)", title: "6. Bearish Market Survival & BTC-Independent Tier 1/2 RS",
      urTitle: "6. بیئرش مارکیٹ میں بقا اور بٹ کوائن سے آزاد کوائنز",
      summary: "How automated regime locks protect capital during BTC crashes while isolating Tier 1 Relative Strength.",
      body: "<b>Regime Protocol:</b> When BTC drops below -0.35%, 80% of altcoins follow downward. Our engine automatically locks standard entries and isolates only Tier 1 RS coins outperforming BTC by +2.0% on rising volume.<br><br><b>Position Sizing:</b> Reduce position size by 50% during defensive regimes and strictly enforce ATR Stop-Loss.<br><br><b>اردو خلاصہ:</b> بٹ کوائن کی مندی میں عام ٹریڈز روک کر صرف وہ طاقتور کوائنز منتخب کیے جاتے ہیں جو بٹ کوائن کے خلاف اپنی مضبوط خریداری برقرار رکھیں۔"
    }
  ]
};

window.openMasterKnowledge = function(key) {
  const item = window.ACADEMY_MASTER_DATA.terms[key];
  if (!item) return;
  const userLvl = (typeof member !== "undefined" && member) ? member.lvl : 1;
  const locked = userLvl < item.lvl;
  let modal = document.getElementById("master_know_modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "master_know_modal";
    modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:10001;align-items:center;justify-content:center;padding:16px;";
    modal.onclick = function() { modal.style.display = "none"; };
    document.body.appendChild(modal);
  }
  modal.innerHTML =
    '<div class="card" style="max-width:520px;width:100%;border:2px solid var(--gold);max-height:88vh;overflow-y:auto;" onclick="event.stopPropagation()">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
        '<span style="font-size:0.72rem;font-weight:800;color:var(--cyan);">📚 MASTERY LEVEL ' + item.lvl + ' · DEEP GUIDE</span>' +
        '<button class="btn" onclick="document.getElementById(\'master_know_modal\').style.display=\'none\'">✕</button>' +
      '</div>' +
      '<h3 style="margin:0 0 8px;color:var(--gold);">' + item.title + '</h3>' +
      '<p style="font-size:0.86rem;line-height:1.55;"><b>English:</b> ' + item.en + '</p>' +
      '<p style="font-size:0.88rem;line-height:1.6;direction:rtl;text-align:right;background:var(--panel2);padding:8px 10px;border-radius:8px;"><b>اردو تشریح:</b> ' + item.ur + '</p>' +
      (locked
        ? '<div style="padding:12px;border-radius:10px;background:rgba(240,185,11,0.12);border:1px solid var(--gold);margin:10px 0;font-size:0.84rem;">🔒 <b>Quant Formula, Worked Trade Example &amp; Shariah Rule</b> unlock in <b>Weekly Pro ($15)</b> or <b>Starter ($20)</b>.<br><button class="btn gold" style="margin-top:8px;width:100%;" onclick="document.getElementById(\'master_know_modal\').style.display=\'none\';openAuth();">Upgrade / Sign In</button></div>'
        : '<div style="font-size:0.83rem;line-height:1.55;display:flex;flex-direction:column;gap:8px;margin-top:8px;">' +
            '<div style="background:var(--panel2);padding:8px 10px;border-radius:8px;">📐 <b>Quant Rule:</b> ' + item.quant + '</div>' +
            '<div style="background:var(--panel2);padding:8px 10px;border-radius:8px;">💡 <b>Worked Example:</b> ' + item.example + '</div>' +
            '<div style="background:var(--panel2);padding:8px 10px;border-radius:8px;color:var(--green);">⚖️ <b>Shariah &amp; Risk Rule:</b> ' + item.shariah + '</div>' +
          '</div>') +
    '</div>';
  modal.style.display = "flex";
};

window.renderMasterCurriculum = function() {
  const box = document.getElementById("curriculum_box");
  if (!box) return;
  const userLvl = (typeof member !== "undefined" && member) ? member.lvl : 1;
  box.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
      '<div><h3 style="margin:0;color:var(--gold);">🎓 Shariah Spot Trading Academy — Progressive Mastery Syllabus</h3><div style="font-size:0.8rem;color:var(--muted);">Your Current Mastery Access: <b>Level ' + userLvl + ' of 4</b> · Click any lesson to study</div></div>' +
    '</div>' +
    '<div style="display:flex;flex-direction:column;gap:10px;">' +
      window.ACADEMY_MASTER_DATA.lessons.map(function(ls, idx) {
        const unlocked = userLvl >= ls.lvl;
        return '<div class="card" style="background:var(--panel2);border-color:' + (unlocked ? 'var(--line)' : 'rgba(240,185,11,0.35)') + ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;cursor:pointer;" onclick="var el=document.getElementById(\'ls_body_' + idx + '\');el.style.display=el.style.display===\'none\'?\'block\':\'none\';">' +
            '<div><span style="font-size:0.7rem;font-weight:800;color:var(--cyan);">' + ls.tag + '</span><h4 style="margin:3px 0 0;">' + ls.title + ' <span style="color:var(--gold);font-size:0.85rem;">(' + ls.urTitle + ')</span></h4></div>' +
            '<span class="btn ' + (unlocked ? '' : 'gold') + '" style="font-size:0.75rem;">' + (unlocked ? '📖 Read Lesson' : '🔒 Level ' + ls.lvl) + '</span>' +
          '</div>' +
          '<div id="ls_body_' + idx + '" style="display:none;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:0.85rem;line-height:1.65;">' +
            (unlocked
              ? ls.body
              : '<p style="color:var(--muted);margin:0 0 8px;">' + ls.summary + '</p><button class="btn gold" onclick="openAuth()">Unlock Level ' + ls.lvl + ' Mastery (Weekly Pro $15 / Starter $20)</button>') +
          '</div>' +
        '</div>';
      }).join("") +
    '</div>';
};
