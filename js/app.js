(function () {
  "use strict";

  const STORAGE_KEYS = {
    VOCAB: "song_journal_vocab_v1",
    DONE: "song_journal_done_v1",
    LAST_SONG: "song_journal_last_song_v1",
    GUIDE_HIDDEN: "song_journal_guide_hidden_v1"
  };

  const SPEEDS = [0.75, 0.85, 1.0, 1.25];
  const songs = Array.isArray(window.SONG_JOURNAL) ? window.SONG_JOURNAL : [];

  const state = {
    currentSongIndex: 0,
    isPlaying: false,
    isDemoMode: false,
    demoTimerId: null,
    demoTime: 0,
    audioReady: false,
    objectUrl: null,
    speedIndex: 2, // 1.0x
    autoScroll: true,
    hideTranslations: false,
    activeLineIndex: -1,
    loopLineIndex: -1,
    vocabQuizMode: false,
    lightboxIndex: -1,
    guideHidden: loadJSON(STORAGE_KEYS.GUIDE_HIDDEN, false),
    savedVocab: loadJSON(STORAGE_KEYS.VOCAB, []),
    completedSongs: loadJSON(STORAGE_KEYS.DONE, {})
  };

  const el = {
    audio: document.getElementById("audioPlayer"),
    article: document.getElementById("songArticle"),
    sidebarIssuePill: document.getElementById("sidebarIssuePill"),
    sidebarSongTitle: document.getElementById("sidebarSongTitle"),
    sidebarSongArtist: document.getElementById("sidebarSongArtist"),
    vinylDisc: document.getElementById("vinylDisc"),
    vinylLabelText: document.getElementById("vinylLabelText"),
    polaroidArt: document.getElementById("polaroidArt"),
    audioMissingTip: document.getElementById("audioMissingTip"),
    expectedAudioPath: document.getElementById("expectedAudioPath"),
    audioSourcePill: document.getElementById("audioSourcePill"),
    audioSourceText: document.getElementById("audioSourceText"),
    localAudioInput: document.getElementById("localAudioInput"),
    swapAudioInput: document.getElementById("swapAudioInput"),
    mobileLocalAudioInput: document.getElementById("mobileLocalAudioInput"),
    demoModeBtn: document.getElementById("demoModeBtn"),

    desktopScrubber: document.getElementById("desktopScrubber"),
    mobileScrubber: document.getElementById("mobileScrubber"),
    currentTimeLabel: document.getElementById("currentTimeLabel"),
    durationTimeLabel: document.getElementById("durationTimeLabel"),
    mobileTimeText: document.getElementById("mobileTimeText"),
    mobileActiveLyric: document.getElementById("mobileActiveLyric"),
    mobileLoopBadge: document.getElementById("mobileLoopBadge"),

    desktopPlayBtn: document.getElementById("desktopPlayBtn"),
    mobilePlayBtn: document.getElementById("mobilePlayBtn"),
    rewindBtn: document.getElementById("rewindBtn"),
    forwardBtn: document.getElementById("forwardBtn"),

    speedBtn: document.getElementById("speedBtn"),
    mobileSpeedBtn: document.getElementById("mobileSpeedBtn"),
    autoScrollBtn: document.getElementById("autoScrollBtn"),
    hideTransBtn: document.getElementById("hideTransBtn"),
    mobileHideTransBtn: document.getElementById("mobileHideTransBtn"),

    desktopArchiveList: document.getElementById("desktopArchiveList"),
    mobileArchiveList: document.getElementById("mobileArchiveList"),
    archiveProgress: document.getElementById("archiveProgress"),
    mobileArchiveProgress: document.getElementById("mobileArchiveProgress"),

    openArchiveBtn: document.getElementById("openArchiveBtn"),
    closeArchiveBtn: document.getElementById("closeArchiveBtn"),
    archiveDrawer: document.getElementById("archiveDrawer"),
    archiveDrawerBackdrop: document.getElementById("archiveDrawerBackdrop"),

    openVocabDesktopBtn: document.getElementById("openVocabDesktopBtn"),
    openVocabMobileBtn: document.getElementById("openVocabMobileBtn"),
    closeVocabBtn: document.getElementById("closeVocabBtn"),
    vocabDrawer: document.getElementById("vocabDrawer"),
    vocabDrawerBackdrop: document.getElementById("vocabDrawerBackdrop"),
    vocabListContainer: document.getElementById("vocabListContainer"),
    vocabQuizToggleBtn: document.getElementById("vocabQuizToggleBtn"),
    copyVocabBtn: document.getElementById("copyVocabBtn"),

    storyNowPlayingPill: document.getElementById("storyNowPlayingPill"),
    storyPillText: document.getElementById("storyPillText"),
    photoLightbox: document.getElementById("photoLightbox"),
    closeLightboxBtn: document.getElementById("closeLightboxBtn"),
    lightboxPrevBtn: document.getElementById("lightboxPrevBtn"),
    lightboxNextBtn: document.getElementById("lightboxNextBtn"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxTag: document.getElementById("lightboxTag"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    lightboxCredit: document.getElementById("lightboxCredit"),

    toast: document.getElementById("toast")
  };

  /* ========================================================================
     Utilities
     ======================================================================== */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(text) {
    let html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return html;
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2500);
  }

  function getCurrentSong() {
    return songs[state.currentSongIndex] || null;
  }

  function getTotalDuration() {
    const song = getCurrentSong();
    if (!state.isDemoMode && Number.isFinite(el.audio.duration) && el.audio.duration > 0) {
      return el.audio.duration;
    }
    return song ? song.duration || 212 : 212;
  }

  function getCurrentTime() {
    return state.isDemoMode ? state.demoTime : (el.audio.currentTime || 0);
  }

  // Natural scroll awareness: if user is still reading the Intro / Photo Spread,
  // do NOT yank them down to the lyrics; show the gentle floating pill instead.
  function isReadingIntroArea() {
    const anchor = document.getElementById("studyZoneAnchor");
    if (!anchor) return false;
    const rect = anchor.getBoundingClientRect();
    return rect.top > window.innerHeight * 0.62;
  }

  function updateFloatingPill() {
    const showPill = state.isPlaying && isReadingIntroArea();
    el.storyNowPlayingPill.hidden = !showPill;
  }

  function highlightLyric(text, highlights) {
    let safe = escapeHtml(text);
    if (!Array.isArray(highlights) || highlights.length === 0) return safe;
    const sorted = [...highlights].sort((a, b) => b.length - a.length);
    sorted.forEach((phrase) => {
      if (!phrase) return;
      const escapedPhrase = escapeHtml(phrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedPhrase})`, "gi");
      safe = safe.replace(regex, '<mark class="hl-word">$1</mark>');
    });
    return safe;
  }

  function vocabKey(songId, term) {
    return `${songId}::${term.toLowerCase()}`;
  }

  function isVocabSaved(songId, term) {
    const key = vocabKey(songId, term);
    return state.savedVocab.some((item) => item.key === key);
  }

  /* ========================================================================
     Rendering
     ======================================================================== */
  function renderCoverMarkup(song) {
    if (song.coverImage) {
      return `<img src="${escapeHtml(song.coverImage)}" alt="${escapeHtml(song.title)} 封面" />`;
    }
    if (song.coverSvg) {
      return song.coverSvg;
    }
    return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#2d4059;color:#fff6e0;font-family:Georgia,serif;font-size:16px;padding:10px;text-align:center;">${escapeHtml(song.title)}</div>`;
  }

  function renderArchiveLists() {
    const doneCount = songs.filter((s) => state.completedSongs[s.id]).length;
    const progressText = `${doneCount} / ${songs.length} 已学`;
    el.archiveProgress.textContent = progressText;
    el.mobileArchiveProgress.textContent = progressText;

    const listHTML = songs
      .map((song, idx) => {
        const isCurrent = idx === state.currentSongIndex;
        const isDone = Boolean(state.completedSongs[song.id]);
        return `
          <li>
            <button class="archive-item-btn ${isCurrent ? "is-current" : ""}" data-select-song="${idx}" type="button">
              <div class="archive-item-meta">
                <div class="archive-item-vol">${escapeHtml(song.vol)} · ${escapeHtml(song.date || "")}</div>
                <div class="archive-item-title">${escapeHtml(song.title)}</div>
                <div class="archive-item-artist">${escapeHtml(song.artist)}</div>
              </div>
              ${isDone ? '<span class="archive-done-stamp">已学</span>' : ""}
            </button>
          </li>
        `;
      })
      .join("");

    el.desktopArchiveList.innerHTML = listHTML;
    el.mobileArchiveList.innerHTML = listHTML;
  }

  function renderSong() {
    const song = getCurrentSong();
    if (!song) return;

    // Sidebar Meta
    el.sidebarIssuePill.textContent = song.vol;
    el.sidebarSongTitle.textContent = song.title;
    el.sidebarSongArtist.textContent = `${song.artist} · ${song.vinylLabel || ""}`;
    el.vinylLabelText.textContent = song.vinylLabel || song.vol;
    el.polaroidArt.innerHTML = renderCoverMarkup(song);
    el.expectedAudioPath.textContent = song.audioUrl.replace(/^\.\//, "");
    document.title = `${song.vol} ${song.title} · 听歌学英语手帐`;

    const isDone = Boolean(state.completedSongs[song.id]);
    const coverHtml = renderCoverMarkup(song);

    // Combine creation & trivia into one breezy, uncluttered editorial backstage list
    const backstageItems = [];
    if (song.backstage) {
      (song.backstage.creation || []).forEach((c) => {
        backstageItems.push({ kicker: c.badge || "创作幕后", title: c.title, body: c.body });
      });
      (song.backstage.trivia || []).forEach((t) => {
        backstageItems.push({ kicker: `${t.icon || "✨"} 趣味彩蛋`, title: t.title, body: t.body });
      });
    }

    const backstageListHtml = backstageItems.length
      ? `
        <div class="backstage-editorial-list">
          ${backstageItems
            .map(
              (item) => `
                <article class="editorial-story-item">
                  <div class="editorial-story-kicker">${escapeHtml(item.kicker)}</div>
                  <h4 class="editorial-story-title">${escapeHtml(item.title)}</h4>
                  <p class="editorial-story-body">${formatRichText(item.body)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      `
      : "";

    // Spacious 2x2 Editorial Photo Gallery
    const galleryHtml = (song.gallery && song.gallery.length)
      ? `
        <div class="gallery-block">
          <div class="gallery-head">
            <h3>巡演现场与城市光影</h3>
            <span>点击照片可放大看故事</span>
          </div>
          <div class="editorial-photo-grid">
            ${song.gallery
              .map(
                (photo, idx) => `
                  <button class="editorial-photo-card" type="button" data-open-lightbox="${idx}">
                    <div class="editorial-photo-frame">
                      <img
                        src="${escapeHtml(photo.image)}"
                        alt="${escapeHtml(photo.title || photo.tag)}"
                        style="object-position:${escapeHtml(photo.position || "center center")};"
                        loading="lazy"
                      />
                    </div>
                    <div class="editorial-photo-meta">
                      <div class="editorial-photo-tag">${escapeHtml(photo.tag || "")}</div>
                      <div class="editorial-photo-title">${escapeHtml(photo.title || "")}</div>
                    </div>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    // Build Section lookup & aggregate section vocabulary sheets
    const sectionMap = {};
    const sectionVocabMap = {};
    (song.sections || []).forEach((sec) => {
      sectionMap[sec.id] = sec;
      sectionVocabMap[sec.id] = [];
    });

    song.lines.forEach((line) => {
      if (!line.sectionId || !Array.isArray(line.vocab)) return;
      if (!sectionVocabMap[line.sectionId]) sectionVocabMap[line.sectionId] = [];
      line.vocab.forEach((v) => {
        const exists = sectionVocabMap[line.sectionId].some(
          (item) => item.term.toLowerCase() === v.term.toLowerCase()
        );
        if (!exists) sectionVocabMap[line.sectionId].push(v);
      });
    });

    function renderSectionGrammarHtml(sec) {
      if (!sec || !sec.grammarFocus || !Array.isArray(sec.grammarFocus.points) || sec.grammarFocus.points.length === 0) {
        return "";
      }
      return `
        <aside class="section-grammar-card">
          <div class="section-bookend-head">
            <h4 class="section-bookend-title">🧩 本节语法小课堂</h4>
            <span class="section-bookend-tag">${escapeHtml(sec.label)} · 初学者热身</span>
          </div>
          ${sec.grammarFocus.intro ? `<p class="section-grammar-intro">${formatRichText(sec.grammarFocus.intro)}</p>` : ""}
          <div class="grammar-points-list">
            ${sec.grammarFocus.points
              .map(
                (pt) => `
                  <div class="grammar-point-item">
                    <div class="grammar-point-top">
                      <span class="grammar-point-rule">${escapeHtml(pt.rule || "")}</span>
                      ${pt.formula ? `<span class="grammar-point-formula">${escapeHtml(pt.formula)}</span>` : ""}
                    </div>
                    <p class="grammar-point-explain">${formatRichText(pt.explain || "")}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </aside>
      `;
    }

    function renderSectionVocabHtml(sec) {
      if (!sec) return "";
      const list = sectionVocabMap[sec.id] || [];
      if (list.length === 0) return "";
      return `
        <aside class="section-vocab-card" data-sec-vocab-card>
          <div class="section-bookend-head">
            <h4 class="section-bookend-title">📒 本节词汇集 · ${escapeHtml(sec.label)}</h4>
            <div class="section-vocab-actions">
              <span class="section-vocab-count">共 ${list.length} 个词 / 短语</span>
              <button class="section-quiz-btn" type="button" data-toggle-sec-quiz>🙈 遮释义自测</button>
            </div>
          </div>
          <div class="section-vocab-grid">
            ${list
              .map((v) => {
                const saved = isVocabSaved(song.id, v.term);
                return `
                  <div class="section-vocab-item">
                    <div>
                      <div class="vocab-word-head">
                        <span class="vocab-term">${escapeHtml(v.term)}</span>
                        ${v.pos ? `<span class="vocab-pos">${escapeHtml(v.pos)}</span>` : ""}
                        ${v.ipa ? `<span class="vocab-ipa">${escapeHtml(v.ipa)}</span>` : ""}
                      </div>
                      <p class="vocab-meaning sec-vocab-meaning" data-reveal-sec-vocab>${formatRichText(v.meaning)}</p>
                    </div>
                    <button
                      class="star-vocab-btn ${saved ? "is-saved" : ""}"
                      type="button"
                      data-star-vocab
                      data-term="${escapeHtml(v.term)}"
                      data-ipa="${escapeHtml(v.ipa || "")}"
                      data-pos="${escapeHtml(v.pos || "")}"
                      data-meaning="${escapeHtml(v.meaning || "")}"
                      data-example="${escapeHtml(v.example || "")}"
                      title="${saved ? "移出生词本" : "收藏到生词本"}"
                      aria-label="${saved ? "移出生词本" : "收藏到生词本"}"
                    >${saved ? "★" : "☆"}</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </aside>
      `;
    }

    // Build Calm, Readable Lyric Cards with Section Start (Grammar) & Section End (Vocab Sheet)
    let lastSectionId = null;
    const lyricsHtml = song.lines
      .map((line, index) => {
        let startBookendHtml = "";
        if (line.sectionId && line.sectionId !== lastSectionId) {
          lastSectionId = line.sectionId;
          const sec = sectionMap[line.sectionId];
          if (sec) {
            startBookendHtml = `
              <div class="section-ribbon" id="${escapeHtml(sec.id)}">
                <span class="section-ribbon-badge">${escapeHtml(sec.label)}</span>
                <span class="section-ribbon-cn">${escapeHtml(sec.cn || "")}</span>
                <span class="section-ribbon-line" aria-hidden="true"></span>
              </div>
              ${renderSectionGrammarHtml(sec)}
            `;
          }
        }

        const nextLine = song.lines[index + 1];
        const isEndOfSection = Boolean(line.sectionId) && (!nextLine || nextLine.sectionId !== line.sectionId);
        const endBookendHtml = isEndOfSection ? renderSectionVocabHtml(sectionMap[line.sectionId]) : "";

        const hasVocab = Array.isArray(line.vocab) && line.vocab.length > 0;
        const hasGrammar = Array.isArray(line.grammar) && line.grammar.length > 0;
        const hasSound = Boolean(line.sound);
        const hasCulture = Boolean(line.culture);

        let detailsHtml = "";
        if (line.isRepeat) {
          detailsHtml = `
            <div class="repeat-recap">${formatRichText(line.repeatNote || "重复段落，可点击歌词直接跟唱复习。")}</div>
          `;
        } else if (hasVocab || hasGrammar || hasSound || hasCulture) {
          const vocabHtml = hasVocab
            ? `
              <div class="vocab-list-clean">
                ${line.vocab
                  .map((v) => {
                    const saved = isVocabSaved(song.id, v.term);
                    return `
                      <div class="vocab-row-item">
                        <div>
                          <div class="vocab-word-head">
                            <span class="vocab-term">${escapeHtml(v.term)}</span>
                            ${v.pos ? `<span class="vocab-pos">${escapeHtml(v.pos)}</span>` : ""}
                            ${v.ipa ? `<span class="vocab-ipa">${escapeHtml(v.ipa)}</span>` : ""}
                          </div>
                          <p class="vocab-meaning">${formatRichText(v.meaning)}</p>
                          ${v.example ? `<p class="vocab-example">e.g. ${escapeHtml(v.example)}</p>` : ""}
                        </div>
                        <button
                          class="star-vocab-btn ${saved ? "is-saved" : ""}"
                          type="button"
                          data-star-vocab
                          data-term="${escapeHtml(v.term)}"
                          data-ipa="${escapeHtml(v.ipa || "")}"
                          data-pos="${escapeHtml(v.pos || "")}"
                          data-meaning="${escapeHtml(v.meaning || "")}"
                          data-example="${escapeHtml(v.example || "")}"
                          title="${saved ? "移出生词本" : "收藏到生词本"}"
                          aria-label="${saved ? "移出生词本" : "收藏到生词本"}"
                        >${saved ? "★" : "☆"}</button>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            `
            : "";

          const grammarRows = hasGrammar
            ? line.grammar
                .map(
                  (g) => `
                    <div class="note-row">
                      <span class="note-tag-quiet">语法</span>
                      <div>${formatRichText(g)}</div>
                    </div>
                  `
                )
                .join("")
            : "";

          const soundRow = hasSound
            ? `
              <div class="note-row">
                <span class="note-tag-quiet sound">语音</span>
                <div>${formatRichText(line.sound)}</div>
              </div>
            `
            : "";

          const grammarBoxHtml =
            grammarRows || soundRow
              ? `<div class="grammar-box">${grammarRows}${soundRow}</div>`
              : "";

          const cultureHtml = hasCulture
            ? `
              <aside class="culture-sticky ${escapeHtml(line.culture.tone || "")}">
                <div class="culture-title">${escapeHtml(line.culture.title)}</div>
                <p class="culture-body">${formatRichText(line.culture.body)}</p>
              </aside>
            `
            : "";

          detailsHtml = `
            <div class="study-details">
              ${vocabHtml}
              ${grammarBoxHtml}
              ${cultureHtml}
            </div>
          `;
        }

        const isLooping = state.loopLineIndex === index;

        return `
          ${startBookendHtml}
          <section class="lyric-card ${isLooping ? "is-looping" : ""}" id="lyric-card-${index}" data-line-index="${index}">
            <div class="lyric-card-top">
              <div class="lyric-time-group">
                <button class="lyric-play-chip" type="button" data-jump-line="${index}" title="点击从这一句开始播放">
                  <span>▶ ${formatTime(line.start)}</span>
                  <span class="playing-bars" aria-hidden="true"><i></i><i></i><i></i></span>
                </button>
              </div>
              <button
                class="lyric-loop-btn ${isLooping ? "is-loop-active" : ""}"
                type="button"
                data-loop-line="${index}"
                title="反复循环听这一句"
              >
                🔁 ${isLooping ? "循环中" : "循环"}
              </button>
            </div>

            <p class="lyric-en" data-jump-line="${index}" title="点击从这句播放">${highlightLyric(line.en, line.highlights)}</p>
            <p class="lyric-cn" data-peek-cn>${escapeHtml(line.cn)}</p>

            ${detailsHtml}
          </section>
          ${endBookendHtml}
        `;
      })
      .join("");

    const takeawaysHtml = (song.takeaways && song.takeaways.length)
      ? `
        <div class="wrapup-takeaways">
          <ul>
            ${song.takeaways.map((t) => `<li>${formatRichText(t)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    el.article.innerHTML = `
      <!-- Unified Spacious Intro Spread -->
      <section class="intro-spread">
        <div class="intro-meta-line">
          <span class="intro-meta-text">
            <strong>${escapeHtml(song.vol)}</strong>
            ${escapeHtml(song.date || "")} · ${escapeHtml(song.difficulty || "")}
          </span>
          <button class="quiet-stamp-btn ${isDone ? "is-stamped" : ""}" type="button" data-toggle-done>
            ${isDone ? "✅ 已学打卡" : "🪶 标记已学"}
          </button>
        </div>

        <h2 class="hero-title">${escapeHtml(song.title)}</h2>
        <p class="hero-subtitle">${escapeHtml(song.artist)} · ${escapeHtml(song.album || "")}</p>

        <div class="hero-lead-actions">
          <button class="primary-listen-btn" type="button" data-hero-play>
            <span data-hero-play-text>${state.isPlaying ? "⏸ 暂停音乐" : "▶ 播放，边听边读"}</span>
          </button>
          <button class="quiet-jump-link" type="button" data-enter-study>
            直接进入逐句精讲 ↓
          </button>
        </div>

        <!-- Mobile-only clean cover preview -->
        <div class="mobile-hero-cover">
          <div class="mobile-hero-cover-inner">
            <div class="mobile-cover-thumb">${coverHtml}</div>
            <div class="mobile-cover-note">
              点击上方播放键，可以一边听歌一边慢慢逛完歌曲故事和现场照片，再往下精读歌词。
            </div>
          </div>
        </div>

        <hr class="intro-divider" />

        <!-- Clean 2-Tab Story & Backstage Switch -->
        <div class="story-tabs-bar" role="tablist">
          <button class="story-tab-btn is-active" type="button" role="tab" aria-selected="true" data-story-tab="overview">
            歌曲总述
          </button>
          ${backstageListHtml ? `<button class="story-tab-btn" type="button" role="tab" aria-selected="false" data-story-tab="backstage">创作幕后与彩蛋</button>` : ""}
        </div>

        <div class="story-panel" data-story-panel="overview">
          <div class="overview-prose">
            ${((song.overview && song.overview.paragraphs) || [])
              .map((p) => `<p>${formatRichText(p)}</p>`)
              .join("")}
          </div>
        </div>

        ${backstageListHtml ? `<div class="story-panel" data-story-panel="backstage" hidden>${backstageListHtml}</div>` : ""}

        <!-- Spacious 2x2 Photo Gallery -->
        ${galleryHtml}
      </section>

      <!-- Focused Study Section Header + Mini Note Guide (小 Note 教学) -->
      <section class="study-section-top" id="studyZoneAnchor">
        <div class="study-header-row">
          <h3 class="study-header-title">逐句精讲</h3>
          <button class="guide-reopen-btn" type="button" data-toggle-guide ${state.guideHidden ? "" : "hidden"}>
            ? 查看使用小贴士
          </button>
        </div>

        <aside class="study-guide-note" id="studyGuideNote" ${state.guideHidden ? "hidden" : ""}>
          <div class="guide-note-top">
            <span class="guide-note-title">📝 小手帐使用指南（3 秒上手）</span>
            <button class="guide-dismiss-btn" type="button" data-toggle-guide>知道了，收起</button>
          </div>
          <div class="guide-note-grid">
            <div class="guide-step">
              <strong>👆 点歌词 = 跳着听</strong>
              点任意一句英文或时间标签，音频立刻跳到那一句播放。
            </div>
            <div class="guide-step">
              <strong>🔁 听不清点「循环」</strong>
              每句右上角点一下，反复精听这一句练耳朵和跟读。
            </div>
            <div class="guide-step">
              <strong>🙈 盲听与生词本</strong>
              左侧可开「遮翻译」练盲听（点模糊中文偷看）；点单词旁 ☆ 收进生词本。
            </div>
          </div>
        </aside>
      </section>

      <!-- Synced Lyric Cards -->
      ${lyricsHtml}

      <!-- Calm End Wrap-up -->
      <section class="wrapup-card">
        <h3>🎉 本期手帐复盘</h3>
        ${takeawaysHtml}
        <div>
          <button class="big-stamp-btn ${isDone ? "is-stamped" : ""}" type="button" data-toggle-done>
            ${isDone ? "🌿 本期已学完（点击取消）" : "🔖 盖章：本期已学完！"}
          </button>
        </div>
        ${isDone ? `<div class="stamp-visual">★ COMPLETED · ${escapeHtml(song.vol)} ★</div>` : ""}
      </section>
    `;

    renderArchiveLists();
    updateVocabBadges();
    loadAudioForCurrentSong();
    updateTimeDisplays(0);
  }

  /* ========================================================================
     Audio & High-Precision Sync Engine
     ======================================================================== */
  function stopDemoTimer() {
    if (state.demoTimerId) {
      clearInterval(state.demoTimerId);
      state.demoTimerId = null;
    }
  }

  let rafId = null;
  function startSyncRaf() {
    if (rafId !== null) return;
    const tick = () => {
      if (!state.isPlaying || state.isDemoMode) {
        rafId = null;
        return;
      }
      onTimeTick(el.audio.currentTime || 0);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function stopSyncRaf() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function loadAudioForCurrentSong() {
    const song = getCurrentSong();
    if (!song) return;

    pausePlayback();
    stopDemoTimer();
    state.isDemoMode = false;
    state.demoTime = 0;
    state.audioReady = false;
    state.activeLineIndex = -1;
    state.loopLineIndex = -1;

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    el.audioSourcePill.hidden = true;
    el.audioMissingTip.hidden = true;
    el.audio.src = song.audioUrl;
    el.audio.playbackRate = SPEEDS[state.speedIndex];
    el.audio.load();
    syncLoopUI();
  }

  function handleLocalAudioFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    pausePlayback();
    stopDemoTimer();
    state.isDemoMode = false;

    if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
    state.objectUrl = URL.createObjectURL(file);
    el.audio.src = state.objectUrl;
    el.audio.playbackRate = SPEEDS[state.speedIndex];
    el.audio.load();
    state.audioReady = true;

    el.audioMissingTip.hidden = true;
    el.audioSourcePill.hidden = false;
    el.audioSourceText.textContent = `🎵 ${file.name}`;

    closeDrawers();
    showToast(`已载入音频：${file.name}`);
    playPlayback();
    event.target.value = "";
  }

  function startDemoMode() {
    const song = getCurrentSong();
    if (!song) return;
    el.audio.pause();
    state.isDemoMode = true;
    state.audioReady = true;
    state.demoTime = Math.max(0, (song.lines[0]?.start || 27) - 1);
    el.audioMissingTip.hidden = true;
    el.audioSourcePill.hidden = false;
    el.audioSourceText.textContent = "✨ 无音频演示同步";
    playPlayback();
    showToast("已开启演示同步模式");
  }

  function playPlayback() {
    if (!state.audioReady && !state.isDemoMode) {
      el.audio.play().then(() => {
        state.audioReady = true;
        state.isPlaying = true;
        syncPlayUI();
      }).catch(() => {
        el.audioMissingTip.hidden = false;
        showToast("未找到音频文件，可在左侧选择本地 MP3");
      });
      return;
    }

    if (state.isDemoMode) {
      stopDemoTimer();
      state.isPlaying = true;
      syncPlayUI();
      let lastTick = performance.now();
      state.demoTimerId = setInterval(() => {
        const now = performance.now();
        const delta = ((now - lastTick) / 1000) * SPEEDS[state.speedIndex];
        lastTick = now;
        state.demoTime += delta;
        if (state.demoTime >= getTotalDuration()) {
          state.demoTime = 0;
          pausePlayback();
        }
        onTimeTick(state.demoTime);
      }, 100);
      return;
    }

    el.audio.playbackRate = SPEEDS[state.speedIndex];
    el.audio.play().then(() => {
      state.isPlaying = true;
      syncPlayUI();
    }).catch(() => {
      showToast("请再点一次播放按钮");
    });
  }

  function pausePlayback() {
    state.isPlaying = false;
    if (state.isDemoMode) {
      stopDemoTimer();
    } else {
      el.audio.pause();
    }
    syncPlayUI();
  }

  function togglePlay() {
    if (state.isPlaying) {
      pausePlayback();
    } else {
      playPlayback();
    }
  }

  function seekTo(seconds) {
    const total = getTotalDuration();
    const clamped = Math.max(0, Math.min(total, seconds));
    if (state.isDemoMode) {
      state.demoTime = clamped;
      onTimeTick(clamped);
    } else if (state.audioReady) {
      el.audio.currentTime = clamped;
      onTimeTick(clamped);
    } else {
      el.audio.currentTime = clamped;
      onTimeTick(clamped);
    }
  }

  function jumpToLine(index) {
    const song = getCurrentSong();
    if (!song || !song.lines[index]) return;

    if (state.loopLineIndex !== -1 && state.loopLineIndex !== index) {
      state.loopLineIndex = index;
      syncLoopUI();
    }

    seekTo(song.lines[index].start + 0.03);
    if (!state.isPlaying) {
      playPlayback();
    }
  }

  function toggleLoopLine(index) {
    const song = getCurrentSong();
    if (!song || !song.lines[index]) return;

    if (state.loopLineIndex === index) {
      state.loopLineIndex = -1;
      showToast("已取消单句循环");
    } else {
      state.loopLineIndex = index;
      showToast("已开启单句循环，再点一次即可取消");
      seekTo(song.lines[index].start + 0.03);
      if (!state.isPlaying) {
        playPlayback();
      }
    }
    syncLoopUI();
  }

  function onTimeTick(currentTime) {
    const song = getCurrentSong();
    if (!song) return;

    if (state.loopLineIndex !== -1 && state.isPlaying) {
      const loopLine = song.lines[state.loopLineIndex];
      if (loopLine && currentTime >= loopLine.end) {
        seekTo(loopLine.start + 0.02);
        return;
      }
    }

    updateTimeDisplays(currentTime);

    let foundIndex = -1;
    for (let i = 0; i < song.lines.length; i++) {
      const line = song.lines[i];
      if (currentTime >= line.start && currentTime < line.end) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== state.activeLineIndex) {
      updateActiveLine(foundIndex);
    }
  }

  function updateTimeDisplays(currentTime) {
    const total = getTotalDuration();
    const pct = total > 0 ? Math.min(100, (currentTime / total) * 100) : 0;

    el.desktopScrubber.value = pct;
    el.mobileScrubber.value = pct;
    el.currentTimeLabel.textContent = formatTime(currentTime);
    el.durationTimeLabel.textContent = formatTime(total);
    el.mobileTimeText.textContent = `${formatTime(currentTime)} / ${formatTime(total)}`;
  }

  function updateActiveLine(newIndex) {
    if (state.activeLineIndex >= 0) {
      const prevCard = document.getElementById(`lyric-card-${state.activeLineIndex}`);
      if (prevCard) prevCard.classList.remove("is-active", "is-playing-now");
    }

    state.activeLineIndex = newIndex;
    const song = getCurrentSong();

    if (newIndex >= 0 && song && song.lines[newIndex]) {
      const activeCard = document.getElementById(`lyric-card-${newIndex}`);
      if (activeCard) {
        activeCard.classList.add("is-active");
        if (state.isPlaying) activeCard.classList.add("is-playing-now");
        // Smart auto-scroll: only scroll if user is already in the lyric study zone
        if (state.autoScroll && !isReadingIntroArea()) {
          activeCard.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      const firstLineText = song.lines[newIndex].en.split("\n")[0];
      el.mobileActiveLyric.textContent = firstLineText;
      el.storyPillText.textContent = `🎵 ${firstLineText} · 去精讲 ↓`;
    } else if (song) {
      el.mobileActiveLyric.textContent = `${song.title} · ${song.artist}`;
      el.storyPillText.textContent = `🎵 正在播放前奏 · 去精讲 ↓`;
    }
    updateFloatingPill();
  }

  function syncPlayUI() {
    [el.desktopPlayBtn, el.mobilePlayBtn].forEach((btn) => {
      btn.querySelector(".icon-play").hidden = state.isPlaying;
      btn.querySelector(".icon-pause").hidden = !state.isPlaying;
    });

    const heroPlayText = el.article.querySelector("[data-hero-play-text]");
    if (heroPlayText) {
      heroPlayText.textContent = state.isPlaying ? "⏸ 暂停音乐" : "▶ 播放，边听边读";
    }

    el.vinylDisc.classList.toggle("is-playing", state.isPlaying);
    updateFloatingPill();

    if (state.isPlaying && !state.isDemoMode) {
      startSyncRaf();
    } else {
      stopSyncRaf();
    }

    if (state.activeLineIndex >= 0) {
      const activeCard = document.getElementById(`lyric-card-${state.activeLineIndex}`);
      if (activeCard) activeCard.classList.toggle("is-playing-now", state.isPlaying);
    }
  }

  function syncLoopUI() {
    el.mobileLoopBadge.hidden = state.loopLineIndex === -1;

    document.querySelectorAll(".lyric-card").forEach((card) => {
      const idx = Number(card.dataset.lineIndex);
      const isThisLoop = idx === state.loopLineIndex;
      card.classList.toggle("is-looping", isThisLoop);
      const btn = card.querySelector("[data-loop-line]");
      if (btn) {
        btn.classList.toggle("is-loop-active", isThisLoop);
        btn.textContent = isThisLoop ? "🔁 循环中" : "🔁 循环";
      }
    });
  }

  /* ========================================================================
     Study Helpers, Guide Note, Vocab, Lightbox & Drawers
     ======================================================================== */
  function cycleSpeed() {
    state.speedIndex = (state.speedIndex + 1) % SPEEDS.length;
    const speed = SPEEDS[state.speedIndex];
    el.audio.playbackRate = speed;
    document.querySelectorAll("[data-speed-label]").forEach((n) => {
      n.textContent = `${speed}x`;
    });
    showToast(`播放速度：${speed}x`);
  }

  function toggleAutoScroll() {
    state.autoScroll = !state.autoScroll;
    el.autoScrollBtn.classList.toggle("active", state.autoScroll);
    showToast(state.autoScroll ? "已开启精讲区自动跟随" : "已关闭自动跟随");
  }

  function toggleHideTranslations() {
    state.hideTranslations = !state.hideTranslations;
    document.body.classList.toggle("hide-translations", state.hideTranslations);
    el.hideTransBtn.classList.toggle("active-warm", state.hideTranslations);
    el.mobileHideTransBtn.classList.toggle("active-warm", state.hideTranslations);

    if (state.hideTranslations) {
      document.querySelectorAll(".lyric-cn.is-peeked").forEach((n) => n.classList.remove("is-peeked"));
      showToast("已遮挡中文翻译，点模糊译文可临时偷看");
    } else {
      showToast("已恢复显示中文翻译");
    }
  }

  function toggleStudyGuide() {
    state.guideHidden = !state.guideHidden;
    saveJSON(STORAGE_KEYS.GUIDE_HIDDEN, state.guideHidden);
    const note = document.getElementById("studyGuideNote");
    const reopenBtn = el.article.querySelector(".guide-reopen-btn");
    if (note) note.hidden = state.guideHidden;
    if (reopenBtn) reopenBtn.hidden = !state.guideHidden;
  }

  function scrollToStudyZone(preferActiveLine) {
    if (preferActiveLine && state.activeLineIndex >= 0) {
      const card = document.getElementById(`lyric-card-${state.activeLineIndex}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }
    const anchor = document.getElementById("studyZoneAnchor");
    if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleSongDone() {
    const song = getCurrentSong();
    if (!song) return;

    const nowDone = !state.completedSongs[song.id];
    if (nowDone) {
      state.completedSongs[song.id] = new Date().toISOString().slice(0, 10);
      showToast(`🎉 已完成 ${song.vol}《${song.title}》打卡！`);
    } else {
      delete state.completedSongs[song.id];
      showToast("已取消本期打卡");
    }
    saveJSON(STORAGE_KEYS.DONE, state.completedSongs);
    renderArchiveLists();

    const quietBtn = el.article.querySelector(".quiet-stamp-btn");
    if (quietBtn) {
      quietBtn.classList.toggle("is-stamped", nowDone);
      quietBtn.textContent = nowDone ? "✅ 已学打卡" : "🪶 标记已学";
    }
    const bigBtn = el.article.querySelector(".big-stamp-btn");
    if (bigBtn) {
      bigBtn.classList.toggle("is-stamped", nowDone);
      bigBtn.textContent = nowDone ? "🌿 本期已学完（点击取消）" : "🔖 盖章：本期已学完！";
    }
    const wrapupCard = el.article.querySelector(".wrapup-card");
    if (wrapupCard) {
      const existing = wrapupCard.querySelector(".stamp-visual");
      if (nowDone && !existing) {
        const div = document.createElement("div");
        div.className = "stamp-visual";
        div.textContent = `★ COMPLETED · ${song.vol} ★`;
        wrapupCard.appendChild(div);
      } else if (!nowDone && existing) {
        existing.remove();
      }
    }
  }

  function toggleStarVocab(btn) {
    const song = getCurrentSong();
    if (!song) return;

    const term = btn.dataset.term;
    const key = vocabKey(song.id, term);
    const existingIdx = state.savedVocab.findIndex((item) => item.key === key);

    const nowSaved = existingIdx < 0;
    if (!nowSaved) {
      state.savedVocab.splice(existingIdx, 1);
      showToast(`已将 "${term}" 移出生词本`);
    } else {
      state.savedVocab.unshift({
        key,
        songId: song.id,
        songTitle: `${song.vol} ${song.title}`,
        term,
        ipa: btn.dataset.ipa || "",
        pos: btn.dataset.pos || "",
        meaning: btn.dataset.meaning || "",
        example: btn.dataset.example || ""
      });
      showToast(`🔖 已收藏 "${term}"`);
    }

    // Sync ALL matching star buttons across lyric cards & section vocabulary sheets
    el.article.querySelectorAll("[data-star-vocab]").forEach((starEl) => {
      if ((starEl.dataset.term || "").toLowerCase() === term.toLowerCase()) {
        starEl.classList.toggle("is-saved", nowSaved);
        starEl.textContent = nowSaved ? "★" : "☆";
      }
    });

    saveJSON(STORAGE_KEYS.VOCAB, state.savedVocab);
    updateVocabBadges();
    renderVocabDrawer();
  }

  function updateVocabBadges() {
    const count = state.savedVocab.length;
    document.querySelectorAll("[data-vocab-count]").forEach((n) => {
      n.textContent = String(count);
    });
  }

  function renderVocabDrawer() {
    el.vocabListContainer.classList.toggle("vocab-quiz-mode", state.vocabQuizMode);

    if (state.savedVocab.length === 0) {
      el.vocabListContainer.innerHTML = `
        <div class="saved-vocab-empty">
          <p style="font-size:26px;margin:0 0 8px;">📒</p>
          <p>生词本还是空的哦！<br/>在歌词解析里点单词旁的 <strong>☆</strong> 就能收进这里。</p>
        </div>
      `;
      return;
    }

    el.vocabListContainer.innerHTML = state.savedVocab
      .map(
        (item, idx) => `
          <div class="saved-vocab-card">
            <div class="saved-vocab-top">
              <div class="vocab-word-head">
                <span class="vocab-term">${escapeHtml(item.term)}</span>
                ${item.pos ? `<span class="vocab-pos">${escapeHtml(item.pos)}</span>` : ""}
                ${item.ipa ? `<span class="vocab-ipa">${escapeHtml(item.ipa)}</span>` : ""}
              </div>
              <button class="remove-vocab-btn" type="button" data-remove-vocab="${idx}">移除</button>
            </div>
            <p class="vocab-meaning saved-vocab-meaning" data-reveal-meaning>${formatRichText(item.meaning)}</p>
            ${item.example ? `<p class="vocab-example">e.g. ${escapeHtml(item.example)}</p>` : ""}
            <div class="saved-vocab-song">摘自 · ${escapeHtml(item.songTitle)}</div>
          </div>
        `
      )
      .join("");
  }

  function copyVocabToClipboard() {
    if (state.savedVocab.length === 0) {
      showToast("生词本里还没有单词");
      return;
    }
    const text = state.savedVocab
      .map((item) => `- ${item.term} ${item.ipa} (${item.pos})：${item.meaning} [${item.songTitle}]`)
      .join("\n");
    navigator.clipboard?.writeText(text).then(() => showToast("已复制生词表！"));
  }

  function openLightbox(index) {
    const song = getCurrentSong();
    if (!song || !Array.isArray(song.gallery) || !song.gallery[index]) return;
    state.lightboxIndex = index;
    const photo = song.gallery[index];
    el.lightboxImg.src = photo.image;
    el.lightboxImg.alt = photo.title || photo.tag || "";
    el.lightboxTag.textContent = photo.tag || "";
    el.lightboxTitle.textContent = photo.title || "";
    el.lightboxCaption.textContent = photo.caption || "";
    el.lightboxCredit.textContent = photo.credit || "";
    el.photoLightbox.hidden = false;
  }

  function closeLightbox() {
    state.lightboxIndex = -1;
    el.photoLightbox.hidden = true;
  }

  function stepLightbox(delta) {
    const song = getCurrentSong();
    if (!song || !Array.isArray(song.gallery) || song.gallery.length === 0) return;
    const len = song.gallery.length;
    openLightbox((state.lightboxIndex + delta + len) % len);
  }

  function openDrawer(drawer, backdrop) {
    closeDrawers();
    drawer.hidden = false;
    backdrop.hidden = false;
  }

  function closeDrawers() {
    el.archiveDrawer.hidden = true;
    el.archiveDrawerBackdrop.hidden = true;
    el.vocabDrawer.hidden = true;
    el.vocabDrawerBackdrop.hidden = true;
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */
  function bindEvents() {
    el.audio.addEventListener("loadedmetadata", () => {
      state.audioReady = true;
      el.audioMissingTip.hidden = true;
      updateTimeDisplays(el.audio.currentTime || 0);
    });

    el.audio.addEventListener("error", () => {
      if (!state.isDemoMode && !state.objectUrl) {
        state.audioReady = false;
        el.audioMissingTip.hidden = false;
      }
    });

    el.audio.addEventListener("timeupdate", () => {
      if (!state.isDemoMode) onTimeTick(el.audio.currentTime);
    });

    el.audio.addEventListener("ended", () => {
      state.isPlaying = false;
      syncPlayUI();
    });

    // Update floating pill visibility smoothly on scroll
    window.addEventListener("scroll", updateFloatingPill, { passive: true });

    el.desktopPlayBtn.addEventListener("click", togglePlay);
    el.mobilePlayBtn.addEventListener("click", togglePlay);
    el.rewindBtn.addEventListener("click", () => seekTo(getCurrentTime() - 5));
    el.forwardBtn.addEventListener("click", () => seekTo(getCurrentTime() + 5));

    const handleScrub = (e) => seekTo((Number(e.target.value) / 100) * getTotalDuration());
    el.desktopScrubber.addEventListener("input", handleScrub);
    el.mobileScrubber.addEventListener("input", handleScrub);

    el.speedBtn.addEventListener("click", cycleSpeed);
    el.mobileSpeedBtn.addEventListener("click", cycleSpeed);
    el.autoScrollBtn.addEventListener("click", toggleAutoScroll);
    el.hideTransBtn.addEventListener("click", toggleHideTranslations);
    el.mobileHideTransBtn.addEventListener("click", toggleHideTranslations);

    el.localAudioInput.addEventListener("change", handleLocalAudioFile);
    el.swapAudioInput.addEventListener("change", handleLocalAudioFile);
    el.mobileLocalAudioInput.addEventListener("change", handleLocalAudioFile);
    el.demoModeBtn.addEventListener("click", startDemoMode);

    el.openArchiveBtn.addEventListener("click", () => openDrawer(el.archiveDrawer, el.archiveDrawerBackdrop));
    el.closeArchiveBtn.addEventListener("click", closeDrawers);
    el.archiveDrawerBackdrop.addEventListener("click", closeDrawers);

    el.openVocabDesktopBtn.addEventListener("click", () => {
      renderVocabDrawer();
      openDrawer(el.vocabDrawer, el.vocabDrawerBackdrop);
    });
    el.openVocabMobileBtn.addEventListener("click", () => {
      renderVocabDrawer();
      openDrawer(el.vocabDrawer, el.vocabDrawerBackdrop);
    });
    el.closeVocabBtn.addEventListener("click", closeDrawers);
    el.vocabDrawerBackdrop.addEventListener("click", closeDrawers);

    el.vocabQuizToggleBtn.addEventListener("click", () => {
      state.vocabQuizMode = !state.vocabQuizMode;
      el.vocabQuizToggleBtn.classList.toggle("active-warm", state.vocabQuizMode);
      renderVocabDrawer();
    });
    el.copyVocabBtn.addEventListener("click", copyVocabToClipboard);

    el.vocabListContainer.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-vocab]");
      if (removeBtn) {
        const idx = Number(removeBtn.dataset.removeVocab);
        const removed = state.savedVocab[idx];
        state.savedVocab.splice(idx, 1);
        saveJSON(STORAGE_KEYS.VOCAB, state.savedVocab);
        updateVocabBadges();
        renderVocabDrawer();
        if (removed) {
          const song = getCurrentSong();
          if (song && removed.songId === song.id) {
            el.article.querySelectorAll("[data-star-vocab]").forEach((btn) => {
              if ((btn.dataset.term || "").toLowerCase() === removed.term.toLowerCase()) {
                btn.classList.remove("is-saved");
                btn.textContent = "☆";
              }
            });
          }
        }
        return;
      }
      const revealEl = e.target.closest("[data-reveal-meaning]");
      if (revealEl && state.vocabQuizMode) {
        revealEl.classList.toggle("is-revealed");
      }
    });

    el.storyNowPlayingPill.addEventListener("click", () => scrollToStudyZone(true));
    el.closeLightboxBtn.addEventListener("click", closeLightbox);
    el.lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
    el.lightboxNextBtn.addEventListener("click", () => stepLightbox(1));
    el.photoLightbox.addEventListener("click", (e) => {
      if (e.target === el.photoLightbox) closeLightbox();
    });

    el.article.addEventListener("click", (e) => {
      if (e.target.closest("[data-hero-play]")) {
        togglePlay();
        return;
      }
      if (e.target.closest("[data-enter-study]")) {
        scrollToStudyZone(false);
        return;
      }
      if (e.target.closest("[data-toggle-guide]")) {
        toggleStudyGuide();
        return;
      }
      const lightboxBtn = e.target.closest("[data-open-lightbox]");
      if (lightboxBtn) {
        openLightbox(Number(lightboxBtn.dataset.openLightbox));
        return;
      }
      const tabBtn = e.target.closest("[data-story-tab]");
      if (tabBtn) {
        const target = tabBtn.dataset.storyTab;
        el.article.querySelectorAll("[data-story-tab]").forEach((b) => {
          const active = b.dataset.storyTab === target;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        el.article.querySelectorAll("[data-story-panel]").forEach((p) => {
          p.hidden = p.dataset.storyPanel !== target;
        });
        return;
      }
      const jumpBtn = e.target.closest("[data-jump-line]");
      if (jumpBtn) {
        jumpToLine(Number(jumpBtn.dataset.jumpLine));
        return;
      }
      const loopBtn = e.target.closest("[data-loop-line]");
      if (loopBtn) {
        toggleLoopLine(Number(loopBtn.dataset.loopLine));
        return;
      }
      const starBtn = e.target.closest("[data-star-vocab]");
      if (starBtn) {
        toggleStarVocab(starBtn);
        return;
      }
      const secQuizBtn = e.target.closest("[data-toggle-sec-quiz]");
      if (secQuizBtn) {
        const card = secQuizBtn.closest("[data-sec-vocab-card]");
        if (card) {
          const isQuiz = card.classList.toggle("is-quiz");
          secQuizBtn.classList.toggle("is-active", isQuiz);
          secQuizBtn.textContent = isQuiz ? "👀 显示全部释义" : "🙈 遮释义自测";
          if (isQuiz) {
            card.querySelectorAll(".sec-vocab-meaning.is-revealed").forEach((m) => m.classList.remove("is-revealed"));
          }
        }
        return;
      }
      const secRevealEl = e.target.closest("[data-reveal-sec-vocab]");
      if (secRevealEl) {
        const card = secRevealEl.closest("[data-sec-vocab-card]");
        if (card && card.classList.contains("is-quiz")) {
          secRevealEl.classList.toggle("is-revealed");
        }
        return;
      }
      const peekEl = e.target.closest("[data-peek-cn]");
      if (peekEl && state.hideTranslations) {
        peekEl.classList.toggle("is-peeked");
        return;
      }
      if (e.target.closest("[data-toggle-done]")) {
        toggleSongDone();
      }
    });

    const handleArchiveClick = (e) => {
      const songBtn = e.target.closest("[data-select-song]");
      if (!songBtn) return;
      const idx = Number(songBtn.dataset.selectSong);
      if (idx !== state.currentSongIndex && songs[idx]) {
        state.currentSongIndex = idx;
        saveJSON(STORAGE_KEYS.LAST_SONG, songs[idx].id);
        renderSong();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      closeDrawers();
    };
    el.desktopArchiveList.addEventListener("click", handleArchiveClick);
    el.mobileArchiveList.addEventListener("click", handleArchiveClick);

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (!el.photoLightbox.hidden) {
        if (e.code === "Escape") return closeLightbox();
        if (e.code === "ArrowLeft") return stepLightbox(-1);
        if (e.code === "ArrowRight") return stepLightbox(1);
      }
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "Escape") {
        closeDrawers();
      }
    });
  }

  function init() {
    if (songs.length === 0) {
      el.article.innerHTML = `<div class="intro-spread"><p>还没有添加歌曲数据。</p></div>`;
      return;
    }
    const lastSongId = loadJSON(STORAGE_KEYS.LAST_SONG, null);
    if (lastSongId) {
      const found = songs.findIndex((s) => s.id === lastSongId);
      if (found >= 0) state.currentSongIndex = found;
    }
    bindEvents();
    renderSong();
  }

  init();
})();
