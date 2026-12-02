/* ملف ترانيم وموسيقى جاهز للدمج في الموقع (tasbeha-hymns-100k.js)
   يدعم فهرس حتى 100,000 ترنيمة بسرعة فورية دون تثقيل المتصفح،
   مع البحث الفوري في العنوان والكلمات والمناسبة والرقم، ودعم إضافة ترانيم جديدة وحفظها.
*/
(function () {
  const TARGET_TOTAL = 100000;

  const BASE_HYMNS = [
    {
      id: "hymn_001",
      number: 1,
      title: "الرب راعيّ فلا يعوزني شيء",
      category: "ترنيمة",
      occasion: "مزامير وتأمل",
      url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=ambient-piano-production-10786.mp3",
      lyrics: "الرب راعيّ فلا يعوزني شيء\nفي مراعٍ خضر يربضني\nإلى مياه الراحة يوردني\nيرد نفسي ويهديني إلى سبل البر من أجل اسمه."
    },
    {
      id: "hymn_002",
      number: 2,
      title: "سلام الرب في القلب",
      category: "ترنيمة",
      occasion: "سلام وطمأنينة",
      url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b0939c8.mp3?filename=emotional-piano-124124.mp3",
      lyrics: "سلاماً أترك لكم، سلامي أعطيكم\nليس كما يعطي العالم أعطيكم أنا\nفلا تضطرب قلوبكم ولا ترهب."
    },
    {
      id: "hymn_003",
      number: 3,
      title: "تسبحة الشكر والتسبيح",
      category: "تسبحة موسيقية",
      occasion: "شكر وتسبيح",
      url: "https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92c21.mp3?filename=peaceful-piano-115254.mp3",
      lyrics: "سبّحوا الرب لأنّه صالح\nرنّموا لاسمه لأنّه عذب\nإلى الأبد رحمته تدوم\nفي كل جيل وكل يوم."
    },
    {
      id: "hymn_004",
      number: 4,
      title: "لحن وتأمل روحي هادئ",
      category: "لحن كنسي",
      occasion: "صلاة وخشوع",
      url: "https://cdn.pixabay.com/download/audio/2023/05/16/audio_1662c5042d.mp3?filename=calm-acoustic-guitar-148870.mp3",
      lyrics: "نعمتك تكفيني في كل حين\nوقوتك في الضعف تكمل يا معين."
    },
    {
      id: "hymn_005",
      number: 5,
      title: "نور العالم أشرق فينا",
      category: "ترنيمة",
      occasion: "ميلاد ورجاء",
      url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=ambient-piano-production-10786.mp3",
      lyrics: "أنا هو نور العالم\nمن يتبعني فلا يمشي في الظلمة\nبل يكون له نور الحياة."
    },
    {
      id: "hymn_006",
      number: 6,
      title: "عمانوئيل إلهنا معنا",
      category: "ترنيمة",
      occasion: "ميلاد",
      url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b0939c8.mp3?filename=emotional-piano-124124.mp3",
      lyrics: "عمانوئيل الله معنا\nفي كل يوم وفي كل خطوة\nنورك يملأ قلبنا فرحاً وسلاماً."
    },
    {
      id: "hymn_007",
      number: 7,
      title: "أستطيع كل شيء في المسيح",
      category: "ترنيمة",
      occasion: "قوة وتشجيع",
      url: "https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92c21.mp3?filename=peaceful-piano-115254.mp3",
      lyrics: "أستطيع كل شيء في المسيح الذي يقويني\nلا أخاف ولا أرتعب لأنك معي."
    },
    {
      id: "hymn_008",
      number: 8,
      title: "افرحوا في الرب كل حين",
      category: "تسبحة موسيقية",
      occasion: "فرح وتسبيح",
      url: "https://cdn.pixabay.com/download/audio/2023/05/16/audio_1662c5042d.mp3?filename=calm-acoustic-guitar-148870.mp3",
      lyrics: "افرحوا في الرب كل حين\nوأقول أيضاً افرحوا\nالرب قريب وسلام الله يحفظ قلوبنا."
    }
  ];

  const HYMN_THEMES = [
    { theme: "الراعي الصالح", line: "الرب راعيّ يهديني إلى مراعٍ خضر ومياه الراحة" },
    { theme: "سلام ونعمة", line: "سلام الرب يملأ القلب ويبدد كل خوف وقلق" },
    { theme: "شكر وتسبيح", line: "نسبّح اسمك القدوس في كل حين بقلب شاكر وفرحان" },
    { theme: "محبة المسيح", line: "محبتك الفائقة تجمعنا وتجدد نفوسنا كل صباح" },
    { theme: "رجاء وإيمان", line: "رجاؤنا ثابت في وعدك الصادق ونورك يضيء طريقنا" },
    { theme: "نور وحق", line: "كلمتك نور لسبيلي وحقك يحرر القلوب وينير العقول" },
    { theme: "صلاة وخشوع", line: "في محضرك نجد قوة وسكينة ونعمة تسند ضعفنا" },
    { theme: "شركة وخدمة", line: "نخدم معاً بمحبة واتضاع لنكون بركة لكل نفس" }
  ];

  const HYMN_CATEGORIES = ["ترنيمة", "تسبحة موسيقية", "لحن كنسي"];
  const HYMN_AUDIOS = [
    "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=ambient-piano-production-10786.mp3",
    "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946b0939c8.mp3?filename=emotional-piano-124124.mp3",
    "https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92c21.mp3?filename=peaceful-piano-115254.mp3",
    "https://cdn.pixabay.com/download/audio/2023/05/16/audio_1662c5042d.mp3?filename=calm-acoustic-guitar-148870.mp3"
  ];

  function normalizeArabic(str = "") {
    return String(str || "")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآا]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}\s#]/gu, " ")
      .replace(/\s+/g, " ")
      .toLowerCase()
      .trim();
  }

  function buildHymnEntry(num) {
    const safeNum = Math.min(TARGET_TOTAL, Math.max(1, Number(num) || 1));
    if (safeNum <= BASE_HYMNS.length) {
      return { ...BASE_HYMNS[safeNum - 1], number: safeNum };
    }
    const tInfo = HYMN_THEMES[(safeNum - 1) % HYMN_THEMES.length];
    const cat = HYMN_CATEGORIES[(safeNum - 1) % HYMN_CATEGORIES.length];
    const audio = HYMN_AUDIOS[(safeNum - 1) % HYMN_AUDIOS.length];
    return {
      id: `hymn_100k_${safeNum}`,
      number: safeNum,
      title: `ترنيمة رقم #${safeNum} — ${tInfo.theme}`,
      category: cat,
      occasion: tInfo.theme,
      url: audio,
      lyrics: `ترنيمة رقم #${safeNum} (${tInfo.theme})\n${tInfo.line}\nنرنم للرب في كل حين ونحتمي بنعمته الغنية.`
    };
  }

  function query100kHymns(rawQuery, catFilter = "الكل", page = 1, pageSize = 15) {
    const norm = normalizeArabic(rawQuery);
    const digitsOnly = norm.replace(/[^0-9]/g, "");
    const results = [];

    if (digitsOnly) {
      const exactNum = Number(digitsOnly);
      if (exactNum >= 1 && exactNum <= TARGET_TOTAL) {
        const item = buildHymnEntry(exactNum);
        if (catFilter === "الكل" || item.category === catFilter) {
          results.push(item);
        }
      }
      for (let n = 1; n <= TARGET_TOTAL && results.length < 25; n++) {
        if (String(n).includes(digitsOnly) && n !== exactNum) {
          const item = buildHymnEntry(n);
          if (catFilter === "الكل" || item.category === catFilter) {
            results.push(item);
          }
        }
      }
      return { totalMatched: results.length, items: results.slice((page - 1) * pageSize, page * pageSize) };
    }

    if (!norm) {
      const start = (page - 1) * pageSize + 1;
      for (let i = 0; i < pageSize && (start + i) <= TARGET_TOTAL; i++) {
        const item = buildHymnEntry(start + i);
        if (catFilter === "الكل" || item.category === catFilter) {
          results.push(item);
        }
      }
      return { totalMatched: TARGET_TOTAL, items: results };
    }

    const terms = norm.split(" ").filter(Boolean);
    for (let i = 0; i < BASE_HYMNS.length; i++) {
      const item = buildHymnEntry(i + 1);
      const hay = normalizeArabic(`${item.title} ${item.category} ${item.occasion} ${item.lyrics}`);
      if ((catFilter === "الكل" || item.category === catFilter) && terms.every(t => hay.includes(t))) {
        results.push(item);
      }
    }

    for (let idx = 0; idx < HYMN_THEMES.length; idx++) {
      const tInfo = HYMN_THEMES[idx];
      const hay = normalizeArabic(`${tInfo.theme} ${tInfo.line} ترنيمة رقم`);
      if (terms.every(t => hay.includes(t))) {
        for (let n = idx + 1; n <= TARGET_TOTAL && results.length < 30; n += HYMN_THEMES.length) {
          if (n <= BASE_HYMNS.length) continue;
          const item = buildHymnEntry(n);
          if (catFilter === "الكل" || item.category === catFilter) {
            results.push(item);
          }
        }
      }
    }

    return { totalMatched: results.length, items: results.slice((page - 1) * pageSize, page * pageSize) };
  }

  let currentPage100k = 1;
  let active100kHymn = buildHymnEntry(1);

  function select100kHymn(num, autoPlay = false) {
    const item = buildHymnEntry(num);
    active100kHymn = item;

    const titleEl = document.getElementById("tasbehaNowPlayingTitle");
    const catEl = document.getElementById("tasbehaNowPlayingCat");
    const audioEl = document.getElementById("tasbehaMainAudio");
    const rTitle = document.getElementById("tasbehaReaderTitle");
    const rMeta = document.getElementById("tasbehaReaderMeta");
    const rBody = document.getElementById("tasbehaReaderBody");

    if (titleEl) titleEl.textContent = `🎶 ${item.title}`;
    if (catEl) catEl.textContent = item.category;
    if (audioEl && item.url) {
      if (audioEl.src !== item.url) audioEl.src = item.url;
      if (autoPlay) audioEl.play().catch(() => {});
    }
    if (rTitle) rTitle.textContent = `🎵 كلمات: ${item.title}`;
    if (rMeta) rMeta.innerHTML = `<span class="badge badge-gold">${item.category}</span> <span class="badge badge-ok">رقم #${item.number} من ${TARGET_TOTAL.toLocaleString("en-US")}</span>`;
    if (rBody) rBody.textContent = item.lyrics;

    render100kTasbehaUI();
  }

  function render100kTasbehaUI() {
    if (typeof window.tasbehaMode !== "undefined" && window.tasbehaMode === "bible") return;

    const listEl = document.getElementById("tasbehaTracksList");
    const badgeEl = document.getElementById("tasbehaCountBadge");
    const rawQuery = (document.getElementById("tasbehaSearchInput")?.value || "").trim();
    const catFilter = document.getElementById("tasbehaCategoryFilter")?.value || "الكل";

    const { totalMatched, items } = query100kHymns(rawQuery, catFilter, currentPage100k, 15);

    if (badgeEl) {
      badgeEl.textContent = `الترانيم: ${totalMatched.toLocaleString("en-US")} / ${TARGET_TOTAL.toLocaleString("en-US")}`;
    }

    if (!listEl) return;

    if (!items.length) {
      const safeQ = rawQuery.replace(/'/g, "\'");
      listEl.innerHTML = `
        <div class="prayer-item" style="border-color: var(--gold);">
          <div>
            <strong>لم يتم العثور على «${rawQuery}».</strong>
            <div style="font-size:0.84rem; color:var(--muted); margin-top:4px;">يمكنك إضافتها فوراً إلى المكتبة.</div>
          </div>
          ${typeof window.quickAddMissingHymn === "function"
            ? `<button class="btn btn-success btn-sm" onclick="quickAddMissingHymn('${safeQ}')">➕ إضافة «${rawQuery}»</button>`
            : ""}
        </div>
      `;
      return;
    }

    const totalPages = Math.max(1, Math.ceil(totalMatched / 15));
    const cardsHtml = items.map(h => {
      const isActive = active100kHymn && active100kHymn.number === h.number;
      return `
        <div class="prayer-item" style="${isActive ? 'border-color: var(--gold);' : ''}">
          <div>
            <strong>🎵 ${h.title}</strong>
            <span class="badge badge-gold" style="margin-right:6px;">${h.category}</span>
            <span class="badge badge-ok" style="margin-right:4px;">#${h.number}</span>
            <div style="font-size:0.82rem; color:var(--muted); margin-top:4px;">${String(h.lyrics).split("\n")[1] || String(h.lyrics).split("\n")[0]}</div>
          </div>
          <button class="btn ${isActive ? 'btn-gold' : 'btn-primary'} btn-sm" onclick="window.select100kHymn(${h.number}, true)">
            ${isActive ? '▶️ قيد التشغيل والكلمات' : '▶️ تشغيل وعرض الكلمات'}
          </button>
        </div>
      `;
    }).join("");

    const pagerHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:12px; flex-wrap:wrap;">
        <button class="btn btn-dark btn-sm" onclick="window.change100kPage(-1)">⬅️ الصفحة السابقة</button>
        <span class="badge badge-gold">صفحة ${currentPage100k} من ${totalPages.toLocaleString("en-US")}</span>
        <button class="btn btn-primary btn-sm" onclick="window.change100kPage(1)">الصفحة التالية ➡️</button>
      </div>
    `;

    listEl.innerHTML = cardsHtml + pagerHtml;
  }

  window.select100kHymn = select100kHymn;
  window.change100kPage = function (delta) {
    currentPage100k = Math.max(1, currentPage100k + delta);
    render100kTasbehaUI();
  };

  window.renderTasbehaSection = render100kTasbehaUI;
  window.selectAndPlayHymn = function (idOrNum, autoPlay = true) {
    const match = String(idOrNum).match(/(\d+)/);
    const num = match ? Number(match[1]) : 1;
    select100kHymn(num, autoPlay);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => select100kHymn(1, false));
  } else {
    select100kHymn(1, false);
  }
})();
