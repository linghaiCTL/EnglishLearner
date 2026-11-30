// =========================================================================
// 每周新歌数据模板（复制此文件改名为 vol-02-xxx.js，并在 index.html 底部引入）
// =========================================================================
window.SONG_JOURNAL.push({
  id: "vol-02-song-slug",
  vol: "Vol. 02",
  date: "2026.12.07",
  title: "Song Title",
  artist: "Artist Name",
  album: "Album Name (Year)",
  vinylLabel: "VOL 02",
  duration: 210, // 秒
  audioUrl: "./audio/02-song-slug.mp3",
  coverImage: "", // 可填 "./audio/02-cover.jpg"；留空则显示 coverSvg
  coverSvg: "",
  difficulty: "初-中级友好",
  tags: ["标签一", "标签二"],
  vibeChips: [
    { icon: "⚡", label: "BPM 110 · 氛围关键词" },
    { icon: "🎧", label: "最配场景：散步 / 深夜" }
  ],
  gallery: [
    // 可放入专辑封面、现场照、取景地实景（建议放在 assets/vol-02/ 目录下）
    // {
    //   image: "./assets/vol-02/live.jpg",
    //   position: "center 20%",
    //   tag: "🎤 巡演现场",
    //   title: "照片短标题",
    //   caption: "点击放大后展示的完整图说故事",
    //   credit: "图片来源标注"
    // }
  ],
  overview: {
    paragraphs: [
      "这里写第一段总述（歌曲背景、情绪基调等）。支持 **加粗** 和 `英文强调`。",
      "这里写第二段总述（为什么推荐这首歌来学英语）。"
    ],
    highlights: [
      { tone: "yellow", title: "✨ 核心词汇", body: "一句话概括本期亮点词汇" },
      { tone: "mint", title: "🧩 语法焦点", body: "一句话概括核心语法/句型" },
      { tone: "sky", title: "🌍 文化背景", body: "一句话概括文化常识" }
    ]
  },
  backstage: {
    creation: [
      { badge: "🎹 创作幕后", title: "创作小故事标题", body: "讲述歌曲怎么诞生的故事。" }
    ],
    trivia: [
      { icon: "🍿", title: "彩蛋冷知识标题", body: "好玩的音乐八卦或影视彩蛋。" }
    ],
    missions: [
      { id: "m1", time: 0, label: "🎧 边听边找的第一个小任务" }
    ]
  },
  sections: [
    {
      id: "sec-v1",
      label: "Verse 1",
      cn: "主歌一",
      grammarFocus: {
        intro: "这一节面向初学者的 1–2 个语法小重点：",
        points: [
          {
            rule: "语法点名称",
            formula: "例句结构公式",
            explain: "用大白话讲清楚怎么用、为什么这样用。"
          }
        ]
      }
    },
    { id: "sec-c1", label: "Chorus", cn: "副歌" }
  ],
  lines: [
    {
      id: "l1",
      sectionId: "sec-v1",
      start: 10.0,
      end: 16.0,
      en: "First lyric line goes here",
      highlights: ["First lyric"],
      cn: "第一句歌词的中文翻译",
      vocab: [
        {
          term: "example",
          ipa: "/ɪɡˈzæmpəl/",
          pos: "n.",
          meaning: "释义说明",
          example: "This is an example sentence."
        }
      ],
      grammar: ["语法或地道表达解析。"],
      sound: "连读、弱读或易错发音提示（可选）。",
      culture: {
        tone: "yellow", // yellow | mint | sky
        title: "📌 文化便利贴标题（可选）",
        body: "文化背景或歌曲幕后小故事。"
      }
    }
  ],
  takeaways: [
    "🌟 本期最值得带走的一条总结。"
  ]
});
