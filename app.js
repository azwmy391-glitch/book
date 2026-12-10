const BOOK_SOURCES = {
  king: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ملك الظلال • King of Shadows • सायों का बादशाह</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@600;700&family=Cinzel:wght@600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root {
    --forest-950: #050e0a;
    --forest-900: #07140e;
    --forest-800: #0e241b;
    --gold: #d4af37;
    --gold-light: #f4dc8a;
    --paper: #fbf7ed;
    --paper-edge: #ebdfc8;
    --ink: #17251d;
    --ink-muted: #53675b;
    --accent: #87282e;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  body {
    background: radial-gradient(circle at center, #0e241b 0%, #06120d 65%, #030805 100%);
    color: #fbf7ed;
    font-family: 'Tajawal', 'Noto Sans Devanagari', 'Amiri', sans-serif;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 14px;
    overflow-x: hidden;
  }

  /* Fixed Top Bar Controls */
  .top-bar {
    width: 100%;
    max-width: 720px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    background: rgba(14, 36, 27, 0.9);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    z-index: 20;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
  }

  .brand-title {
    font-family: 'Cinzel', 'Amiri', serif;
    font-size: 0.95rem;
    color: var(--gold-light);
    font-weight: 700;
  }

  .lang-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn {
    background: rgba(255, 255, 255, 0.05);
    color: #e5ded2;
    border: 1px solid rgba(212, 175, 55, 0.35);
    padding: 6px 13px;
    border-radius: 999px;
    cursor: pointer;
    font-size: 0.86rem;
    font-weight: 600;
    transition: all 0.2s ease;
    font-family: inherit;
  }

  .btn:hover:not(:disabled) {
    background: rgba(212, 175, 55, 0.18);
    border-color: var(--gold);
    color: #fff;
  }

  .btn.active {
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    border-color: var(--gold);
    font-weight: 700;
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.4);
  }

  /* Single Page Reader Container */
  .stage {
    width: 100%;
    max-width: 720px;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 16px 0;
  }

  .book-card {
    width: 100%;
    min-height: 520px;
    background: linear-gradient(to right, #ede2cd 0%, var(--paper) 4%, var(--paper) 98%, #eae0cb 100%);
    color: var(--ink);
    border-radius: 14px;
    box-shadow:
      0 20px 50px rgba(0, 0, 0, 0.75),
      inset 0 0 0 1px rgba(212, 175, 55, 0.25),
      inset 22px 0 30px rgba(0, 0, 0, 0.06);
    padding: 36px 38px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    transition: opacity 0.22s ease;
  }

  /* Cover State */
  .book-card.is-cover {
    background: linear-gradient(150deg, #183a2c 0%, #0e241b 55%, #06120d 100%);
    color: var(--gold-light);
    border: 2px solid var(--gold);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), inset 0 0 50px rgba(212, 175, 55, 0.15);
    padding: 28px;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .cover-frame {
    border: 1.5px solid rgba(212, 175, 55, 0.55);
    padding: 32px 24px;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    border-radius: 10px;
    position: relative;
  }

  .cover-badge {
    font-size: 0.82rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold);
    border-bottom: 1px solid rgba(212, 175, 55, 0.4);
    padding-bottom: 8px;
    font-family: 'Cinzel', serif;
  }

  .cover-main-title {
    font-size: clamp(2.3rem, 5vw, 3.2rem);
    font-weight: 800;
    line-height: 1.25;
    margin: 18px 0 10px;
    color: #fff9e6;
    font-family: 'Amiri', 'Cinzel', serif;
    text-shadow: 0 4px 18px rgba(0,0,0,0.7);
  }

  .cover-sub-titles {
    font-size: 1.05rem;
    color: var(--gold-light);
    margin-bottom: 14px;
    opacity: 0.95;
  }

  .cover-tagline {
    font-size: 1.05rem;
    color: #e5ded2;
    max-width: 480px;
    line-height: 1.75;
    margin: 0 auto;
  }

  .open-cta-btn {
    margin-top: 22px;
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    border: none;
    padding: 11px 28px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    transition: transform 0.2s ease;
    font-family: inherit;
  }

  .open-cta-btn:hover {
    transform: translateY(-2px);
  }

  .cover-author {
    margin-top: 18px;
    font-size: 1.05rem;
    letter-spacing: 2px;
    color: var(--gold-light);
    font-weight: 700;
    font-family: 'Cinzel', serif;
  }

  /* Internal Page Styling (Natural Flow, No Inner Scrollbar) */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(135, 40, 46, 0.22);
    padding-bottom: 10px;
    margin-bottom: 20px;
    font-size: 0.86rem;
    color: var(--ink-muted);
    font-weight: 600;
  }

  .chapter-heading {
    color: var(--accent);
    font-size: clamp(1.5rem, 3vw, 1.85rem);
    font-weight: 700;
    margin-bottom: 16px;
    line-height: 1.35;
    font-family: 'Amiri', 'Cinzel', serif;
  }

  .page-body {
    font-size: 1.12rem;
    line-height: 1.95;
    color: var(--ink);
    flex: 1;
  }

  .page-body p {
    margin-bottom: 14px;
    text-align: justify;
  }

  .quote-box {
    border-right: 4px solid var(--accent);
    border-left: none;
    background: rgba(135, 40, 46, 0.07);
    padding: 12px 18px;
    margin: 16px 0;
    font-style: italic;
    font-weight: 600;
    color: #451518;
    border-radius: 6px 0 0 6px;
    line-height: 1.75;
  }

  .page-footer {
    margin-top: 24px;
    padding-top: 12px;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: space-between;
    font-size: 0.86rem;
    color: var(--ink-muted);
  }

  /* Bottom Navigation */
  .bottom-nav {
    width: 100%;
    max-width: 720px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    z-index: 20;
  }

  .nav-btn {
    min-width: 140px;
    padding: 10px 20px;
    font-size: 0.95rem;
    font-weight: 700;
    border-radius: 999px;
    background: linear-gradient(135deg, rgba(212,175,55,0.22), rgba(212,175,55,0.08));
    color: var(--gold-light);
    border: 1px solid var(--gold);
    cursor: pointer;
    transition: all 0.22s ease;
  }

  .nav-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    transform: translateY(-2px);
  }

  .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    border-color: rgba(212, 175, 55, 0.2);
  }

  .page-indicator {
    font-size: 0.95rem;
    color: var(--gold-light);
    font-weight: 700;
    background: rgba(14, 36, 27, 0.75);
    padding: 8px 18px;
    border-radius: 999px;
    border: 1px solid rgba(212, 175, 55, 0.25);
  }

  /* Table of Contents Modal */
  .toc-overlay {
    position: fixed;
    inset: 0;
    background: rgba(3, 10, 7, 0.85);
    backdrop-filter: blur(8px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 50;
    padding: 20px;
  }

  .toc-overlay.open { display: flex; }

  .toc-box {
    background: linear-gradient(155deg, #10261d, #06140e);
    border: 1px solid var(--gold);
    border-radius: 16px;
    padding: 24px;
    width: 100%;
    max-width: 440px;
    color: #fff;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
  }

  .toc-box h3 {
    color: var(--gold-light);
    margin-bottom: 14px;
    font-size: 1.3rem;
    font-family: 'Amiri', serif;
  }

  .toc-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
    max-height: 52vh;
    overflow-y: auto;
  }

  .toc-list li button {
    width: 100%;
    text-align: right;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(212, 175, 55, 0.22);
    color: #f7ead2;
    padding: 10px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.95rem;
    font-family: inherit;
    transition: all 0.2s ease;
  }

  .toc-list li button:hover {
    background: var(--gold);
    color: #07140e;
    font-weight: 700;
  }

  @media (max-width: 600px) {
    body {
      padding: 8px;
      justify-content: flex-start;
      gap: 0;
    }
    .top-bar {
      align-items: stretch;
      padding: 12px;
      gap: 10px;
    }
    .brand-title {
      max-width: 100%;
      font-size: 1rem;
      line-height: 1.6;
      overflow-wrap: anywhere;
    }
    .lang-group {
      display: grid;
      width: 100%;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .btn {
      min-width: 0;
      min-height: 42px;
      padding: 8px 10px;
      font-size: 0.94rem;
      white-space: normal;
    }
    .stage {
      min-height: 0;
      align-items: stretch;
      margin: 10px 0;
    }
    .book-card {
      min-height: 460px;
      padding: 22px 17px;
      border-radius: 12px;
    }
    .book-card.is-cover {
      min-height: 430px;
      padding: 14px;
    }
    .cover-frame {
      padding: 24px 14px;
      gap: 16px;
    }
    .cover-main-title {
      font-size: clamp(2rem, 9vw, 2.6rem);
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .cover-sub-titles {
      font-size: 1rem;
      line-height: 1.75;
      overflow-wrap: anywhere;
    }
    .cover-tagline {
      font-size: 1.08rem;
      line-height: 1.9;
      overflow-wrap: anywhere;
    }
    .open-cta-btn {
      min-height: 46px;
      padding: 12px 22px;
      font-size: 1.05rem;
    }
    .cover-author {
      font-size: 0.95rem;
      line-height: 1.6;
      letter-spacing: 0.1em;
    }
    .page-header {
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 8px;
      font-size: 0.9rem;
      line-height: 1.6;
    }
    .chapter-heading {
      margin-bottom: 12px;
      font-size: clamp(1.65rem, 7vw, 2rem);
      line-height: 1.45;
      overflow-wrap: anywhere;
    }
    .page-body {
      font-size: 1.12rem;
      line-height: 1.95;
      overflow-wrap: anywhere;
    }
    .page-body p {
      margin-bottom: 16px;
      text-align: right;
    }
    .quote-box {
      padding: 12px 14px;
      font-size: 1.07rem;
      line-height: 1.9;
      overflow-wrap: anywhere;
    }
    .page-footer {
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.88rem;
      line-height: 1.6;
    }
    .bottom-nav {
      gap: 7px;
      flex-wrap: nowrap;
    }
    .nav-btn {
      flex: 1 1 0;
      min-width: 0;
      padding: 10px 8px;
      font-size: 0.9rem;
      line-height: 1.35;
      white-space: normal;
    }
    .page-indicator {
      flex: 0 0 auto;
      padding: 8px 10px;
      font-size: 0.84rem;
      white-space: nowrap;
    }
    .toc-box {
      padding: 20px 16px;
    }
    .toc-list li button {
      min-height: 44px;
      font-size: 1rem;
      line-height: 1.6;
    }
  }

  @media (max-width: 380px) {
    .book-card { padding-inline: 14px; }
    .page-body { font-size: 1.08rem; line-height: 1.9; }
    .nav-btn { font-size: 0.82rem; padding-inline: 6px; }
    .page-indicator { font-size: 0.78rem; padding-inline: 8px; }
    .brand-title { font-size: 0.94rem; }
  }

  [dir="ltr"] .page-body p { text-align: left; }
  [dir="ltr"] .quote-box {
    border-right: none;
    border-left: 4px solid var(--accent);
    border-radius: 0 6px 6px 0;
    text-align: left;
  }
  [dir="ltr"] .toc-list li button { text-align: left; }
  [dir="ltr"] .bottom-nav,
  [dir="ltr"] .page-footer { direction: ltr; }
  /* Keep the next-page button on the right in Arabic, matching the English layout. */
  [dir="rtl"] .bottom-nav { direction: ltr; }
  [dir="rtl"] .bottom-nav .nav-btn,
  [dir="rtl"] .bottom-nav .page-indicator { direction: rtl; }
</style>
</head>
<body>

  <header class="top-bar">
    <div class="brand-title">ملك الظلال • King of Shadows</div>
    <button class="btn" id="btn-toc" onclick="toggleToc()">☰ الفهرس</button>
  </header>

  <main class="stage">
    <div class="book-card is-cover" id="book-card"></div>
  </main>

  <nav class="bottom-nav">
    <button class="nav-btn" id="prev-btn" onclick="prevPage()">صفحة سابقة</button>
    <span class="page-indicator" id="page-indicator">الغلاف</span>
    <button class="nav-btn" id="next-btn" onclick="nextPage()">صفحة تالية</button>
  </nav>

  <div class="toc-overlay" id="toc-overlay" onclick="if(event.target===this) toggleToc()">
    <div class="toc-box">
      <h3 id="toc-title">فهرس الفصول</h3>
      <ul class="toc-list" id="toc-list"></ul>
      <button class="btn" style="width:100%" onclick="toggleToc()" id="toc-close">إغلاق</button>
    </div>
  </div>

<script>
const bookData = {
  ar: {
    bookTitle: "ملك الظلال",
    season: "الموسم الأول • النسخة الكاملة",
    coverEdition: "رواية تفاعلية",
    authorLabel: "تأليف: RAYA",
    tagline: "ملحمة لا تُنسى عن الخيانة، والوفاء المطلق، وحماية العائلة مهما كان الثمن.",
    prev: "صفحة سابقة",
    next: "صفحة تالية",
    tocBtn: "☰ الفهرس",
    tocTitle: "فهرس الفصول",
    tocClose: "إغلاق",
    pageLabel: "صفحة",
    coverName: "الغلاف",
    openCta: "ابدأ القراءة",
    pages: [
      { type: "cover", toc: "الغلاف: ملك الظلال" },
      {
        toc: "المقدمة: ثمن العرش",
        tag: "المقدمة",
        title: "ثمن العرش",
        body: \`<p>لا تُبنى الإمبراطوريات بالقوة وحدها، بل تُشيَّد جدرانها الحقيقية من الوفاء والتضحية. خلف أضواء المدينة الصاخبة، يدور عالمٌ يتكلم فيه الصمت أعلى من الأسماء، ويحكمه رجلٌ واحد يُعرف بلقب <strong>«الملك»</strong>.</p>
        <p>ولكن حين يملك الحاكم ما يخشى فقدانه — ابنه البريء، وحبيبته الوفية، وعائلته — لا يهاجمه الأعداء من الأمام، بل يرتدون قناع القرب ويدسّون السم في الكأس.</p>
        <div class="quote-box">«الجلوس على العرش سهل، أما حماية من تحب من كل ظلٍّ يتربص بهم فتلك هي الملوكية الحقيقية.»</div>\`
      },
      {
        toc: "الفصل الأول: الليلة المسمومة",
        tag: "الفصل الأول",
        title: "الليلة المسمومة",
        body: \`<p>لم تكن تلك الليلة كسائر الليالي. وسط أضواء مجلسٍ خاص، حِيكت مؤامرة صامتة؛ فقد دُسَّ مخدّرٌ قوي في كأسٍ قُدِّم بيدٍ كانت محل ثقة، بهدف كسر وعي «الملك» وإسقاطه.</p>
        <p>كانت ليلةً قاسيةً وثقيلة، تباطأت فيها الأنفاس وتراقصت الظلال على الجدران. لكن المتآمرين نسوا حقيقةً واحدة: من صُنع من النار لا يمكن للظلام أن يبتلعه.</p>
        <div class="quote-box">«اختبرت تلك الليلة الجسد، لكنها حوّلت العزيمة إلى فولاذٍ لا ينكسر.»</div>\`
      },
      {
        toc: "الفصل الثاني: الدرع المنيع",
        tag: "الفصل الثاني",
        title: "الدرع المنيع",
        body: \`<p>حين طرقت العاصفة الأبواب، وقفت ثلاثة أركان كالجبال الراسخة. لم يكن في عيني حبيبته خوفٌ ولا تردد، بل أمسكت بيد «الملك» بثبات، مؤكدةً أن أي مؤامرة لن تقطع هذا الرباط.</p>
        <p>وعلى الجانب الآخر، تحرّك شقيقه المافيا بهدوءٍ قاتل وأغلق كل منافذ المدينة، بينما واصل المساعد الوفي العمل طوال الليل لجمع كل الخيوط... فقد حان وقت الحساب.</p>\`
      },
      {
        toc: "الفصل الثالث: عيون البراءة",
        tag: "الفصل الثالث",
        title: "عيون البراءة",
        body: \`<p>مع خيوط الفجر الأولى، حين احتضن «الملك» ابنه الصغير، هدأت العاصفة في صدره للحظة. كانت الثقة النقية في عيني ابنه مصدر قوته الأعظم وأمانته الكبرى.</p>
        <p>في تلك اللحظة حُسم القرار: لم تعد هذه المعركة مجرد ردٍّ على خيانة، بل أصبحت حرباً لضمان أن يرث ابنه النور وحده، لا الظلال.</p>
        <div class="quote-box">«إن كان ثمن ابتسامة ابني إمبراطوريةً بأكملها، فسأدفعه دون تردد.»</div>\`
      },
      {
        toc: "الفصل الرابع: كشف وجه الخائن",
        tag: "الفصل الرابع",
        title: "كشف وجه الخائن",
        body: \`<p>في جوف الليل، وضع المساعد الملف المنتظر على الطاولة. كان بداخله اسم الرجل الذي يبتسم على مائدتهم نهاراً، ويتآمر مع الأعداء ليلاً.</p>
        <p>نظر شقيق المافيا إلى الملف وتفقّد سلاحه بهدوء. ظنّ الخائن أن خطته قد نجحت، ولم يدرك أن الصياد قد وقع بنفسه في الفخ.</p>\`
      },
      {
        toc: "الفصل الخامس: الحساب بين الظلال",
        tag: "الفصل الخامس • الخاتمة",
        title: "الحساب بين الظلال",
        body: \`<p>في سكون الميناء المظلم، وحين وقف الخائن وجهاً لوجه أمام «الملك»، مادت الأرض من تحت قدميه. أغلق «الملك» زرّ معطفه وقال بهدوء: <em>«الخيانة تأتي دائماً من الداخل، لكن عقابها يكون دائماً الأخير.»</em></p>
        <p>في تلك الليلة أُغلق فصل الغدر إلى الأبد. ومع الصباح كانت العائلة آمنة، وحبيبته مطمئنة، وابنه يبتسم بحرية. ولكن في مدينةٍ بعيدة، بدأ هاتفٌ مجهول بالرنين... <strong>لقد بدأت نُذر الموسم الثاني.</strong></p>\`
      }
    ]
  },
  en: {
    bookTitle: "King of Shadows",
    season: "Season 1 • Complete Edition",
    coverEdition: "Interactive Novel",
    authorLabel: "Written by: RAYA",
    tagline: "An unforgettable saga of betrayal, fierce loyalty, and protecting family at all costs.",
    prev: "Previous Page",
    next: "Next Page",
    tocBtn: "☰ Contents",
    tocTitle: "Table of Contents",
    tocClose: "Close",
    pageLabel: "Page",
    coverName: "Cover",
    openCta: "Start Reading",
    pages: [
      { type: "cover", toc: "Cover: King of Shadows" },
      {
        toc: "Prologue: The Price of the Throne",
        tag: "Prologue",
        title: "The Price of the Throne",
        body: \`<p>An empire is never built on strength alone—its true walls are forged from loyalty and sacrifice. Beneath the city lights lies a world where silence speaks louder than names, ruled by one sovereign figure—<strong>'The King'</strong>.</p>
        <p>Yet when a ruler has everything to lose—his innocent son, his devoted girlfriend, and his blood—enemies never strike from the front. They wear the mask of trust and poison the cup from within.</p>
        <div class="quote-box">"Sitting on the throne is easy; shielding the ones you love from every shadow is true kingship."</div>\`
      },
      {
        toc: "Chapter 1: The Poisoned Night",
        tag: "Chapter 1",
        title: "The Poisoned Night",
        body: \`<p>That night was unlike any other. Amid the glow of a private gathering, a silent plot unfolded. A glass handed over by a trusted face had been laced with a potent sedative—meant to shatter the King's awareness and bring him down.</p>
        <p>It was a grueling, suffocating night. Every breath felt heavy and shadows stretched across the walls. Yet the conspirators forgot one truth: a man forged in fire cannot be swallowed by the dark.</p>
        <div class="quote-box">"That night tested the body, yet turned resolve into unbreakable steel."</div>\`
      },
      {
        toc: "Chapter 2: The Unbreakable Shield",
        tag: "Chapter 2",
        title: "The Unbreakable Shield",
        body: \`<p>As the storm hammered at the gates, three pillars stood unshaken. In his girlfriend's eyes there was neither fear nor doubt—she held the King's hand tightly, proving that no conspiracy could sever their bond.</p>
        <p>Meanwhile, his mafia brother moved with lethal, quiet precision, locking down every exit in the city. Beside them, the loyal assistant worked through the night piecing every clue together—because the hour of reckoning had arrived.</p>\`
      },
      {
        toc: "Chapter 3: Innocent Eyes",
        tag: "Chapter 3",
        title: "Innocent Eyes",
        body: \`<p>With the first light of dawn, when the King held his young son close, the raging storm inside his chest stilled for a moment. The pure trust in his son's eyes was both his greatest strength and his highest duty.</p>
        <p>In that instant, his path became absolute: this war was no longer mere retaliation—it was a battle to ensure his son inherited only the light, never the shadows.</p>
        <div class="quote-box">"If the price of my son's smile is an entire empire, I will pay it without hesitation."</div>\`
      },
      {
        toc: "Chapter 4: Unmasking the Traitor",
        tag: "Chapter 4",
        title: "Unmasking the Traitor",
        body: \`<p>In the dead of night, the assistant placed the long-awaited dossier on the desk. Inside was the name of the man who smiled at their table by day while trading secrets with enemies by night.</p>
        <p>The mafia brother glanced at the file and calmly checked his magazine. The traitor believed his scheme had succeeded—unaware that the hunter had already stepped into his own trap.</p>\`
      },
      {
        toc: "Chapter 5: Reckoning in the Shadows",
        tag: "Chapter 5 • Finale",
        title: "Reckoning in the Shadows",
        body: \`<p>In the quiet of the darkened docks, when the traitor finally stood face-to-face with the King, the ground vanished beneath his feet. Buttoning his coat, the King spoke calmly: <em>"Betrayal always comes from within, and its judgment is always final."</em></p>
        <p>That night, the chapter of treachery closed forever. By morning, his family was safe, his girlfriend breathed in peace, and his son smiled freely. Yet miles away, an unknown phone began to ring... <strong>Season 2 had just begun.</strong></p>\`
      }
    ]
  },
  hi: {
    bookTitle: "सायों का बादशाह",
    season: "सीज़न 1 • संपूर्ण संस्करण",
    coverEdition: "इंटरैक्टिव उपन्यास",
    authorLabel: "लेखक: RAYA",
    tagline: "धोखा, वफ़ादारी, और अपनों की हिफ़ाज़त के लिए लड़ी गई एक कभी न भूलने वाली दास्तान।",
    prev: "पिछला पन्ना",
    next: "अगला पन्ना",
    tocBtn: "☰ अध्याय सूची",
    tocTitle: "अध्याय सूची",
    tocClose: "बंद करें",
    pageLabel: "पन्ना",
    coverName: "कवर",
    openCta: "पढ़ना शुरू करें",
    pages: [
      { type: "cover", toc: "कवर पेज: सायों का बादशाह" },
      {
        toc: "भूमिका: सिंहासन की कीमत",
        tag: "भूमिका",
        title: "सिंहासन की कीमत",
        body: \`<p>हर साम्राज्य की नींव सिर्फ़ ताक़त से नहीं रखी जाती—उसकी असली दीवारें वफ़ादारी और बलिदान से बनती हैं। शहर की चकाचौंध के पीछे एक ऐसी दुनिया भी चलती है जहाँ नाम से ज़्यादा खामोशी बोलती है, और उस दुनिया का एक ही बादशाह है—<strong>'किंग'</strong>।</p>
        <p>लेकिन जब बादशाह के पास खोने के लिए उसका परिवार, उसका मासूम बेटा, और उसकी जान से प्यारी गर्लफ्रेंड हो, तो दुश्मन सामने से वार नहीं करते। वे अपनों के भेस में ज़हर घोलते हैं।</p>
        <div class="quote-box">"सिंहासन पर बैठना आसान है, पर अपनों को हर साये से महफ़ूज़ रखना ही असली बादशाहत है।"</div>\`
      },
      {
        toc: "अध्याय 1: ज़हर भरी रात",
        tag: "अध्याय 1",
        title: "ज़हर भरी रात",
        body: \`<p>वह रात आम रातों जैसी नहीं थी। महफ़िल की रोशनी के बीच एक ऐसी चाल चली गई जिसकी किसी को भनक तक नहीं थी। किसी अपने ही हाथ से दिए गए जाम में नशीली दवा मिलाई गई थी—मक़सद था 'किंग' की ताक़त और होश को तोड़ना।</p>
        <p>वह रात बेहद कठिन और भारी थी। साँसें धीमी पड़ रही थीं, परछाइयाँ दीवारों पर नाच रही थीं, और हर पल एक इम्तिहान बन गया था। लेकिन दुश्मन यह भूल गए थे कि जो आग से तपकर बना हो, उसे अंधेरा निगल नहीं सकता।</p>
        <div class="quote-box">"उस रात ने शरीर को ज़रूर आज़माया, मगर इरादों को फ़ौलाद बना दिया।"</div>\`
      },
      {
        toc: "अध्याय 2: अटूट ढाल और वफ़ादारी",
        tag: "अध्याय 2",
        title: "अटूट ढाल और वफ़ादारी",
        body: \`<p>जब तूफ़ान दरवाज़े पर दस्तक दे रहा था, तब तीन चेहरे चट्टान की तरह खड़े रहे। गर्लफ्रेंड की आँखों में न डर था, न शिकवा—उसने 'किंग' का हाथ थामे रखा, जैसे कह रही हो कि दुनिया की कोई साज़िश इस साथ को नहीं तोड़ सकती।</p>
        <p>दूसरी तरफ़, माफिया भाई की खामोशी में बारूद जैसी ठंडक थी। उसने बिना एक शब्द कहे शहर के हर कोने की नाकाबंदी कर दी। और वफ़ादार असिस्टेंट रात भर जागकर एक-एक सुराग जोड़ता रहा—क्योंकि अब हिसाब बराबर करने का वक़्त आ चुका था।</p>\`
      },
      {
        toc: "अध्याय 3: बेटे की मासूम आँखें",
        tag: "अध्याय 3",
        title: "बेटे की मासूम आँखें",
        body: \`<p>सुबह की पहली किरण के साथ जब 'किंग' ने अपने बेटे को गले लगाया, तो दिल के अंदर का सारा तूफ़ान एक पल के लिए थम गया। बेटे की मासूम आँखों में छिपे सवाल और उसका निश्छल भरोसा 'किंग' की सबसे बड़ी ताक़त भी था और सबसे बड़ी ज़िम्मेदारी भी।</p>
        <p>उसी पल तय हो गया कि यह जंग अब सिर्फ़ किसी साज़िश का जवाब नहीं होगी—यह उस भविष्य को बचाने की लड़ाई होगी जहाँ बेटे के हिस्से में सिर्फ़ उजाला आए, साये नहीं।</p>
        <div class="quote-box">"मेरे बेटे की मुस्कान की कीमत अगर पूरी सल्तनत भी हो, तो वह सौदा मुझे मंज़ूर है।"</div>\`
      },
      {
        toc: "अध्याय 4: गद्दार का चेहरा",
        tag: "अध्याय 4",
        title: "गद्दार का चेहरा",
        body: \`<p>रात के दूसरे पहर में असिस्टेंट ने मेज़ पर वह फ़ाइल रखी जिसका इंतज़ार था। उसमें उस चेहरे का नाम दर्ज था जो मुस्कुराते हुए महफ़िल में साथ बैठता था, लेकिन पीठ पीछे दुश्मनों से हाथ मिला चुका था।</p>
        <p>माफिया भाई ने फ़ाइल देखी और हल्की-सी मुस्कान के साथ बंदूक की मैगज़ीन जाँची। गद्दार को लग रहा था कि उसकी चाल कामयाब हो गई है—उसे अंदाज़ा नहीं था कि शिकारी खुद जाल में फँस चुका है।</p>\`
      },
      {
        toc: "अध्याय 5: सायों के बीच फ़ैसला",
        tag: "अध्याय 5 • सीज़न 1 का अंत",
        title: "सायों के बीच फ़ैसला",
        body: \`<p>अंधेरी गोदी के सन्नाटे में जब गद्दार का सामना 'किंग' से हुआ, तो उसके पैरों तले ज़मीन खिसक गई। 'किंग' ने कोट का बटन बंद किया और शांत आवाज़ में कहा—<em>"धोखा हमेशा बाहर से नहीं आता, लेकिन उसकी सज़ा हमेशा आख़िरी होती है।"</em></p>
        <p>उस रात गद्दारी का अध्याय हमेशा के लिए बंद हो गया। सुबह हुई तो परिवार सुरक्षित था, गर्लफ्रेंड के चेहरे पर सुकून था और बेटा महफ़ूज़। पर दूर किसी अनजान शहर से एक नया फ़ोन बजा... <strong>सीज़न 2 की आहट शुरू हो चुकी थी।</strong></p>\`
      }
    ]
  }
};

let currentLang = 'ar';
let currentPage = 0;

function renderBook() {
  const data = bookData[currentLang];
  const card = document.getElementById('book-card');
  const page = data.pages[currentPage];

  card.style.opacity = '0';

  setTimeout(() => {
    card.className = 'book-card' + (page.type === 'cover' ? ' is-cover' : '');

    if (page.type === 'cover') {
      card.innerHTML = \`
        <div class="cover-frame">
          <div class="cover-badge">\${data.season}</div>
          <div>
            <h1 class="cover-main-title">\${data.bookTitle}</h1>
            <div class="cover-sub-titles">\${data.coverEdition}</div>
            <p class="cover-tagline">\${data.tagline}</p>
            <button class="open-cta-btn" onclick="nextPage()">\${data.openCta}</button>
          </div>
          <div class="cover-author">\${data.authorLabel}</div>
        </div>
      \`;
    } else {
      card.innerHTML = \`
        <div>
          <div class="page-header">
            <span>\${data.bookTitle}</span>
            <span>\${page.tag}</span>
          </div>
          <h2 class="chapter-heading">\${page.title}</h2>
          <div class="page-body">\${page.body}</div>
        </div>
        <div class="page-footer">
          <span>RAYA</span>
          <span>\${data.pageLabel} \${currentPage} / \${data.pages.length - 1}</span>
        </div>
      \`;
    }

    document.querySelector('.brand-title').textContent = data.bookTitle;
    document.title = data.bookTitle;
    document.getElementById('prev-btn').textContent = data.prev;
    document.getElementById('next-btn').textContent = data.next;
    document.getElementById('btn-toc').textContent = data.tocBtn;
    document.getElementById('prev-btn').disabled = currentPage === 0;
    document.getElementById('next-btn').disabled = currentPage === data.pages.length - 1;
    document.getElementById('page-indicator').textContent =
      currentPage === 0 ? data.coverName : \`\${data.pageLabel} \${currentPage} / \${data.pages.length - 1}\`;

    card.style.opacity = '1';
    renderToc();
  }, 100);
}

function setLang(lang) {
  if (!bookData[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  ['ar', 'en', 'hi'].forEach(l => {
    const button = document.getElementById('btn-' + l);
    if (button) button.classList.toggle('active', l === lang);
  });
  renderBook();
}

function nextPage() {
  const max = bookData[currentLang].pages.length - 1;
  if (currentPage < max) {
    currentPage++;
    renderBook();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    renderBook();
  }
}

function goToPage(index) {
  currentPage = index;
  toggleToc();
  renderBook();
}

function renderToc() {
  const data = bookData[currentLang];
  document.getElementById('toc-title').textContent = data.tocTitle;
  document.getElementById('toc-close').textContent = data.tocClose;

  const list = document.getElementById('toc-list');
  list.innerHTML = '';
  data.pages.forEach((p, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = p.toc;
    btn.onclick = () => goToPage(idx);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function toggleToc() {
  document.getElementById('toc-overlay').classList.toggle('open');
}

renderBook();
</script>
</body>
</html>`,

  awna: `<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>الأونة — Al-Awna | كتاب تفاعلي</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@600;700&family=Cinzel:wght@600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root {
    --forest-950: #050e0a;
    --forest-900: #07140e;
    --forest-800: #0e241b;
    --gold: #d4af37;
    --gold-light: #f4dc8a;
    --paper: #fbf7ed;
    --paper-edge: #ebdfc8;
    --ink: #17251d;
    --ink-muted: #53675b;
    --accent: #1c5b4e;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  body {
    background: radial-gradient(circle at center, #0e241b 0%, #06120d 65%, #030805 100%);
    color: #fbf7ed;
    font-family: 'Tajawal', 'Noto Sans Devanagari', 'Amiri', sans-serif;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 14px;
    overflow-x: hidden;
  }

  /* Fixed Top Bar Controls */
  .top-bar {
    width: 100%;
    max-width: 720px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    background: rgba(14, 36, 27, 0.9);
    border: 1px solid rgba(212, 175, 55, 0.35);
    border-radius: 12px;
    backdrop-filter: blur(10px);
    z-index: 20;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
  }

  .brand-title {
    font-family: 'Cinzel', 'Amiri', serif;
    font-size: 0.95rem;
    color: var(--gold-light);
    font-weight: 700;
  }

  .lang-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn {
    background: rgba(255, 255, 255, 0.05);
    color: #e5ded2;
    border: 1px solid rgba(212, 175, 55, 0.35);
    padding: 6px 13px;
    border-radius: 999px;
    cursor: pointer;
    font-size: 0.86rem;
    font-weight: 600;
    transition: all 0.2s ease;
    font-family: inherit;
  }

  .btn:hover:not(:disabled) {
    background: rgba(212, 175, 55, 0.18);
    border-color: var(--gold);
    color: #fff;
  }

  .btn.active {
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    border-color: var(--gold);
    font-weight: 700;
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.4);
  }

  /* Single Page Reader Container */
  .stage {
    width: 100%;
    max-width: 720px;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 16px 0;
  }

  .book-card {
    width: 100%;
    min-height: 520px;
    background: linear-gradient(to right, #ede2cd 0%, var(--paper) 4%, var(--paper) 98%, #eae0cb 100%);
    color: var(--ink);
    border-radius: 14px;
    box-shadow:
      0 20px 50px rgba(0, 0, 0, 0.75),
      inset 0 0 0 1px rgba(212, 175, 55, 0.25),
      inset 22px 0 30px rgba(0, 0, 0, 0.06);
    padding: 36px 38px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    transition: opacity 0.22s ease;
  }

  /* Cover State */
  .book-card.is-cover {
    background: linear-gradient(150deg, #183a2c 0%, #0e241b 55%, #06120d 100%);
    color: var(--gold-light);
    border: 2px solid var(--gold);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85), inset 0 0 50px rgba(212, 175, 55, 0.15);
    padding: 28px;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .cover-frame {
    border: 1.5px solid rgba(212, 175, 55, 0.55);
    padding: 32px 24px;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    border-radius: 10px;
    position: relative;
  }

  .cover-badge {
    font-size: 0.82rem;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold);
    border-bottom: 1px solid rgba(212, 175, 55, 0.4);
    padding-bottom: 8px;
    font-family: 'Cinzel', serif;
  }

  .cover-main-title {
    font-size: clamp(2.3rem, 5vw, 3.2rem);
    font-weight: 800;
    line-height: 1.25;
    margin: 18px 0 10px;
    color: #fff9e6;
    font-family: 'Amiri', 'Cinzel', serif;
    text-shadow: 0 4px 18px rgba(0,0,0,0.7);
  }

  .cover-sub-titles {
    font-size: 1.05rem;
    color: var(--gold-light);
    margin-bottom: 14px;
    opacity: 0.95;
  }

  .cover-tagline {
    font-size: 1.05rem;
    color: #e5ded2;
    max-width: 480px;
    line-height: 1.75;
    margin: 0 auto;
  }

  .open-cta-btn {
    margin-top: 22px;
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    border: none;
    padding: 11px 28px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    transition: transform 0.2s ease;
    font-family: inherit;
  }

  .open-cta-btn:hover {
    transform: translateY(-2px);
  }

  .cover-author {
    margin-top: 18px;
    font-size: 1.05rem;
    letter-spacing: 2px;
    color: var(--gold-light);
    font-weight: 700;
    font-family: 'Cinzel', serif;
  }

  /* Internal Page Styling */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(28, 91, 78, 0.22);
    padding-bottom: 10px;
    margin-bottom: 20px;
    font-size: 0.86rem;
    color: var(--ink-muted);
    font-weight: 600;
  }

  .chapter-heading {
    color: var(--accent);
    font-size: clamp(1.5rem, 3vw, 1.85rem);
    font-weight: 700;
    margin-bottom: 16px;
    line-height: 1.35;
    font-family: 'Amiri', 'Cinzel', serif;
  }

  .page-body {
    font-size: 1.12rem;
    line-height: 1.95;
    color: var(--ink);
    flex: 1;
  }

  .page-body p {
    margin-bottom: 14px;
    text-align: justify;
  }

  .quote-box {
    border-right: 4px solid var(--accent);
    border-left: none;
    background: rgba(28, 91, 78, 0.08);
    padding: 12px 18px;
    margin: 16px 0;
    font-style: italic;
    font-weight: 600;
    color: #0e342c;
    border-radius: 6px 0 0 6px;
    line-height: 1.75;
  }

  .page-footer {
    margin-top: 24px;
    padding-top: 12px;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: space-between;
    font-size: 0.86rem;
    color: var(--ink-muted);
  }

  /* Bottom Navigation */
  .bottom-nav {
    width: 100%;
    max-width: 720px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    z-index: 20;
  }

  .nav-btn {
    min-width: 140px;
    padding: 10px 20px;
    font-size: 0.95rem;
    font-weight: 700;
    border-radius: 999px;
    background: linear-gradient(135deg, rgba(212,175,55,0.22), rgba(212,175,55,0.08));
    color: var(--gold-light);
    border: 1px solid var(--gold);
    cursor: pointer;
    transition: all 0.22s ease;
  }

  .nav-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    color: #07140e;
    transform: translateY(-2px);
  }

  .nav-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    border-color: rgba(212, 175, 55, 0.2);
  }

  .page-indicator {
    font-size: 0.95rem;
    color: var(--gold-light);
    font-weight: 700;
    background: rgba(14, 36, 27, 0.75);
    padding: 8px 18px;
    border-radius: 999px;
    border: 1px solid rgba(212, 175, 55, 0.25);
  }

  /* Table of Contents Modal */
  .toc-overlay {
    position: fixed;
    inset: 0;
    background: rgba(3, 10, 7, 0.85);
    backdrop-filter: blur(8px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 50;
    padding: 20px;
  }

  .toc-overlay.open { display: flex; }

  .toc-box {
    background: linear-gradient(155deg, #10261d, #06140e);
    border: 1px solid var(--gold);
    border-radius: 16px;
    padding: 24px;
    width: 100%;
    max-width: 440px;
    color: #fff;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
  }

  .toc-box h3 {
    color: var(--gold-light);
    margin-bottom: 14px;
    font-size: 1.3rem;
    font-family: 'Amiri', serif;
  }

  .toc-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 18px;
    max-height: 52vh;
    overflow-y: auto;
  }

  .toc-list li button {
    width: 100%;
    text-align: right;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(212, 175, 55, 0.22);
    color: #f7ead2;
    padding: 10px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.95rem;
    font-family: inherit;
    transition: all 0.2s ease;
  }

  .toc-list li button:hover {
    background: var(--gold);
    color: #07140e;
    font-weight: 700;
  }

  @media (max-width: 600px) {
    body {
      padding: 8px;
      justify-content: flex-start;
      gap: 0;
    }
    .top-bar {
      align-items: stretch;
      padding: 12px;
      gap: 10px;
    }
    .brand-title {
      max-width: 100%;
      font-size: 1rem;
      line-height: 1.6;
      overflow-wrap: anywhere;
    }
    .lang-group {
      display: grid;
      width: 100%;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .btn {
      min-width: 0;
      min-height: 42px;
      padding: 8px 10px;
      font-size: 0.94rem;
      white-space: normal;
    }
    .stage {
      min-height: 0;
      align-items: stretch;
      margin: 10px 0;
    }
    .book-card {
      min-height: 460px;
      padding: 22px 17px;
      border-radius: 12px;
    }
    .book-card.is-cover {
      min-height: 430px;
      padding: 14px;
    }
    .cover-frame {
      padding: 24px 14px;
      gap: 16px;
    }
    .cover-main-title {
      font-size: clamp(2rem, 9vw, 2.6rem);
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .cover-sub-titles {
      font-size: 1rem;
      line-height: 1.75;
      overflow-wrap: anywhere;
    }
    .cover-tagline {
      font-size: 1.08rem;
      line-height: 1.9;
      overflow-wrap: anywhere;
    }
    .open-cta-btn {
      min-height: 46px;
      padding: 12px 22px;
      font-size: 1.05rem;
    }
    .cover-author {
      font-size: 0.95rem;
      line-height: 1.6;
      letter-spacing: 0.1em;
    }
    .page-header {
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 8px;
      font-size: 0.9rem;
      line-height: 1.6;
    }
    .chapter-heading {
      margin-bottom: 12px;
      font-size: clamp(1.65rem, 7vw, 2rem);
      line-height: 1.45;
      overflow-wrap: anywhere;
    }
    .page-body {
      font-size: 1.12rem;
      line-height: 1.95;
      overflow-wrap: anywhere;
    }
    .page-body p {
      margin-bottom: 16px;
      text-align: right;
    }
    .quote-box {
      padding: 12px 14px;
      font-size: 1.07rem;
      line-height: 1.9;
      overflow-wrap: anywhere;
    }
    .page-footer {
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.88rem;
      line-height: 1.6;
    }
    .bottom-nav {
      gap: 7px;
      flex-wrap: nowrap;
    }
    .nav-btn {
      flex: 1 1 0;
      min-width: 0;
      padding: 10px 8px;
      font-size: 0.9rem;
      line-height: 1.35;
      white-space: normal;
    }
    .page-indicator {
      flex: 0 0 auto;
      padding: 8px 10px;
      font-size: 0.84rem;
      white-space: nowrap;
    }
    .toc-box {
      padding: 20px 16px;
    }
    .toc-list li button {
      min-height: 44px;
      font-size: 1rem;
      line-height: 1.6;
    }
  }

  @media (max-width: 380px) {
    .book-card { padding-inline: 14px; }
    .page-body { font-size: 1.08rem; line-height: 1.9; }
    .nav-btn { font-size: 0.82rem; padding-inline: 6px; }
    .page-indicator { font-size: 0.78rem; padding-inline: 8px; }
    .brand-title { font-size: 0.94rem; }
  }

  [dir="ltr"] .page-body p { text-align: left; }
  [dir="ltr"] .quote-box {
    border-right: none;
    border-left: 4px solid var(--accent);
    border-radius: 0 6px 6px 0;
    text-align: left;
  }
  [dir="ltr"] .toc-list li button { text-align: left; }
  [dir="ltr"] .bottom-nav,
  [dir="ltr"] .page-footer { direction: ltr; }
  /* Keep the next-page button on the right in Arabic, matching the English layout. */
  [dir="rtl"] .bottom-nav { direction: ltr; }
  [dir="rtl"] .bottom-nav .nav-btn,
  [dir="rtl"] .bottom-nav .page-indicator { direction: rtl; }
</style>
</head>
<body>

  <header class="top-bar">
    <div class="brand-title">الأونة • Al-Awna</div>
    <button class="btn" id="btn-toc" onclick="toggleToc()">☰ الفهرس</button>
  </header>

  <main class="stage">
    <div class="book-card is-cover" id="book-card"></div>
  </main>

  <nav class="bottom-nav">
    <button class="nav-btn" id="prev-btn" onclick="prevPage()">صفحة سابقة</button>
    <span class="page-indicator" id="page-indicator">الغلاف</span>
    <button class="nav-btn" id="next-btn" onclick="nextPage()">صفحة تالية</button>
  </nav>

  <div class="toc-overlay" id="toc-overlay" onclick="if(event.target===this) toggleToc()">
    <div class="toc-box">
      <h3 id="toc-title">فهرس الفصول</h3>
      <ul class="toc-list" id="toc-list"></ul>
      <button class="btn" style="width:100%" onclick="toggleToc()" id="toc-close">إغلاق</button>
    </div>
  </div>

<script>
const bookData = {
  ar: {
    bookTitle: "الأونة",
    season: "رواية تفاعلية • النسخة الكاملة",
    coverEdition: "رواية الأونة",
    authorLabel: "تأليف: RAYA",
    tagline: "شبحُ اللحظة العالقة بين الماضي والحاضر في قصرٍ نسيته الريح والزمن.",
    prev: "صفحة سابقة",
    next: "صفحة تالية",
    tocBtn: "☰ الفهرس",
    tocTitle: "فهرس الفصول",
    tocClose: "إغلاق",
    pageLabel: "صفحة",
    coverName: "الغلاف",
    openCta: "ابدأ القراءة",
    pages: [
      { type: "cover", toc: "الغلاف: الأونة" },
      {
        toc: "المقدمة: ذاكرةٌ قبل الوصول",
        tag: "المقدمة",
        title: "ذاكرةٌ قبل الوصول",
        body: \`<p>قبل أن تطأ قدما سمير عتبة القصر، كانت الحكاية قد بدأت قبل مئات السنين؛ في لحظة وداعٍ توقفت عندها الكلمات، وبقي أثرها عالقًا بين جدرانٍ ابتلعها الصمت والرمال.</p>
        <p>لم يكن القصر مجرد بناءٍ مهجور، ولم تكن «الأونة» اسمًا يتناقله أهل القرية للتخويف، بل سرًّا ينتظر من يقترب منه بقلبٍ صبور وعينين تبحثان عن الحقيقة.</p>
        <div class="quote-box">«بعض الحكايات لا تنتهي حين يغادر أصحابها، بل تنتظر من يعيد إليها صوتها.»</div>\`
      },
      {
        toc: "الفصل الأول: القصر عند حافة الرمال",
        tag: "الفصل الأول",
        title: "القصر عند حافة الرمال",
        body: \`<p>عند أطراف واحةٍ قديمة تحيط بها الكثبان الذهبية، وقف قصرٌ حجريٌّ مهجور لا يجرؤ أهل القرية على الاقتراب منه بعد غروب الشمس. كان الأهالي يهمسون باسم ساكِنه الخفيّ: <strong>«الأونة»</strong>، روحٌ لا تُخيف بالصراخ، بل تُربك القلب بهدوءٍ يشبه توقّف الزمن.</p>
        <div class="quote-box">«مَنْ يَدْخُلُ هُنَا يَجِدُ السِّرَّ»</div>
        <p>وصل «سمير»، الباحث الشغوف بالمخطوطات المفقودة، ومعه فانوسٌ نحاسيّ ودفترٌ جلديّ قديم. دفع الباب الخشبي الثقيل فصدر عنه صريرٌ خافت كأن القصر يتنهد بعد سباتٍ طويل. تسلل ضوء القمر الفضي عبر النوافذ المرتفعة ليضيء ذرات الغبار العالقة في الهواء، وفي نهاية الممر لمع ضوءٌ أزرق شاحب يشبه نبض نجمة بعيدة.</p>\`
      },
      {
        toc: "الفصل الثاني: شبحُ الأونة",
        tag: "الفصل الثاني",
        title: "شبحُ الأونة",
        body: \`<p>عند منعطف الدرج الحجري، ظهر طيفٌ شفاف يرتدي عباءةً داكنة تتمايل بلا ريح. لم يكن وجهه مخيفاً، بل يحمل ملامح حزنٍ نبيل ووقارٍ قديم، كأنّه حارسٌ نسي لماذا بقي منتظراً.</p>
        <div class="quote-box">«لِمَاذَا أَيْقَظْتَ صَمْتَ السِّنِين؟»</div>
        <p>ارتجف لهب الفانوس في يد سمير، لكنه رفع الفانوس بهدوء وأجاب: «لم آتِ لأزعج صمتك، بل لأفهم حكاية هذا المكان ولحظةً انكسر فيها الزمن.»</p>
        <p>أوضح الطيف أن «الأونة» ليست شبحاً شريراً، بل كيانٌ ارتبط بلحظة وداعٍ لم تكتمل قبل مئات السنين، بانتظار من يقرأ الرسالة المنسية في مكتبة النجوم لتستريح الذاكرة.</p>\`
      },
      {
        toc: "الفصل الثالث: الساعة الزرقاء",
        tag: "الفصل الثالث",
        title: "الساعة الزرقاء",
        body: \`<p>قاد الطيفُ سميراً إلى قاعةٍ دائرية سقفها مرسوم بالأبراج والنجوم. في وسطها انتصبت ساعةٌ رملية زجاجية تنساب فيها رمالٌ زرقاء متوهجة صعوداً وهبوطاً في حركةٍ ساحرة.</p>
        <p>فتح سمير دفتراً منقوشاً بالذهب فوجد رسالةً كُتبت بخطٍ أنيق تتحدث عن عهدٍ قديم بين حارس القصر ومسافرٍ عبر الصحراء.</p>
        <div class="quote-box">«لَا يَمُوتُ مَنْ بَقِيَ أَثَرُهُ فِي الْقَلْبِ»</div>
        <p>ما إن نطق سمير بالسطر الأخير حتى تهادت أوراقٌ قديمة حول الساعة وبدت ملامح الطيف أكثر صفاءً وسكينة.</p>\`
      },
      {
        toc: "الفصل الرابع: سرّ الصمت القديم",
        tag: "الفصل الرابع",
        title: "سرّ الصمت القديم",
        body: \`<p>فجأةً انطفأت شعلة الفانوس وعمّ الظلام أرجاء الغرفة، بينما ارتفعت همساتٌ تحاول إقناع سمير بالرحيل وترك السر مدفوناً للأبد.</p>
        <p>تذكر سمير وعده، فأشعل عود ثقابٍ بيدٍ ثابتة وأعاد إشعال الفانوس، مؤكداً أن الحقيقة تستحق الشجاعة مهما طال ليلها.</p>
        <div class="quote-box">«الشجاعة ليست غياب الخوف، بل الاستمرار في البحث عن النور.»</div>
        <p>تلاشت الظلال الثقيلة أمام دفء الضوء، وعادت الرمال الزرقاء لتنساب بهدوءٍ يملأ المكان سكينةً عميقة، وابتسم الطيف للمرة الأولى.</p>\`
      },
      {
        toc: "الفصل الخامس: فجر الأونة (الخاتمة)",
        tag: "الفصل الخامس • الخاتمة",
        title: "فجر الأونة",
        body: \`<p>مع أول خيوط الفجر الذهبية، لم يعد القصر يبدو موحشاً؛ بل صار صرحاً يحفظ ذاكرة الزمن ويفتح أبوابه لمن يحترم التاريخ والحكايات.</p>
        <p>ودّع سمير حارس اللحظة، واعداً بأن يدوّن هذه القصة في كتابٍ يقرأه الناس بحبٍّ لا بخوف.</p>
        <div class="quote-box">«انْتَهَتِ الْحِكَايَة... وَبَقِيَ أَثَرُهَا»</div>
        <p>ومنذ ذلك الصباح، لم يعد أهل القرية يرتجفون عند ذكر «الأونة»، بل صاروا يرون في نسيم المساء تحيةً هادئة من زمنٍ جميل. <strong>تمّت بحمد الله.</strong></p>\`
      }
    ]
  },
  en: {
    bookTitle: "Al-Awna",
    season: "Interactive Novel • Complete Edition",
    coverEdition: "The Al-Awna Story",
    authorLabel: "Written by: RAYA",
    tagline: "The spirit of a lingering moment between past and present inside a forgotten desert mansion.",
    prev: "Previous Page",
    next: "Next Page",
    tocBtn: "☰ Contents",
    tocTitle: "Table of Contents",
    tocClose: "Close",
    pageLabel: "Page",
    coverName: "Cover",
    openCta: "Start Reading",
    pages: [
      { type: "cover", toc: "Cover: Al-Awna" },
      {
        toc: "Prologue: A Memory Before Arrival",
        tag: "Prologue",
        title: "A Memory Before Arrival",
        body: \`<p>Long before Samir reached the mansion, the story had begun centuries earlier—in a farewell where words were left unfinished and a memory lingered between walls swallowed by silence and sand.</p>
        <p>The mansion was more than an abandoned building, and “Al-Awna” was more than a name whispered by villagers. It was a secret waiting for someone patient enough to approach and brave enough to seek the truth.</p>
        <div class="quote-box">“Some stories do not end when their people depart; they wait for someone to give them a voice again.”</div>\`
      },
      {
        toc: "Chapter 1: The Mansion by the Sands",
        tag: "Chapter 1",
        title: "The Mansion by the Sands",
        body: \`<p>Beside an ancient oasis ringed by golden dunes stood a quiet stone mansion no villager dared approach after sunset. Locals whispered of its unseen dweller: <strong>“Al-Awna”</strong>—a spirit that did not frighten with roars, but stirred the heart with a stillness like paused time.</p>
        <div class="quote-box">"He who enters here shall find the secret."</div>
        <p>Samir, a researcher of lost manuscripts, arrived with a brass lantern and a worn journal. Pushing the heavy wooden door open, silver moonlight illuminated swirling dust motes in the cool desert air, while at the hall's end a pale blue light pulsed steadily.</p>\`
      },
      {
        toc: "Chapter 2: The Ghost of Al-Awna",
        tag: "Chapter 2",
        title: "The Ghost of Al-Awna",
        body: \`<p>At the turn of the stone stairs stood a translucent figure wrapped in a dark cloak. Its expression carried noble sorrow rather than malice, like a sentinel on an eternal watch.</p>
        <div class="quote-box">"Why have you awakened the silence of centuries?"</div>
        <p>Samir raised his lantern gently and answered: “I came not to disrupt your peace, but to understand the story locked within these stones.”</p>
        <p>The spirit explained that Al-Awna was bound to an unfinished farewell centuries ago, awaiting someone to uncover the letter in the Star Library and grant memory its rest.</p>\`
      },
      {
        toc: "Chapter 3: The Blue Hourglass",
        tag: "Chapter 3",
        title: "The Blue Hourglass",
        body: \`<p>The phantom guided Samir into a circular room painted with celestial constellations. At its center rested a glass hourglass filled with glowing blue sand flowing in rhythmic grace.</p>
        <p>Opening an ornate gold ledger, Samir discovered a letter speaking of an ancient pledge between the guardian and a traveler across the sands.</p>
        <div class="quote-box">"No one truly perishes who remains alive in the heart."</div>
        <p>As Samir voiced the final words, aged parchments stirred around the glass, and the guardian's countenance grew serene.</p>\`
      },
      {
        toc: "Chapter 4: Secret of Ancient Silence",
        tag: "Chapter 4",
        title: "Secret of Ancient Silence",
        body: \`<p>Suddenly the flame went out, plunging the hall into pitch darkness while shadowy whispers urged Samir to abandon the search and flee.</p>
        <p>Remembering his vow, Samir struck a match with unwavering hands and relit the lantern, knowing truth deserves courage in the deepest night.</p>
        <div class="quote-box">"Courage is not the lack of fear, but continuing forward toward the light."</div>
        <p>Shadows dissolved in the lantern's warmth, the luminous blue sand settled, and the guardian offered a gentle, grateful smile.</p>\`
      },
      {
        toc: "Chapter 5: Dawn of Al-Awna (Finale)",
        tag: "Chapter 5 • Finale",
        title: "Dawn of Al-Awna",
        body: \`<p>With the golden arrival of dawn, the stone mansion felt haunted no more; it stood as an enduring monument honoring memory and history.</p>
        <p>Samir bade farewell to the guardian of time, pledging to share this tale so that it might be remembered with wonder rather than dread.</p>
        <div class="quote-box">"The tale has ended... but its echo remains."</div>
        <p>From that day forward, the desert village looked toward the ancient mansion with warmth, feeling a peaceful greeting upon the evening wind. <strong>The End.</strong></p>\`
      }
    ]
  },
  hi: {
    bookTitle: "अल-अवना",
    season: "सजीव कथा • संपूर्ण संस्करण",
    coverEdition: "अल-अवना की कहानी",
    authorLabel: "लेखक: RAYA",
    tagline: "हवाओं और वक़्त से भूले हुए एक वीरान महल में माजी और हाल के बीच अटकी एक पल की रूह।",
    prev: "पिछला पन्ना",
    next: "अगला पन्ना",
    tocBtn: "☰ अध्याय सूची",
    tocTitle: "अध्याय सूची",
    tocClose: "बंद करें",
    pageLabel: "पन्ना",
    coverName: "कवर",
    openCta: "पढ़ना शुरू करें",
    pages: [
      { type: "cover", toc: "कवर पेज: अल-अवना" },
      {
        toc: "प्रस्तावना: आने से पहले की याद",
        tag: "प्रस्तावना",
        title: "आने से पहले की याद",
        body: \`<p>समीर के महल पहुँचने से सदियों पहले यह कहानी शुरू हो चुकी थी। एक अधूरी विदाई में शब्द रुक गए थे और उसकी याद रेत तथा खामोशी में डूबी दीवारों के बीच ठहर गई थी।</p>
        <p>यह महल केवल एक वीरान इमारत नहीं था और «अल-अवना» केवल गाँव वालों की फुसफुसाहट में लिया जाने वाला नाम नहीं था। यह एक ऐसा राज़ था जो किसी धैर्यवान और सच्चाई खोजने वाले इंसान की प्रतीक्षा कर रहा था।</p>
        <div class="quote-box">"कुछ कहानियाँ अपने लोगों के जाने से ख़त्म नहीं होतीं; वे किसी के फिर से आवाज़ देने का इंतज़ार करती हैं।"</div>\`
      },
      {
        toc: "अध्याय 1: रेत के किनारे बसा महल",
        tag: "अध्याय 1",
        title: "रेत के किनारे बसा महल",
        body: \`<p>सुनहरे टीलों से घिरी एक पुरानी नखलिस्तान के किनारे, पत्थरों का एक वीरान महल खड़ा था जहाँ सूरज ढलने के बाद कोई कदम नहीं रखता था। गाँव के लोग उसके साये को <strong>«अल-अवना»</strong> कहते थे—एक ऐसी रूह जो डराती नहीं, बल्कि दिल को उस खामोशी से भर देती है जैसे वक़्त ठहर गया हो।</p>
        <div class="quote-box">"जो यहाँ दाखिल होता है, वह राज़ पा लेता है।"</div>
        <p>समीर नाम का खोजी लालटेन और डायरी लेकर वहाँ पहुँचा। भारी दरवाज़ा खोलते ही चाँदनी ने धूल के ज़र्रों को चमका दिया, और गलियारे के अंत में एक नीली रोशनी धड़कने लगी।</p>\`
      },
      {
        toc: "अध्याय 2: अल-अवना का साया",
        tag: "अध्याय 2",
        title: "अल-अवना का साया",
        body: \`<p>सीढ़ियों के मोड़ पर एक पारदर्शी साया उभरा, जिसके चेहरे पर नेक उदासी और गरिमा थी।</p>
        <div class="quote-box">"तुमने सदियों की खामोशी को क्यों जगाया?"</div>
        <p>समीर ने लालटेन उठाई और कहा: "मैं तुम्हारी शांति छीनने नहीं, बल्कि इस महल की सच्ची दास्तान जानने आया हूँ।"</p>
        <p>साये ने बयाँ किया कि वह सदियों पुराने एक अधूरे अलविदा से बँधी रूह है, जो इस इंतज़ार में थी कि कोई सितारों के कुतुबख़ाने में छुपा पैग़ाम पढ़कर उसे शांति दे।</p>\`
      },
      {
        toc: "अध्याय 3: नीली रेत-घड़ी",
        tag: "अध्याय 3",
        title: "नीली रेत-घड़ी",
        body: \`<p>वह साया समीर को एक गोल कमरे में ले गया जिसके बीच में काँच की एक रेत-घड़ी थी जिसमें नीली रेत ऊपर-नीचे बह रही थी।</p>
        <p>समीर ने सुनहरी नक़्क़ाशी वाली किताब खोली जिसमें पुराने अहद का पैग़ाम लिखा था।</p>
        <div class="quote-box">"वह कभी नहीं मरता जिसका असर दिलों में ज़िंदा रहे।"</div>
        <p>जैसे ही समीर ने यह पढ़ा, कमरे में शांति छा गई और साये के चेहरे पर असीम सुकून दिखाई देने लगा।</p>\`
      },
      {
        toc: "अध्याय 4: प्राचीन खामोशी का राज़",
        tag: "अध्याय 4",
        title: "प्राचीन खामोशी का राज़",
        body: \`<p>अचानक लालटेन बुझ गई और चारों तरफ़ अंधेरा छा गया। फुसफुसाहटें समीर को वहाँ से भाग जाने के लिए डराने लगीं।</p>
        <p>लेकिन समीर ने दियासलाई जलाकर लालटेन दोबारा रोशन की, यह जानते हुए कि सच के लिए रात कितनी भी गहरी हो, हिम्मत ज़रूरी है।</p>
        <div class="quote-box">"हिम्मत डर का न होना नहीं, बल्कि रोशनी की तलाश जारी रखना है।"</div>
        <p>रोशनी के सामने साये बिखर गए और पहरेदार ने पहली बार एक हल्की-सी मुस्कान बिखेरी।</p>\`
      },
      {
        toc: "अध्याय 5: अल-अवना का सवेरा (समापन)",
        tag: "अध्याय 5 • समापन",
        title: "अल-अवना का सवेरा",
        body: \`<p>सुबह की सुनहरी किरणों के साथ महल अब वीरान नहीं लग रहा था; बल्कि वह इतिहास और कहानियों का एक मुक़द्दस ठिकाना बन चुका था।</p>
        <p>समीर ने उस साये से विदा ली और वादा किया कि वह इस कहानी को एक किताब में लिखेगा जिसे लोग ख़ौफ़ से नहीं बल्कि मुहब्बत से पढ़ेंगे।</p>
        <div class="quote-box">"कहानी ख़त्म हुई... मगर उसका असर हमेशा रहेगा।"</div>
        <p>उस दिन के बाद गाँव वाले शाम की हवा में एक गुज़रे ज़माने की शफ़क़त महसूस करने लगे। <strong>॥ समाप्त ॥</strong></p>\`
      }
    ]
  }
};

let currentLang = 'ar';
let currentPage = 0;

function renderBook() {
  const data = bookData[currentLang];
  const card = document.getElementById('book-card');
  const page = data.pages[currentPage];

  card.style.opacity = '0';

  setTimeout(() => {
    card.className = 'book-card' + (page.type === 'cover' ? ' is-cover' : '');

    if (page.type === 'cover') {
      card.innerHTML = \`
        <div class="cover-frame">
          <div class="cover-badge">\${data.season}</div>
          <div>
            <h1 class="cover-main-title">\${data.bookTitle}</h1>
            <div class="cover-sub-titles">\${data.coverEdition}</div>
            <p class="cover-tagline">\${data.tagline}</p>
            <button class="open-cta-btn" onclick="nextPage()">\${data.openCta}</button>
          </div>
          <div class="cover-author">\${data.authorLabel}</div>
        </div>
      \`;
    } else {
      card.innerHTML = \`
        <div>
          <div class="page-header">
            <span>\${data.bookTitle}</span>
            <span>\${page.tag}</span>
          </div>
          <h2 class="chapter-heading">\${page.title}</h2>
          <div class="page-body">\${page.body}</div>
        </div>
        <div class="page-footer">
          <span>RAYA</span>
          <span>\${data.pageLabel} \${currentPage} / \${data.pages.length - 1}</span>
        </div>
      \`;
    }

    document.querySelector('.brand-title').textContent = data.bookTitle;
    document.title = data.bookTitle;
    document.getElementById('prev-btn').textContent = data.prev;
    document.getElementById('next-btn').textContent = data.next;
    document.getElementById('btn-toc').textContent = data.tocBtn;
    document.getElementById('prev-btn').disabled = currentPage === 0;
    document.getElementById('next-btn').disabled = currentPage === data.pages.length - 1;
    document.getElementById('page-indicator').textContent =
      currentPage === 0 ? data.coverName : \`\${data.pageLabel} \${currentPage} / \${data.pages.length - 1}\`;

    card.style.opacity = '1';
    renderToc();
  }, 100);
}

function setLang(lang) {
  if (!bookData[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  ['ar', 'en', 'hi'].forEach(l => {
    const button = document.getElementById('btn-' + l);
    if (button) button.classList.toggle('active', l === lang);
  });
  renderBook();
}

function nextPage() {
  const max = bookData[currentLang].pages.length - 1;
  if (currentPage < max) {
    currentPage++;
    renderBook();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    renderBook();
  }
}

function goToPage(index) {
  currentPage = index;
  toggleToc();
  renderBook();
}

function renderToc() {
  const data = bookData[currentLang];
  document.getElementById('toc-title').textContent = data.tocTitle;
  document.getElementById('toc-close').textContent = data.tocClose;

  const list = document.getElementById('toc-list');
  list.innerHTML = '';
  data.pages.forEach((p, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.textContent = p.toc;
    btn.onclick = () => goToPage(idx);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function toggleToc() {
  document.getElementById('toc-overlay').classList.toggle('open');
}

renderBook();
</script>
</body>
</html>`
};

const FLAMES_BOOK_DATA = {"ar":{"bookTitle":"نارٌ خلف الظلال","season":"رواية تشويق • النسخة الأولى","coverEdition":"تشويق • حركة • غموض","authorLabel":"تأليف: RAYA","tagline":"ليلةٌ واحدة، ملفٌ قديم، وحسابٌ يعود لثلاث سنوات مضت... حيث يُخفي كل ظلٍّ سرًّا خطيرًا.","prev":"صفحة سابقة","next":"صفحة تالية","tocBtn":"☰ الفهرس","tocTitle":"فهرس الفصول","tocClose":"إغلاق","pageLabel":"صفحة","coverName":"الغلاف","openCta":"ابدأ القراءة","pages":[{"type":"cover","toc":"الغلاف: نارٌ خلف الظلال"},{"toc":"المقدمة: حسابٌ لم يُغلق","tag":"المقدمة","title":"حسابٌ لم يُغلق","body":"<p>قبل ثلاث سنوات، تركت خيانةٌ قديمة أثرًا لم تمحُه الأيام. ومنذ ذلك الحين، ظلّ كبير يراقب الخيوط المتناثرة بصمت، منتظرًا اللحظة التي تعود فيها الحقيقة إلى الضوء.</p><p>أما الملف الذي اختفى في تلك الليلة، فلم يكن مجرد أوراقٍ قديمة؛ بل مفتاحًا لأسماءٍ وأسرارٍ ظنّ أصحابها أنها دُفنت إلى الأبد.</p><div class=\"quote-box\">«بعض الحسابات لا ينهيها الزمن... بل يؤجل لحظة كشفها.»</div><p>والآن، عند الميناء القديم، بدأت ليلةٌ واحدة تجمع الماضي بالحاضر، وتضع كبير أمام سؤالٍ لم يستعد له: من الذي يحرّك الظلال فعلًا؟</p>"},{"toc":"الفصل الأول: صمت المستودع — الثانية فجرًا","tag":"الفصل الأول","title":"صمت المستودع — الثانية فجرًا","body":"<p>في تمام الساعة الثانية بعد منتصف الليل، خيّم الصمت على أزقّة المدينة، لكن داخل مستودعٍ مهجور عند الميناء القديم، كانت الأجواء مشحونة بالتوتر ورائحة البارود.</p><p>وقف كبير متواريًا خلف الجدار، وعيناه مثبّتتان على الرجل الواقف أمامه؛ الرجل الذي سلب منه كل شيء قبل ثلاث سنوات. لم يكن يحمل سلاحًا ضخمًا، بل ملامح هادئة وبريقًا باردًا في عينيه يسبق العاصفة.</p><div class=\"quote-box\">«هل ظننت أنني لن أعود؟»</div><p>قالها كبير بصوتٍ خافت، لكنه تردّد في أرجاء المستودع الصامت.</p>"},{"toc":"الفصل الثاني: ضربة في الظلام — الميناء القديم","tag":"الفصل الثاني","title":"ضربة في الظلام — الميناء القديم","body":"<p>ابتسم الرجل الواقف أمامه قائلًا: «لقد عدت بالفعل، لكن هذه المرة لم يعد لديك ما تخسره.»</p><p>«مخطئ،» تقدّم كبير خطوة إلى الأمام. «لأنه لم يعد لديّ ما أخسره، فلا يوجد ما يوقفني أيضًا.»</p><p>فجأة انطفأت أضواء المستودع، ولم يبقَ سوى خيوطٍ رفيعة من الضوء الأزرق والأبيض تتسلّل من الخارج. في اللحظة التالية بدأ الهجوم الأول؛ سريعًا، دقيقًا، وبلا أي إنذار.</p><p>تقدّمت الظلال واحدًا تلو الآخر، لكن كل حركة من كبير كانت محسوبة بدقة، ووراء كل ضربة سنواتٌ من الانتظار.</p>"},{"toc":"الفصل الثالث: الملف السري — نهاية المواجهة","tag":"الفصل الثالث","title":"الملف السري — نهاية المواجهة","body":"<p>وحين سقط آخر مهاجم أرضًا، عاد الهدوء إلى المكان. التقط كبير الملف الموضوع على الطاولة الذي بُنيت من أجله اللعبة بأكملها.</p><p>ألقى نظرةً على الملف، ثم استدار واختفى في الممر المظلم؛ لأن هذه لم تكن سوى البداية، والحساب الحقيقي لم يبدأ بعد.</p><p>فور خروجه من المستودع، أخفى كبير الملف داخل معطفه واتّجه بخطواتٍ سريعة نحو الزقاق القديم حيث كانت درّاجته النارية متوقفة.</p>"},{"toc":"الفصل الرابع: رسالة مجهولة — الزقاق الضيق","tag":"الفصل الرابع","title":"رسالة مجهولة — الزقاق الضيق","body":"<p>لكن ما إن شغّل الدرّاجة حتى أضاءت شاشة هاتفه برسالة من رقمٍ مجهول:</p><div class=\"quote-box\">«الملف أصبح بحوزتك، لكن الاسم الذي جئت لتصفّي حسابك معه قد غادر هذه المدينة منذ زمن. اللعبة الحقيقية تبدأ الآن.»</div><p>اشتدّت قبضة كبير على مقود الدرّاجة. حدّق في الرسالة، ثم قلّب صفحات الملف حتى وصل إلى الصفحة الأخيرة. هناك كان مكتوبًا اسمٌ وعنوانٌ؛ اسمٌ يرتجف لسماعه أعتى المجرمين في المدينة.</p>"},{"toc":"الفصل الخامس: مطاردة ليلية — أزقّة المدينة","tag":"الفصل الخامس","title":"مطاردة ليلية — أزقّة المدينة","body":"<p>فجأة أعمت أضواءٌ أمامية ساطعة الزقاق من الخلف؛ كانت سيارة دفعٍ رباعي سوداء تندفع نحوه مباشرة. لم يُضيّع كبير ثانيةً واحدة؛ انعطف بدرّاجته واندفع بسرعة الريح بين الأزقّة الضيقة.</p><p>كانت السيارة المطارِدة تحاول صدمه باستمرار، لكن كبير كان يقطع كل منعطفٍ وكأنه يعرف كل حجرٍ في هذه المدينة.</p><p>عند منعطفٍ حاد، ضغط المكابح وأمال درّاجته ليمرّ بمحاذاة السيارة ويهشّم زجاجها بضربةٍ قوية.</p>"},{"toc":"الفصل السادس: صوتٌ في الظلام — الطريق السريع","tag":"الفصل السادس • نهاية الفصل","title":"صوتٌ في الظلام — الطريق السريع","body":"<p>ترنّحت السيارة لكنها لم تتوقف. في تلك اللحظة دوّى في سماعة أذنه صوتٌ بارد ومألوف:</p><div class=\"quote-box\">«يبدو أنك تفضّل اللعب بمفردك الليلة يا كبير.»</div><p>تجمّد كبير دهشةً: «أنت... كيف وصلت إلى هنا؟»</p><p>«لا تسأل أين أنا،» جاءه الصوت من الطرف الآخر. «بل تذكّر فقط: الملف الذي تظنّه انتصارك يحمل في طيّاته سرّ أكبر نقطة ضعف لديك.»</p><p>زاد كبير من سرعة درّاجته. كان الطريق السريع ينفتح أمامه، وفي ظلام الليل لم يبقَ سوى سؤالٍ واحد: هل سيستطيع كسر هذا الفخ، أم أن اللعبة بأكملها قد حيكت ضده منذ البداية؟</p>"}]},"en":{"bookTitle":"Fire Behind the Shadows","season":"Thriller Novel • First Edition","coverEdition":"Thriller • Action • Mystery","authorLabel":"Written by: RAYA","tagline":"One night, an old file, and a debt from three years ago... where every shadow hides a dangerous secret.","prev":"Previous Page","next":"Next Page","tocBtn":"☰ Contents","tocTitle":"Table of Contents","tocClose":"Close","pageLabel":"Page","coverName":"Cover","openCta":"Start Reading","pages":[{"type":"cover","toc":"Cover: Fire Behind the Shadows"},{"toc":"Prologue: An Unsettled Debt","tag":"Prologue","title":"An Unsettled Debt","body":"<p>Three years ago, an old betrayal left a mark that time could not erase. Ever since, Kabeer had watched the scattered threads in silence, waiting for the moment when the truth would return to the light.</p><p>The file that vanished that night was no ordinary stack of papers. It held the key to names and secrets its owners believed had been buried forever.</p><div class=\"quote-box\">“Some debts are not settled by time... it only delays the moment they are revealed.”</div><p>Now, at the old harbor, one night would bring the past face to face with the present—and leave Kabeer with a question he was not ready to answer: who was truly moving the shadows?</p>"},{"toc":"Chapter 1: Warehouse Silence — Two in the Morning","tag":"Chapter 1","title":"Warehouse Silence — Two in the Morning","body":"<p>At two in the morning, silence settled over the city’s alleys. Yet inside an abandoned warehouse by the old harbor, tension hung in the air alongside the sharp scent of gunpowder.</p><p>Kabeer stood behind a wall, his eyes fixed on the man before him—the man who had taken everything from him three years earlier. He carried no imposing weapon; only a calm expression and a cold glint in his eyes that came before the storm.</p><div class=\"quote-box\">“Did you think I would never return?”</div><p>Kabeer spoke softly, but his words echoed through the silent warehouse.</p>"},{"toc":"Chapter 2: A Strike in the Dark — Old Harbor","tag":"Chapter 2","title":"A Strike in the Dark — Old Harbor","body":"<p>The man before him smiled. “You have returned, indeed, but this time you have nothing left to lose.”</p><p>“You’re wrong,” Kabeer said, stepping forward. “Because I have nothing left to lose, there is nothing left to stop me either.”</p><p>Suddenly, the warehouse lights went out. Only thin strands of blue and white light slipped in from outside. Then the first clash began—swift, precise, and without warning.</p><p>Shadows advanced one after another, but every move Kabeer made was measured. Behind each strike lay years of waiting.</p>"},{"toc":"Chapter 3: The Secret File — The End of the Confrontation","tag":"Chapter 3","title":"The Secret File — The End of the Confrontation","body":"<p>When the last attacker fell, quiet returned to the warehouse. Kabeer picked up the file on the table—the very reason the entire game had been set in motion.</p><p>He glanced through it, then turned and disappeared into the dark corridor. This was only the beginning; the real reckoning had yet to start.</p><p>As soon as he left the warehouse, Kabeer tucked the file inside his coat and hurried toward the old alley where his motorcycle was parked.</p>"},{"toc":"Chapter 4: An Unknown Message — Narrow Alley","tag":"Chapter 4","title":"An Unknown Message — Narrow Alley","body":"<p>But as soon as he started the motorcycle, a message from an unknown number lit up his phone:</p><div class=\"quote-box\">“You have the file now, but the person whose debt you came to settle left this city long ago. The real game begins now.”</div><p>Kabeer tightened his grip on the handlebar. He stared at the message, then turned the pages until he reached the final one. There he found a name and an address—a name feared by even the most ruthless criminals in the city.</p>"},{"toc":"Chapter 5: Night Pursuit — City Alleys","tag":"Chapter 5","title":"Night Pursuit — City Alleys","body":"<p>Suddenly, dazzling headlights flooded the alley from behind. A black SUV was speeding straight toward him. Kabeer lost no time; he turned his motorcycle and sped through the narrow alleys.</p><p>The pursuing vehicle kept trying to ram him, but Kabeer took every turn as though he knew every stone in the city.</p><p>At a sharp bend, he braked and leaned his motorcycle, passing alongside the car and striking its window hard enough to shatter it.</p>"},{"toc":"Chapter 6: A Voice in the Dark — Highway","tag":"Chapter 6 • Cliffhanger","title":"A Voice in the Dark — Highway","body":"<p>The car swerved, but it did not stop. At that moment, a cold and familiar voice sounded in his earpiece:</p><div class=\"quote-box\">“Looks like you prefer playing alone tonight, Kabeer.”</div><p>Kabeer froze in surprise. “You... how did you get here?”</p><p>“Don’t ask where I am,” the voice replied. “Just remember this: the file you think is your victory holds the secret to your greatest weakness.”</p><p>Kabeer accelerated. The highway opened before him, and in the darkness only one question remained: could he break this trap, or had the whole game been woven against him from the very beginning?</p>"}]},"hi":{"bookTitle":"परछाइयों के पीछे आग","season":"रहस्यकथा • पहला संस्करण","coverEdition":"रोमांच • एक्शन • रहस्य","authorLabel":"लेखक: RAYA","tagline":"एक रात, एक पुरानी फ़ाइल और तीन साल पुराना हिसाब... जहाँ हर साया एक ख़तरनाक राज़ छुपाए है।","prev":"पिछला पन्ना","next":"अगला पन्ना","tocBtn":"☰ अध्याय सूची","tocTitle":"अध्याय सूची","tocClose":"बंद करें","pageLabel":"पन्ना","coverName":"कवर","openCta":"पढ़ना शुरू करें","pages":[{"type":"cover","toc":"कवर: परछाइयों के पीछे आग"},{"toc":"प्रस्तावना: अधूरा हिसाब","tag":"प्रस्तावना","title":"अधूरा हिसाब","body":"<p>तीन साल पहले हुए एक पुराने धोखे ने ऐसा निशान छोड़ा था जिसे वक़्त भी मिटा नहीं सका। तब से कबीयर बिखरे हुए सुराग़ों पर ख़ामोशी से नज़र रखे हुए था और उस पल का इंतज़ार कर रहा था जब सच फिर रोशनी में आएगा।</p><p>उस रात ग़ायब हुई फ़ाइल काग़ज़ों का ढेर नहीं थी; उसमें उन नामों और राज़ों की चाबी थी जिन्हें उनके मालिक हमेशा के लिए दफ़न समझ बैठे थे।</p><div class=\"quote-box\">“कुछ हिसाब वक़्त से ख़त्म नहीं होते... वक़्त बस उनके खुलने की घड़ी टाल देता है।”</div><p>अब पुराने बंदरगाह पर एक रात अतीत को वर्तमान के सामने लाने वाली थी। कबीयर के सामने एक सवाल था: असल में परछाइयों को चला कौन रहा था?</p>"},{"toc":"अध्याय 1: गोदाम की ख़ामोशी — रात के दो बजे","tag":"अध्याय 1","title":"गोदाम की ख़ामोशी — रात के दो बजे","body":"<p>रात के दो बजे शहर की गलियों पर ख़ामोशी छाई हुई थी। मगर पुराने बंदरगाह के पास एक वीरान गोदाम में तनाव और बारूद की तीखी गंध फैली हुई थी।</p><p>कबीयर दीवार के पीछे खड़ा था और उसकी नज़र सामने मौजूद उस आदमी पर टिकी थी जिसने तीन साल पहले उससे सब कुछ छीन लिया था। उसके चेहरे पर सुकून और आँखों में तूफ़ान से पहले जैसी ठंडी चमक थी।</p><div class=\"quote-box\">“क्या तुम्हें लगा था कि मैं कभी वापस नहीं आऊँगा?”</div><p>कबीयर की धीमी आवाज़ वीरान गोदाम में गूँज उठी।</p>"},{"toc":"अध्याय 2: अँधेरे में वार — पुराना बंदरगाह","tag":"अध्याय 2","title":"अँधेरे में वार — पुराना बंदरगाह","body":"<p>सामने खड़े आदमी ने मुस्कराकर कहा, “तुम लौट तो आए हो, मगर इस बार तुम्हारे पास खोने को कुछ नहीं बचा।”</p><p>“तुम ग़लत हो,” कबीयर एक कदम आगे बढ़ा। “जब खोने को कुछ नहीं बचता, तो रोकने के लिए भी कुछ नहीं रहता।”</p><p>अचानक गोदाम की बत्तियाँ बुझ गईं। बाहर से आती नीली और सफ़ेद रोशनी की पतली लकीरें ही बचीं। अगले ही पल पहला टकराव शुरू हुआ—तेज़, सटीक और बिना किसी चेतावनी के।</p><p>एक के बाद एक साये आगे बढ़े, मगर कबीयर की हर चाल सोच-समझकर थी। हर वार के पीछे इंतज़ार के कई साल छिपे थे।</p>"},{"toc":"अध्याय 3: गुप्त फ़ाइल — मुठभेड़ का अंत","tag":"अध्याय 3","title":"गुप्त फ़ाइल — मुठभेड़ का अंत","body":"<p>आख़िरी हमलावर के गिरते ही वहाँ फिर ख़ामोशी लौट आई। कबीयर ने मेज़ पर रखी फ़ाइल उठा ली—वही फ़ाइल जिसके लिए यह पूरा खेल रचा गया था।</p><p>उसने फ़ाइल पर नज़र डाली और अँधेरे गलियारे में ग़ायब हो गया। यह तो बस शुरुआत थी; असली हिसाब अभी बाक़ी था।</p><p>गोदाम से निकलते ही उसने फ़ाइल अपने कोट में रखी और उस पुराने तंग रास्ते की ओर बढ़ा जहाँ उसकी मोटरसाइकिल खड़ी थी।</p>"},{"toc":"अध्याय 4: अनजान संदेश — सँकरी गली","tag":"अध्याय 4","title":"अनजान संदेश — सँकरी गली","body":"<p>मोटरसाइकिल चालू करते ही उसके फ़ोन पर एक अनजान नंबर से संदेश चमका:</p><div class=\"quote-box\">“फ़ाइल अब तुम्हारे पास है, मगर जिसके साथ हिसाब चुकाने आए थे वह बहुत पहले इस शहर को छोड़ चुका है। असली खेल अब शुरू होता है।”</div><p>कबीयर की पकड़ हैंडल पर मज़बूत हो गई। उसने संदेश को देखा और फ़ाइल के आख़िरी पन्ने तक पहुँचा। वहाँ एक नाम और पता लिखा था—ऐसा नाम जिससे शहर के सबसे ख़ूँख़ार अपराधी भी काँपते थे।</p>"},{"toc":"अध्याय 5: रात का पीछा — शहर की गलियाँ","tag":"अध्याय 5","title":"रात का पीछा — शहर की गलियाँ","body":"<p>अचानक पीछे से आती तेज़ हेडलाइट्स ने गली को रोशन कर दिया। एक काली एसयूवी सीधे उसकी ओर बढ़ रही थी। कबीयर ने देर नहीं की; उसने मोटरसाइकिल मोड़ी और सँकरी गलियों से तेज़ी से निकल पड़ा।</p><p>पीछा करती गाड़ी बार-बार उसे टक्कर मारने की कोशिश कर रही थी, मगर कबीयर हर मोड़ ऐसे पार कर रहा था जैसे शहर का हर पत्थर उसे याद हो।</p><p>एक तीखे मोड़ पर उसने ब्रेक लगाया और मोटरसाइकिल को झुकाते हुए गाड़ी के पास से गुज़रा; एक ज़ोरदार चोट से उसकी खिड़की टूट गई।</p>"},{"toc":"अध्याय 6: अँधेरे में आवाज़ — हाईवे","tag":"अध्याय 6 • रोमांचक अंत","title":"अँधेरे में आवाज़ — हाईवे","body":"<p>गाड़ी लड़खड़ाई, मगर रुकी नहीं। तभी उसके कान में एक ठंडी और जानी-पहचानी आवाज़ गूँजी:</p><div class=\"quote-box\">“लगता है आज रात तुम अकेले खेलना पसंद कर रहे हो, कबीयर।”</div><p>कबीयर हैरान रह गया। “तुम... यहाँ कैसे पहुँचे?”</p><p>“यह मत पूछो कि मैं कहाँ हूँ,” दूसरी ओर से आवाज़ आई। “बस याद रखो: जिस फ़ाइल को तुम अपनी जीत समझ रहे हो, उसमें तुम्हारी सबसे बड़ी कमज़ोरी का राज़ छिपा है।”</p><p>कबीयर ने रफ़्तार बढ़ाई। हाईवे उसके सामने खुल रहा था और रात के अँधेरे में एक ही सवाल बचा था: क्या वह इस जाल को तोड़ पाएगा, या पूरा खेल शुरुआत से ही उसके ख़िलाफ़ रचा गया था?</p>"}]}};
BOOK_SOURCES.flames = BOOK_SOURCES.awna
  .replace('<title>الأونة — Al-Awna | كتاب تفاعلي</title>', '<title>نارٌ خلف الظلال — Fire Behind the Shadows</title>')
  .replace('<div class="brand-title">الأونة • Al-Awna</div>', '<div class="brand-title">نارٌ خلف الظلال • Fire Behind the Shadows</div>')
  .replace('--accent: #1c5b4e;', '--accent: #87282e;')
  .replace(/const bookData = \{[\s\S]*?\n\};\n\nlet currentLang = 'ar';/, 'const bookData = ' + JSON.stringify(FLAMES_BOOK_DATA) + ";\n\nlet currentLang = 'ar';");

const BOOKS = {
  king: {
    id: "king",
    title: "ملك الظلال",
    latin: "KING OF SHADOWS",
    author: "RAYA",
    tag: "TRILOGY · 3 LANGUAGES",
    summary: "ملحمة درامية غامضة تسبر أغوار القوة والظلال في عوالم الصراع والولاء، للكاتب RAYA.",
    features: ["العربية · English · हिन्दी", "فهرس الفصول", "تنقل فوري نظيف"],
    coverClass: "cover-shadows",
    coverTitle: "ملك<br>الظلال",
    testId: "king-of-shadows"
  },
  awna: {
    id: "awna",
    title: "الأونة",
    latin: "AL-AWNA",
    author: "RAYA",
    tag: "INTERACTIVE NOVEL",
    summary: "قصة عربية تفاعلية مشوّقة تأخذك في رحلة أدبية إنسانية مؤثرة عبر أسرار قصر الرمال القديم.",
    features: ["العربية · English · हिन्दी", "مقدمة وفهرس الفصول", "قراءة هادئة بدون صوت"],
    coverClass: "cover-awna",
    coverTitle: "الأونة",
    testId: "al-awna"
  },
  flames: {
    id: "flames",
    title: "نارٌ خلف الظلال",
    latin: "FIRE BEHIND THE SHADOWS",
    author: "RAYA",
    tag: "INTERACTIVE NOVEL",
    summary: "ليلة واحدة تعيد فتح حسابٍ قديم؛ ملفٌ سري ورسالة مجهولة ومطاردة تكشف أن الحقيقة أخطر مما تبدو.",
    features: ["العربية · English · हिन्दी", "مقدمة وستة فصول", "فهرس وتنقل تفاعلي"],
    coverClass: "cover-fire",
    coverTitle: "نارٌ خلف<br>الظلال",
    testId: "fire-behind-shadows"
  }
};


const SITE_COPY = {
  ar: {
    pageTitle: "بيت الكتاب | مكتبة رقمية",
    metaDescription: "بيت الكتاب — مكتبة عربية تفاعلية للقراءة الهادئة.",
    brandMark: "📖", brandName: "بيت الكتاب", brandAria: "بيت الكتاب — الصفحة الرئيسية",
    navLabel: "التنقل الرئيسي", navLibrary: "المكتبة",
    heroEyebrow: "مكتبة تفاعلية · قراءة بهدوء",
    heroTitle: "حكايات تفتح<br>على مهل<span>مكتبة بيت الكتاب الرقمية</span>",
    heroDescription: "أهلاً بك في بيت الكتاب؛ مساحة فاخرة للقراءة، حيث تعيش الحكايات بين يديك وتبقى كل صفحة قريبة منك.",
    heroLibrary: "اكتشف الكتب", heroContact: "تواصل معنا",
    libraryKicker: "المجموعة", libraryTitle: "رف الحكايات",
    libraryDescription: "ثلاثة كتب، ثلاثة عوالم، وتجربة قراءة واحدة مصممة لتبقى في الذاكرة.",
    contactTitle: "هل لديك حكاية أخرى؟",
    contactDescription: "نحن نحب أن نسمع منك؛ سواء واجهت مشكلة أو ترغب في بناء مساحة رقمية تشبهك.",
    reportIssue: "الإبلاغ عن مشكلة", reportSub: "WhatsApp · نساعدك بسرور",
    orderDesign: "طلب تصميم موقع", orderSub: "WhatsApp · لنصنعه معاً",
    copyright: "© بيت الكتاب – جميع الحقوق محفوظة.",
    openBook: "فتح الكتاب", reload: "إعادة تحميل", closeReader: "إغلاق المكتبة ✕",
    loading: "نجهّز صفحاتك…", loadError: "تعذّر تحميل الكتاب. جرّب إعادة التحميل.",
    welcomeBack: "أهلاً بعودتك إلى بيت الكتاب.", arrow: "←", languageLabel: "لغة الموقع", readerRoom: "قاعة القراءة", emblemText: "اقرأ", emblemTagline: "مكتبة بيت الكتاب الرقمية"
  },
  en: {
    pageTitle: "Beit Al-Kitab | Digital Library",
    metaDescription: "Beit Al-Kitab — an interactive digital library for calm reading.",
    brandMark: "📖", brandName: "Book House", brandAria: "Book House — Home",
    navLabel: "Main navigation", navLibrary: "Library",
    heroEyebrow: "INTERACTIVE LIBRARY · READ AT YOUR PACE",
    heroTitle: "Stories unfold<br>at your pace<span>BEIT AL-KITAB · DIGITAL LIBRARY</span>",
    heroDescription: "Welcome to Beit Al-Kitab, a refined reading space where stories come alive in your hands and every page feels close.",
    heroLibrary: "Explore books", heroContact: "Contact us",
    libraryKicker: "THE COLLECTION", libraryTitle: "The Story Shelf",
    libraryDescription: "Three books, three worlds, and one reading experience designed to stay with you.",
    contactTitle: "Have another story?",
    contactDescription: "We would love to hear from you, whether you have found an issue or would like to create a digital space of your own.",
    reportIssue: "Report an issue", reportSub: "WhatsApp · We are here to help",
    orderDesign: "Request a website design", orderSub: "WhatsApp · Let’s build it together",
    copyright: "© Beit Al-Kitab — All rights reserved.",
    openBook: "Open book", reload: "Reload", closeReader: "Close library ✕",
    loading: "Preparing your pages…", loadError: "We couldn’t load this book. Please try again.",
    welcomeBack: "Welcome back to Beit Al-Kitab.", arrow: "→", languageLabel: "Site language", readerRoom: "READING ROOM", emblemText: "READ", emblemTagline: "DIGITAL LIBRARY"
  },
  hi: {
    pageTitle: "किताब घर | डिजिटल पुस्तकालय",
    metaDescription: "किताब घर — शांत और सुकूनभरी पढ़ाई के लिए एक इंटरैक्टिव डिजिटल पुस्तकालय।",
    brandMark: "📖", brandName: "किताब घर", brandAria: "किताब घर — मुख्य पृष्ठ",
    navLabel: "मुख्य नेविगेशन", navLibrary: "पुस्तकालय",
    heroEyebrow: "इंटरैक्टिव पुस्तकालय · अपनी गति से पढ़ें",
    heroTitle: "कहानियाँ खुलें<br>आपकी अपनी गति से<span>डिजिटल पुस्तकालय</span>",
    heroDescription: "किताब घर में आपका स्वागत है — पढ़ने की एक खूबसूरत जगह, जहाँ कहानियाँ आपके करीब आती हैं और हर पन्ना यादगार बनता है।",
    heroLibrary: "किताबें देखें", heroContact: "संपर्क करें",
    libraryKicker: "संग्रह", libraryTitle: "कहानियों की शेल्फ़",
    libraryDescription: "तीन किताबें, तीन दुनिया और पढ़ने का एक ऐसा अनुभव जो यादों में बना रहे।",
    contactTitle: "क्या आपके पास कोई और कहानी है?",
    contactDescription: "हमें आपसे सुनकर खुशी होगी — चाहे कोई समस्या हो या आप अपनी पसंद की डिजिटल जगह बनवाना चाहते हों।",
    reportIssue: "समस्या की सूचना दें", reportSub: "WhatsApp · हम मदद के लिए हैं",
    orderDesign: "वेबसाइट डिज़ाइन का अनुरोध", orderSub: "WhatsApp · आइए साथ बनाते हैं",
    copyright: "© किताब घर — सर्वाधिकार सुरक्षित।",
    openBook: "किताब खोलें", reload: "फिर से लोड करें", closeReader: "पुस्तकालय बंद करें ✕",
    loading: "आपके पन्ने तैयार हो रहे हैं…", loadError: "किताब लोड नहीं हो सकी। कृपया फिर से कोशिश करें।",
    welcomeBack: "किताब घर में आपका फिर से स्वागत है।", arrow: "←", languageLabel: "वेबसाइट की भाषा", readerRoom: "पठन कक्ष", emblemText: "पढ़ें", emblemTagline: "डिजिटल पुस्तकालय"
  }
};

const BOOK_COPY = {
  ar: {
    king: { title: "ملك الظلال", latin: "KING OF SHADOWS", tag: "رواية تفاعلية", summary: "ملحمة درامية غامضة تسبر أغوار القوة والظلال في عوالم الصراع والولاء، للكاتب RAYA.", features: ["العربية · English · हिन्दी", "فهرس الفصول", "تنقل فوري واضح"], coverTitle: "ملك<br>الظلال" },
    awna: { title: "الأونة", latin: "AL-AWNA", tag: "رواية تفاعلية", summary: "قصة عربية تفاعلية مشوّقة تأخذك في رحلة أدبية إنسانية مؤثرة عبر أسرار قصر الرمال القديم.", features: ["العربية · English · हिन्दी", "مقدمة وفهرس الفصول", "قراءة هادئة بدون صوت"], coverTitle: "الأونة" },
    flames: { title: "نارٌ خلف الظلال", latin: "FIRE BEHIND THE SHADOWS", tag: "رواية تفاعلية", summary: "ليلة واحدة تعيد فتح حسابٍ قديم؛ ملفٌ سري ورسالة مجهولة ومطاردة تكشف أن الحقيقة أخطر مما تبدو.", features: ["العربية · English · हिन्दी", "مقدمة وستة فصول", "فهرس وتنقل تفاعلي"], coverTitle: "نارٌ خلف<br>الظلال" }
  },
  en: {
    king: { title: "King of Shadows", latin: "A RAYA NOVEL", tag: "INTERACTIVE NOVEL", summary: "A mysterious dramatic saga exploring power, loyalty, and the shadows behind conflict, written by RAYA.", features: ["Arabic · English · Hindi", "Chapter index", "Smooth page navigation"], coverTitle: "King of<br>Shadows" },
    awna: { title: "Al-Awna", latin: "A RAYA NOVEL", tag: "INTERACTIVE NOVEL", summary: "An engaging Arabic story that takes you on a moving literary journey through the secrets of the ancient Sand Palace.", features: ["Arabic · English · Hindi", "Prologue and chapter index", "Quiet reading experience"], coverTitle: "Al-Awna" },
    flames: { title: "Fire Behind the Shadows", latin: "A RAYA NOVEL", tag: "INTERACTIVE NOVEL", summary: "One night reopens an old debt: a secret file, an unknown message, and a chase reveal a truth more dangerous than it seems.", features: ["Arabic · English · Hindi", "Prologue and six chapters", "Interactive chapter index"], coverTitle: "Fire Behind<br>the Shadows" }
  },
  hi: {
    king: { title: "सायों का बादशाह", latin: "RAYA की कहानी", tag: "इंटरैक्टिव उपन्यास", summary: "शक्ति, वफ़ादारी और संघर्ष की परछाइयों को खोजती एक रहस्यमयी गाथा, लेखक RAYA की ओर से।", features: ["अरबी · अंग्रेज़ी · हिंदी", "अध्याय सूची", "आसान पन्ना नेविगेशन"], coverTitle: "सायों का<br>बादशाह" },
    awna: { title: "अल-अवना", latin: "RAYA की कहानी", tag: "इंटरैक्टिव उपन्यास", summary: "एक दिलचस्प अरबी कहानी, जो आपको प्राचीन रेत महल के रहस्यों से भरी भावनात्मक साहित्यिक यात्रा पर ले जाती है।", features: ["अरबी · अंग्रेज़ी · हिंदी", "आरामदायक पठन पृष्ठ", "शांत पठन अनुभव"], coverTitle: "अल-अवना" },
    flames: { title: "परछाइयों के पीछे आग", latin: "RAYA की कहानी", tag: "इंटरैक्टिव उपन्यास", summary: "एक रात पुराना हिसाब फिर खोल देती है; एक गुप्त फ़ाइल, अनजान संदेश और पीछा एक ख़तरनाक सच सामने लाते हैं।", features: ["अरबी · अंग्रेज़ी · हिंदी", "प्रस्तावना और छह अध्याय", "इंटरैक्टिव अध्याय सूची"], coverTitle: "परछाइयों के<br>पीछे आग" }
  }
};

const root = document.getElementById("app");
const frameCache = new Map();
let activeBookId = null;
let toastTimer = null;
let siteLang = "ar";
try {
  const savedLanguage = localStorage.getItem("beit-language");
  if (savedLanguage && SITE_COPY[savedLanguage]) siteLang = savedLanguage;
} catch (_) {
  // Storage may be unavailable in private browsing; Arabic remains the safe default.
}

function icon(symbol, label) {
  return `<span class="tool-icon" aria-hidden="true">${symbol}</span><span>${label}</span>`;
}

function renderBookCard(book) {
  const copy = BOOK_COPY[siteLang][book.id] || book;
  const openLabel = SITE_COPY[siteLang].openBook;
  const arrow = SITE_COPY[siteLang].arrow;
  return `
    <article class="book-card" data-testid="book-card-${book.testId}">
      <div class="book-cover ${book.coverClass}" data-testid="book-cover-${book.testId}">
        <div class="cover-art">
          <div class="cover-title" data-testid="book-cover-title-${book.testId}">${copy.coverTitle}<small>${book.author}</small></div>
        </div>
      </div>
      <div class="book-content">
        <div>
          <div class="book-tag" data-testid="book-tag-${book.testId}">${copy.tag}</div>
          <h3 data-testid="book-title-${book.testId}">${copy.title}<span>${copy.latin}</span></h3>
          <p class="book-description" data-testid="book-description-${book.testId}">${copy.summary}</p>
          <ul class="feature-list" data-testid="book-features-${book.testId}">${copy.features.map((item, index) => `<li data-testid="book-feature-${book.testId}-${index}">${item}</li>`).join("")}</ul>
        </div>
        <button class="button small book-open" type="button" data-open-book="${book.id}" data-testid="btn-open-${book.testId}">${openLabel} <span class="arrow" aria-hidden="true">${arrow}</span></button>
      </div>
    </article>`;
}

function renderShell() {
  root.innerHTML = `
    <div class="site-shell" data-testid="site-shell">
      <div class="ambient-glow-layer" aria-hidden="true">
        <div class="ambient-orb ambient-orb-1"></div>
        <div class="ambient-orb ambient-orb-2"></div>
        <div class="ambient-orb ambient-orb-3"></div>
      </div>
      <header class="site-header container" data-testid="site-header">
        <nav class="nav-bar" aria-label="التنقل الرئيسي" data-testid="site-navigation">
          <a class="brand" href="#top" data-testid="site-logo" aria-label="بيت الكتاب — الصفحة الرئيسية">
            <span class="brand-mark" data-testid="brand-mark" aria-hidden="true">الكتاب</span>
            <span class="brand-copy"><span class="brand-name" data-testid="brand-name">بيت الكتاب</span><span class="brand-sub">BEIT AL-KITAB</span></span>
          </a>
          <div class="nav-actions">
            <div class="language-switcher" role="group" aria-label="لغة الموقع">
              <button class="language-option is-active" type="button" data-site-lang="ar" aria-pressed="true">العربية</button>
              <button class="language-option" type="button" data-site-lang="en" aria-pressed="false">English</button>
              <button class="language-option" type="button" data-site-lang="hi" aria-pressed="false">हिन्दी</button>
            </div>
            <a class="nav-link" href="#library" data-testid="library-nav-link">المكتبة</a>
          </div>
        </nav>
      </header>
      <main id="top">
        <section class="hero container" data-testid="hero-section">
          <div class="hero-copy-block">
            <p class="eyebrow" data-testid="hero-eyebrow">مكتبة تفاعلية · قراءة بهدوء</p>
            <h1 data-testid="hero-title">حكايات تفتح<br>على مهل<span>BEIT AL-KITAB · DIGITAL LIBRARY</span></h1>
            <p class="hero-copy" data-testid="hero-description">أهلاً بك في بيت الكتاب؛ مساحة فاخرة للقراءة، حيث تعيش الحكايات بين يديك وتبقى كل صفحة قريبة منك.</p>
            <div class="hero-actions" data-testid="hero-actions">
              <a class="button" href="#library" data-testid="hero-library-button">اكتشف الكتب <span class="arrow" aria-hidden="true">←</span></a>
              <a class="button secondary" href="#contact" data-testid="hero-contact-button">تواصل معنا</a>
            </div>
          </div>
          <div class="hero-emblem" aria-hidden="true" data-testid="hero-emblem"><div class="emblem-orbit"></div><div class="emblem-core"><div class="emblem-text">اقرأ<small>RAYA · 2024</small></div></div></div>
        </section>
        <section class="library container" id="library" data-testid="library-section">
          <div class="section-heading"><div><p class="section-kicker" data-testid="library-kicker">THE COLLECTION</p><h2 data-testid="library-title">رف الحكايات</h2></div><p data-testid="library-description">ثلاثة كتب، ثلاثة عوالم، وتجربة قراءة واحدة مصممة لتبقى في الذاكرة.</p></div>
          <div class="section-rule" aria-hidden="true"><span>✦</span></div>
          <div class="books-grid" data-testid="books-grid">${renderBookCard(BOOKS.king)}${renderBookCard(BOOKS.awna)}${renderBookCard(BOOKS.flames)}</div>
        </section>
        <section class="contact-section container" id="contact" data-testid="contact-section">
          <div class="contact-box"><div><h2 data-testid="contact-title">هل لديك حكاية أخرى؟</h2><p data-testid="contact-description">نحن نحب أن نسمع منك؛ سواء واجهت مشكلة أو ترغب في بناء مساحة رقمية تشبهك.</p></div><div class="contact-actions"><a class="button contact-action" href="https://wa.me/966578550197" target="_blank" rel="noopener" data-testid="btn-report-issue">الإبلاغ عن مشكلة<small>WhatsApp · نساعدك بسرور</small></a><a class="button secondary contact-action" href="https://wa.me/966578550197" target="_blank" rel="noopener" data-testid="btn-order-design">طلب تصميم موقع<small>WhatsApp · لنصنعه معاً</small></a></div></div>
        </section>
      </main>
      <footer class="site-footer" data-testid="site-footer"><strong data-testid="footer-brand">بيت الكتاب</strong><div data-testid="footer-copyright">© بيت الكتاب – جميع الحقوق محفوظة.</div></footer>
    </div>
    <section class="reader-modal" id="reader-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title" data-testid="reader-modal">
      <div class="reader-topbar"><div class="reader-heading"><strong id="reader-title" data-testid="reader-title">بيت الكتاب</strong><span data-testid="reader-author">RAYA · READING ROOM</span></div><div class="reader-tools"><button class="reader-tool" type="button" id="reader-reload" data-testid="reader-reload-btn">${icon("↻", "إعادة تحميل")}</button><button class="reader-tool close" type="button" id="reader-close" data-testid="reader-close-btn">إغلاق المكتبة ✕</button></div></div>
      <div class="reader-stage"><div class="reader-frame-host" id="reader-frame-host" data-testid="reader-frame-host"><div class="reader-loading" id="reader-loading" data-testid="reader-loading"><div><div class="loader-ring" aria-hidden="true"></div><p>نجهّز صفحاتك…</p></div></div><div class="reader-status" id="reader-status" data-testid="reader-error-message">تعذّر تحميل الكتاب. جرّب إعادة التحميل.</div></div></div>
    </section>
    <div id="toast-region" aria-live="polite" aria-atomic="true"></div>`;
}

function setSiteLanguage(lang) {
  if (!SITE_COPY[lang] || !BOOK_COPY[lang]) return;
  siteLang = lang;
  const copy = SITE_COPY[lang];
  const setText = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  };
  const setHTML = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.innerHTML = value;
  };

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = copy.pageTitle;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", copy.metaDescription);

  setText('[data-testid="brand-mark"]', copy.brandMark);
  setText('[data-testid="brand-name"]', copy.brandName);
  const logo = document.querySelector('[data-testid="site-logo"]');
  if (logo) logo.setAttribute("aria-label", copy.brandAria);
  const nav = document.querySelector('[data-testid="site-navigation"]');
  if (nav) nav.setAttribute("aria-label", copy.navLabel);
  setText('[data-testid="library-nav-link"]', copy.navLibrary);
  setText('[data-testid="hero-eyebrow"]', copy.heroEyebrow);
  setHTML('[data-testid="hero-title"]', copy.heroTitle);
  setText('[data-testid="hero-description"]', copy.heroDescription);
  setHTML('[data-testid="hero-library-button"]', `${copy.heroLibrary} <span class="arrow" aria-hidden="true">${copy.arrow}</span>`);
  setText('[data-testid="hero-contact-button"]', copy.heroContact);
  setText('[data-testid="library-kicker"]', copy.libraryKicker);
  setText('[data-testid="library-title"]', copy.libraryTitle);
  setText('[data-testid="library-description"]', copy.libraryDescription);
  setText('[data-testid="contact-title"]', copy.contactTitle);
  setText('[data-testid="contact-description"]', copy.contactDescription);
  setHTML('[data-testid="btn-report-issue"]', `${copy.reportIssue}<small>${copy.reportSub}</small>`);
  setHTML('[data-testid="btn-order-design"]', `${copy.orderDesign}<small>${copy.orderSub}</small>`);
  setText('[data-testid="footer-brand"]', copy.brandName);
  setHTML('.emblem-text', `${copy.emblemText}<small>${copy.emblemTagline}</small>`);
  setText('[data-testid="footer-copyright"]', copy.copyright);

  const libraryGrid = document.querySelector('[data-testid="books-grid"]');
  if (libraryGrid) libraryGrid.innerHTML = `${renderBookCard(BOOKS.king)}${renderBookCard(BOOKS.awna)}${renderBookCard(BOOKS.flames)}`;

  const reload = document.getElementById("reader-reload");
  if (reload) reload.innerHTML = icon("↻", copy.reload);
  setText('[data-testid="reader-close-btn"]', copy.closeReader);
  setText('[data-testid="reader-loading"] p', copy.loading);
  setText('[data-testid="reader-error-message"]', copy.loadError);

  document.querySelectorAll('[data-site-lang]').forEach(button => {
    const active = button.getAttribute("data-site-lang") === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const switcher = document.querySelector('.language-switcher');
  if (switcher) switcher.setAttribute('aria-label', copy.languageLabel);

  if (activeBookId) {
    const bookCopy = BOOK_COPY[lang][activeBookId];
    setText('[data-testid="reader-title"]', `${bookCopy.title} · ${bookCopy.latin}`);
    setText('[data-testid="reader-author"]', `RAYA · ${copy.readerRoom}`);
  }

  // Keep every loaded book in sync with the language selected on the home page.
  frameCache.forEach((frame, bookId) => {
    frame.title = BOOK_COPY[lang][bookId].title;
    try {
      if (frame.contentWindow && typeof frame.contentWindow.setLang === "function") {
        frame.contentWindow.setLang(lang);
      }
    } catch (error) {
      console.warn("Could not synchronize the reader language.", error);
    }
  });

  try {
    localStorage.setItem("beit-language", lang);
  } catch (_) {
    // The selected language still applies for this page view if storage is unavailable.
  }
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  region.innerHTML = `<div class="toast" data-testid="toast-message">${message}</div>`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { region.innerHTML = ""; }, 4200);
}

async function getBookSource(bookId) {
  const source = BOOK_SOURCES[bookId];
  if (typeof source !== "string") throw new Error("تعذّر الوصول إلى صفحات الكتاب.");
  return source;
}

function setLoading(isLoading) {
  document.getElementById("reader-loading")?.classList.toggle("is-hidden", !isLoading);
}

function getFrame(bookId) {
  if (frameCache.has(bookId)) return frameCache.get(bookId);
  const frame = document.createElement("iframe");
  frame.className = "book-iframe";
  frame.title = BOOK_COPY[siteLang][bookId].title;
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups");
  frame.setAttribute("data-testid", `reader-iframe-${BOOKS[bookId].testId}`);
  frame.hidden = true;
  frame.addEventListener("load", () => {
    if (activeBookId === bookId) setLoading(false);
    try {
      frame.contentWindow?.setLang?.(siteLang);
    } catch (error) {
      console.warn("Could not apply the selected language to the book.", error);
    }
  });
  frameCache.set(bookId, frame);
  return frame;
}

async function openReader(bookId) {
  const book = BOOKS[bookId];
  const modal = document.getElementById("reader-modal");
  const host = document.getElementById("reader-frame-host");
  const status = document.getElementById("reader-status");
  activeBookId = bookId;
  const bookCopy = BOOK_COPY[siteLang][bookId];
  document.getElementById("reader-title").textContent = `${bookCopy.title} · ${bookCopy.latin}`;
  document.querySelector('[data-testid="reader-author"]').textContent = `${book.author} · ${SITE_COPY[siteLang].readerRoom}`;
  status.classList.remove("is-visible");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const frame = getFrame(bookId);
  if (!frame.parentNode) host.appendChild(frame);
  [...host.querySelectorAll("iframe")].forEach(candidate => { candidate.hidden = candidate !== frame; });
  if (!frame.srcdoc) {
    setLoading(true);
    try {
      frame.srcdoc = await getBookSource(bookId);
    } catch (error) {
      setLoading(false);
      status.classList.add("is-visible");
      showToast(SITE_COPY[siteLang].loadError);
    }
  } else {
    setLoading(false);
    try { frame.contentWindow?.setLang?.(siteLang); } catch (_) {}
  }
}

function closeReader() {
  const modal = document.getElementById("reader-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function reloadReader() {
  if (!activeBookId) return;
  const frame = frameCache.get(activeBookId);
  if (!frame?.srcdoc) return;
  setLoading(true);
  frame.srcdoc = frame.srcdoc;
}

function bindEvents() {
  root.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const languageButton = target.closest("[data-site-lang]");
    if (languageButton) { setSiteLanguage(languageButton.getAttribute("data-site-lang")); return; }
    const openButton = target.closest("[data-open-book]");
    if (openButton) { openReader(openButton.getAttribute("data-open-book")); return; }
    if (target.closest("#reader-close")) closeReader();
    if (target.closest("#reader-reload")) reloadReader();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.getElementById("reader-modal").classList.contains("is-open")) {
      closeReader();
    }
  });
  window.addEventListener("pagehide", () => {
    if (activeBookId) sessionStorage.setItem("beit-active-book", activeBookId);
  });
  const remembered = sessionStorage.getItem("beit-active-book");
  if (remembered && BOOKS[remembered]) showToast(SITE_COPY[siteLang].welcomeBack);
}

renderShell();
setSiteLanguage(siteLang);
bindEvents();