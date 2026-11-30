(function () {
  "use strict";

  const songs = Array.isArray(window.SONG_JOURNAL) ? window.SONG_JOURNAL : [];
  let currentSong = songs[0] ? structuredCloneSafe(songs[0]) : null;
  let cursor = 0;
  let objectUrl = null;

  const el = {
    songSelect: document.getElementById("songSelect"),
    audio: document.getElementById("studioAudio"),
    audioInput: document.getElementById("studioAudioInput"),
    playBtn: document.getElementById("studioPlayBtn"),
    backBtn: document.getElementById("studioBackBtn"),
    clock: document.getElementById("studioClock"),
    scrubber: document.getElementById("studioScrubber"),
    tapBtn: document.getElementById("tapStampBtn"),
    resetCursorBtn: document.getElementById("resetCursorBtn"),
    downloadJsBtn: document.getElementById("downloadJsBtn"),
    copyTimestampsBtn: document.getElementById("copyTimestampsBtn"),
    linesContainer: document.getElementById("syncLinesContainer"),
    exportPreview: document.getElementById("exportPreview"),
    toast: document.getElementById("toast")
  };

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2400);
  }

  function fmt(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = (sec % 60).toFixed(1).padStart(4, "0");
    return `${String(m).padStart(2, "0")}:${s}`;
  }

  function recalcEnds() {
    if (!currentSong) return;
    const total = Number.isFinite(el.audio.duration) && el.audio.duration > 0
      ? Number(el.audio.duration.toFixed(1))
      : currentSong.duration || 212;
    currentSong.duration = Math.round(total);

    for (let i = 0; i < currentSong.lines.length; i++) {
      const next = currentSong.lines[i + 1];
      const nextStart = next ? next.start : total;
      currentSong.lines[i].end = Number(Math.max(currentSong.lines[i].start + 1.0, nextStart).toFixed(2));
    }
  }

  function updateExportPreview() {
    if (!currentSong) return;
    recalcEnds();
    const summary = currentSong.lines.map((l, i) => ({
      index: i + 1,
      id: l.id,
      start: l.start,
      end: l.end,
      preview: l.en.split("\n")[0]
    }));
    el.exportPreview.value = JSON.stringify(summary, null, 2);
  }

  function renderLines() {
    if (!currentSong) return;
    el.linesContainer.innerHTML = currentSong.lines
      .map(
        (line, i) => `
          <div class="sync-line-row ${i === cursor ? "is-cursor" : ""}" data-row="${i}">
            <div style="font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);">#${String(i + 1).padStart(2, "0")}</div>
            <div class="sync-time-box">
              <button class="nudge-btn" type="button" data-nudge="${i}" data-delta="-0.2">-0.2</button>
              <strong style="min-width:52px;text-align:center;">${fmt(line.start)}</strong>
              <button class="nudge-btn" type="button" data-nudge="${i}" data-delta="0.2">+0.2</button>
            </div>
            <div class="sync-lyric-preview">${line.en.replace(/</g, "&lt;")}</div>
            <div style="display:flex;gap:6px;">
              <button class="mini-pill-btn" type="button" data-set-cursor="${i}">设为当前</button>
              <button class="mini-pill-btn" type="button" data-preview="${i}">▶ 试听</button>
            </div>
          </div>
        `
      )
      .join("");
    updateExportPreview();
  }

  function stampCurrentCursor() {
    if (!currentSong || cursor >= currentSong.lines.length) {
      showToast("所有句子都已打轴完成！点击右上角下载即可。");
      return;
    }
    const now = Number((el.audio.currentTime || 0).toFixed(2));
    currentSong.lines[cursor].start = now;
    showToast(`已记录第 #${cursor + 1} 句起点：${fmt(now)}`);
    cursor = Math.min(currentSong.lines.length - 1, cursor + 1);
    renderLines();

    const activeRow = el.linesContainer.querySelector(`[data-row="${cursor}"]`);
    if (activeRow) {
      activeRow.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function downloadUpdatedSongJs() {
    if (!currentSong) return;
    recalcEnds();
    const content = `window.SONG_JOURNAL.push(${JSON.stringify(currentSong, null, 2)});\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentSong.id}.js`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`💾 已下载 ${currentSong.id}.js，放回 songs/ 目录替换即可！`);
  }

  function loadSongByIndex(idx) {
    if (!songs[idx]) return;
    currentSong = structuredCloneSafe(songs[idx]);
    cursor = 0;
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    }
    el.audio.src = currentSong.audioUrl;
    el.audio.load();
    renderLines();
  }

  // Populate select
  songs.forEach((s, i) => {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = `${s.vol} · ${s.title} (${s.artist})`;
    el.songSelect.appendChild(opt);
  });

  el.songSelect.addEventListener("change", (e) => loadSongByIndex(Number(e.target.value)));

  el.audioInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);
    el.audio.src = objectUrl;
    el.audio.load();
    showToast(`已载入本地音频：${file.name}`);
  });

  el.playBtn.addEventListener("click", () => {
    if (el.audio.paused) {
      el.audio.play().catch(() => showToast("请先点击「加载本地 MP3」选择音频文件"));
    } else {
      el.audio.pause();
    }
  });

  el.backBtn.addEventListener("click", () => {
    el.audio.currentTime = Math.max(0, (el.audio.currentTime || 0) - 3);
  });

  el.audio.addEventListener("timeupdate", () => {
    const t = el.audio.currentTime || 0;
    const d = el.audio.duration || (currentSong ? currentSong.duration : 212);
    el.clock.textContent = fmt(t);
    el.scrubber.value = d > 0 ? (t / d) * 100 : 0;
  });

  el.scrubber.addEventListener("input", (e) => {
    const d = el.audio.duration || (currentSong ? currentSong.duration : 212);
    el.audio.currentTime = (Number(e.target.value) / 100) * d;
  });

  el.tapBtn.addEventListener("click", stampCurrentCursor);
  el.resetCursorBtn.addEventListener("click", () => {
    cursor = 0;
    renderLines();
    showToast("光标已回到第 1 句");
  });

  el.downloadJsBtn.addEventListener("click", downloadUpdatedSongJs);
  el.copyTimestampsBtn.addEventListener("click", () => {
    navigator.clipboard?.writeText(el.exportPreview.value).then(() => showToast("已复制时间点 JSON"));
  });

  el.linesContainer.addEventListener("click", (e) => {
    const nudgeBtn = e.target.closest("[data-nudge]");
    if (nudgeBtn) {
      const idx = Number(nudgeBtn.dataset.nudge);
      const delta = Number(nudgeBtn.dataset.delta);
      currentSong.lines[idx].start = Number(Math.max(0, currentSong.lines[idx].start + delta).toFixed(2));
      renderLines();
      return;
    }

    const cursorBtn = e.target.closest("[data-set-cursor]");
    if (cursorBtn) {
      cursor = Number(cursorBtn.dataset.setCursor);
      renderLines();
      return;
    }

    const previewBtn = e.target.closest("[data-preview]");
    if (previewBtn) {
      const idx = Number(previewBtn.dataset.preview);
      el.audio.currentTime = currentSong.lines[idx].start;
      el.audio.play().catch(() => showToast("请先加载 MP3 文件"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "s" || e.key === "S") {
      e.preventDefault();
      stampCurrentCursor();
    } else if (e.code === "Space") {
      e.preventDefault();
      if (el.audio.paused) {
        el.audio.play().catch(() => showToast("请先加载 MP3 文件"));
      } else {
        el.audio.pause();
      }
    }
  });

  if (songs.length > 0) {
    loadSongByIndex(0);
  }
})();
