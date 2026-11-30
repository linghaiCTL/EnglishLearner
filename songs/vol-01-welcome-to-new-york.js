window.SONG_JOURNAL.push({
  id: "vol-01-welcome-to-new-york",
  vol: "Vol. 01",
  date: "2026.11.30",
  title: "Welcome to New York",
  artist: "Taylor Swift",
  album: "1989 (2014) / 1989 (Taylor's Version, 2023)",
  vinylLabel: "1989",
  duration: 212.64, // 03:32
  audioUrl: "./audio/01-welcome-to-new-york.mp3",
  coverImage: "./assets/vol-01/cover-1989-tv.jpg", // 真实专辑封面（1989 Taylor's Version）；如留空则显示下方手绘封面
  coverSvg: `
    <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Welcome to New York 手绘拍立得封面">
      <defs>
        <linearGradient id="nycSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1f3247"/>
          <stop offset="52%" stop-color="#4e6e81"/>
          <stop offset="85%" stop-color="#d88c6a"/>
          <stop offset="100%" stop-color="#f2c57c"/>
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="80%" r="45%">
          <stop offset="0%" stop-color="#ffe7a8" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#ffe7a8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="240" height="240" fill="url(#nycSky)"/>
      <rect width="240" height="240" fill="url(#sunGlow)"/>
      <!-- Stars / City Sparkles -->
      <circle cx="42" cy="38" r="1.8" fill="#fff7d6" opacity="0.9"/>
      <circle cx="88" cy="24" r="1.4" fill="#fff7d6" opacity="0.8"/>
      <circle cx="176" cy="42" r="2" fill="#fff7d6" opacity="0.9"/>
      <circle cx="204" cy="28" r="1.2" fill="#fff7d6" opacity="0.7"/>
      <circle cx="136" cy="48" r="1.3" fill="#fff7d6" opacity="0.75"/>
      <!-- Soft Clouds -->
      <ellipse cx="64" cy="76" rx="34" ry="8" fill="#ffffff" opacity="0.14"/>
      <ellipse cx="182" cy="92" rx="42" ry="9" fill="#ffe6c7" opacity="0.18"/>
      <!-- Distant Skyline -->
      <g fill="#2b3d4f" opacity="0.65">
        <rect x="8" y="132" width="24" height="108"/>
        <rect x="44" y="114" width="22" height="126"/>
        <rect x="136" y="118" width="26" height="122"/>
        <rect x="190" y="126" width="30" height="114"/>
      </g>
      <!-- Foreground Manhattan Skyline + Empire State Silhouette -->
      <g fill="#1c2735">
        <rect x="0" y="150" width="32" height="90"/>
        <rect x="28" y="138" width="34" height="102"/>
        <rect x="60" y="156" width="26" height="84"/>
        <!-- Empire State Inspired Spire -->
        <rect x="95" y="96" width="34" height="144"/>
        <rect x="101" y="82" width="22" height="16"/>
        <rect x="107" y="70" width="10" height="14"/>
        <rect x="111" y="50" width="2" height="22"/>
        <rect x="132" y="142" width="32" height="98"/>
        <rect x="162" y="124" width="36" height="116"/>
        <rect x="196" y="148" width="44" height="92"/>
      </g>
      <!-- Warm Glowing Windows -->
      <g fill="#ffd87d">
        <rect x="36" y="148" width="4" height="6" rx="1"/>
        <rect x="46" y="148" width="4" height="6" rx="1"/>
        <rect x="36" y="162" width="4" height="6" rx="1"/>
        <rect x="46" y="176" width="4" height="6" rx="1"/>
        <rect x="102" y="108" width="4" height="6" rx="1"/>
        <rect x="110" y="108" width="4" height="6" rx="1"/>
        <rect x="118" y="108" width="4" height="6" rx="1"/>
        <rect x="102" y="124" width="4" height="6" rx="1"/>
        <rect x="118" y="124" width="4" height="6" rx="1"/>
        <rect x="110" y="140" width="4" height="6" rx="1"/>
        <rect x="102" y="156" width="4" height="6" rx="1"/>
        <rect x="118" y="156" width="4" height="6" rx="1"/>
        <rect x="140" y="154" width="5" height="5" rx="1"/>
        <rect x="150" y="168" width="5" height="5" rx="1"/>
        <rect x="170" y="136" width="4" height="6" rx="1"/>
        <rect x="180" y="136" width="4" height="6" rx="1"/>
        <rect x="170" y="152" width="4" height="6" rx="1"/>
        <rect x="180" y="168" width="4" height="6" rx="1"/>
        <rect x="206" y="162" width="5" height="6" rx="1"/>
        <rect x="218" y="176" width="5" height="6" rx="1"/>
      </g>
      <!-- Golden Street Glow / Taxi Blur -->
      <rect x="0" y="218" width="240" height="22" fill="#141c27"/>
      <rect x="24" y="226" width="38" height="4" rx="2" fill="#f5b841" opacity="0.9"/>
      <rect x="86" y="229" width="26" height="3" rx="1.5" fill="#ff7d5c" opacity="0.85"/>
      <rect x="148" y="225" width="44" height="4" rx="2" fill="#f5b841" opacity="0.9"/>
      <!-- Handwritten-style Stamp Tag -->
      <text x="16" y="26" fill="#fff6e0" font-family="Georgia, serif" font-size="11" font-style="italic" opacity="0.88">NYC · 1989</text>
    </svg>
  `,
  difficulty: "初-中级友好",
  tags: ["合成器流行 Synth-Pop", "纽约城市文化", "重启与自由"],
  vibeChips: [
    { icon: "⚡", label: "BPM 117 · 轻快上头" },
    { icon: "🎹", label: "80s 复古合成器" },
    { icon: "🚇", label: "最配场景：通勤路上 / 抵达新城市" },
    { icon: "💿", label: "2014 原版 & 2023 重录版" }
  ],
  gallery: [
    {
      image: "./assets/vol-01/live-1989-tour.jpg",
      position: "center 18%",
      tag: "🎤 1989 巡演开场现场",
      title: "亮片外套与纽约路灯下的开场曲",
      caption: "2015 年 The 1989 World Tour 现场实拍：Taylor 穿着标志性的银色亮片夹克和宝蓝色短裙，站在复古纽约路灯舞台中央，用《Welcome to New York》点燃全场第一首歌！",
      credit: "Photo via Wikimedia Commons (CC BY-SA 2.0)"
    },
    {
      image: "./assets/vol-01/cover-1989.jpg",
      position: "center center",
      tag: "📷 2014 经典拍立得封面",
      title: "手写 T.S. 1989 的复古美学",
      caption: "2014 年原版《1989》实体专辑里附赠了多套复古拍立得照片与手写歌词。左边旋转唱片用的是 2023 年海鸥蓝天重录版（Taylor's Version），和这张 2014 原版恰好呼应！",
      credit: "1989 (2014) Official Album Art"
    },
    {
      image: "./assets/vol-01/nyc-dusk.jpg",
      position: "center center",
      tag: "🗽 曼哈顿暮色实景",
      title: "“The village is aglow” 的真实光影",
      caption: "航拍视角下的暮色下曼哈顿与东河双桥：太阳刚落下，成千上万扇窗户亮起暖金色灯光，完美还原了歌词里扑面而来的城市脉搏。",
      credit: "Photo via Wikimedia Commons (CC BY-SA 4.0)"
    },
    {
      image: "./assets/vol-01/live-eras-1989.jpg",
      position: "center center",
      tag: "🔥 The Eras Tour 现场",
      title: "十年之后，依然全场沸腾的 1989 篇章",
      caption: "2024 年伦敦温布利球场 The Eras Tour 现场实拍：九万人荧光棒与舞台火光交织，哪怕时隔十年，《1989》时代依然是流行音乐史上最闪耀的篇章之一。",
      credit: "Photo via Wikimedia Commons (CC BY 4.0)"
    }
  ],
  overview: {
    paragraphs: [
      "《Welcome to New York》是 Taylor Swift 第五张专辑《1989》（2014）的开篇曲，也是她音乐生涯真正意义上的「重启键」。2014 年春天，24 岁的 Taylor 告别乡村音乐大本营纳什维尔（Nashville），正式搬到纽约曼哈顿生活，把刚抵达大城市那种既紧张又闪闪发光的兴奋感，全都写进了这首歌里。",
      "作为我们手帐的 **Vol. 01**，你可以先不用急着背单词——点一下上方的「边听边逛故事」，一边听着轻快的 80 年代合成器节拍，一边翻翻巡演现场照、创作幕后和趣味彩蛋，等彻底爱上这首歌的氛围，再往下慢慢品尝每一句里的地道表达！"
    ],
    highlights: [
      {
        tone: "yellow",
        title: "✨ 核心词汇焦点",
        body: "画面感形容词（aglow, ever-changing）与比喻词（kaleidoscope, soundtrack, blind）"
      },
      {
        tone: "mint",
        title: "🧩 高频语法句型",
        body: "现在完成进行时、过去完成时、wouldn't 虚拟语气，以及 Bridge 段超漂亮的排比句"
      },
      {
        tone: "sky",
        title: "🗽 纽约文化切片",
        body: "格林威治村（The Village）、从乡村到流行的转型，以及 2014 年的一句时代宣言"
      }
    ]
  },
  backstage: {
    creation: [
      {
        badge: "🎹 一天诞生的复古 Demo",
        title: "带着手机语音备忘录走进录音室",
        body: "打电话找 **OneRepublic 主唱 Ryan Tedder** 合作时，Taylor 脑海里已经有了旋律雏形和一段手机语音备忘录。她告诉 Tedder，自己想写一首「很有 1980 年代电影质感、属于现代纽约的赞歌」。Tedder 搬出了一台经典的 **Roland Juno-106** 模拟合成器，几小时内就在她面前编出了那段标志性的闪亮前奏。"
      },
      {
        badge: "✨ 留住第一天的鲜活感",
        title: "为什么没选后来更精致的改编版？",
        body: "后来 Tedder 去瑞士巡演时，又在酒店里重新制作了好几个更复杂的编曲版本发给 Taylor。但 Taylor 听完后却坚持用**第一天在录音室即兴录出来的原始 Demo 骨架**——因为里面保留了刚搬进纽约时那种毫无修饰、热乎乎的惊喜感。"
      },
      {
        badge: "🌆 跨越四年的伏笔",
        title: "从《Mean》里的少女梦，到曼哈顿翠贝卡",
        body: "早在 2010 年《Speak Now》专辑的《Mean》里，20 岁的 Taylor 就唱过一句 `Someday I'll be living in a big ol' city`（总有一天我会住进繁华大都市）。四年后，她真的在曼哈顿翠贝卡（Tribeca）安了家，并用这首歌作为《1989》的第一轨，正式告别乡村音乐、开启全球流行时代。"
      }
    ],
    trivia: [
      {
        icon: "🏫",
        title: "被质疑后，她把整首歌的版税全捐了！",
        body: "歌曲刚发布时，有纽约本地媒体调侃“你才刚搬来几个月，凭什么替纽约唱欢迎歌？”。Taylor 在脱口秀《The View》上大方宣布：将《Welcome to New York》的**全部个人收益捐给纽约市公立学校**（首批即捐出 5 万美元），用温柔又飒的方式瞬间圈粉全城。"
      },
      {
        icon: "🗽",
        title: "官方认证的“纽约全球欢迎大使”",
        body: "2014 年 10 月，纽约市官方旅游局（NYC & Company）正式任命 Taylor Swift 为 **Global Welcome Ambassador（全球欢迎大使）**，还拍了一系列趣味小短片教游客怎么地道地说纽约俚语（比如怎么点一份地道 Bagel）。"
      },
      {
        icon: "🐶",
        title: "你一定在动画电影里听过它！",
        body: "2016 年爆火的动画电影 **《爱宠大机密》（The Secret Life of Pets）** 开场，主角小狗 Max 欢快穿梭在曼哈顿街头的画面，配的正是这首《Welcome to New York》——画面和歌词的契合度堪称满分！"
      },
      {
        icon: "💿",
        title: "2014 原版 vs 2023 Taylor's Version 小对比",
        body: "2023 年发行的重录版《1989 (Taylor's Version)》中，33 岁的 Taylor 声线比当年更加醇厚稳定，副歌合成器的层次也更立体开阔。你可以用两版分别放一遍，听听十年间声音里的成长！"
      }
    ],
    missions: [
      {
        id: "m1",
        time: 0,
        label: "🎧 前奏打卡（0:00–0:27）：闭眼听听 Roland Juno-106 合成器层层铺开的 80 年代霓虹感"
      },
      {
        id: "m2",
        time: 91.15,
        label: "👂 捉发音彩蛋（约 1:31）：留意第二段主歌里的 drawer（抽屉）读成 /drɔːr/，完美押韵 floors"
      },
      {
        id: "m3",
        time: 145.26,
        label: "💘 感受 Bridge 排比（约 2:25）：听完三句 Like any ... love，体会把纽约比作恋人的浪漫"
      }
    ]
  },
  sections: [
    {
      id: "sec-v1",
      label: "Verse 1",
      cn: "主歌一 · 初抵灯火街头",
      grammarFocus: {
        intro: "这一节像电影开场镜头，主要用到了 3 个初学者特别实用的基础语法：",
        points: [
          {
            rule: "动词 -ing 开头表画面",
            formula: "Walking through... / Searching for...",
            explain: "把 `动词-ing` 放句首，省掉主语 `I am`，读起来更有“正在街头边走边看”的临场感。"
          },
          {
            rule: "形容词放在 something 后面",
            formula: "something + 形容词（如 something more）",
            explain: "英文里修饰 `something / anything / nothing` 时，修饰词必须放后面，不说 *more something*。"
          },
          {
            rule: "过去完成时 = 过去的过去",
            formula: "had (not) + 过去分词（we hadn't heard before）",
            explain: "前面大家“渴望（wanted）”已经是过去，而“以前从没听过”发生在这之前，所以用 `hadn't heard`。"
          }
        ]
      }
    },
    {
      id: "sec-c1",
      label: "Chorus 1",
      cn: "副歌一 · 欢迎来到纽约",
      grammarFocus: {
        intro: "副歌是整首歌最洗脑、也最容易脱口而出的日常句型：",
        points: [
          {
            rule: "现在完成进行时：一直等到现在",
            formula: "it's been waiting = it has been + 动词-ing",
            explain: "比普通的 `is waiting` 更有温度，强调“从很久以前就开始等，一直等到你今天到来”。"
          },
          {
            rule: "伴着音乐跳舞用 to，不用 with",
            formula: "dance to + 节拍 / 歌曲",
            explain: "中文容易直译成 *dance with the beat*，记住地道固定搭配是 `dance to this beat`。"
          },
          {
            rule: "形容词也可以直接当动词用",
            formula: "they never blind me",
            explain: "`blind` 常见意思是形容词“失明的”，这里直接当动词表示“（强光）刺花双眼 / 让人迷失”。"
          }
        ]
      }
    },
    {
      id: "sec-v2",
      label: "Verse 2",
      cn: "主歌二 · 放下过去，重新开始",
      grammarFocus: {
        intro: "这一节用最简单的一般过去时讲回忆，最后一句是超好用的口语万能句式：",
        points: [
          {
            rule: "讲回忆的万能开头",
            formula: "When we first + 过去式",
            explain: "想分享“我们最初做某事的时候”，直接套用 `When we first dropped our bags...` 或 `When we first met`。"
          },
          {
            rule: "想爱谁就爱谁的自由句型",
            formula: "动词 + who you + 动词（want who you want）",
            explain: "现代英语口语里用 `who` 引导“你想要的那个人”，同结构还可以说 `be who you want to be`（成为你想成为的人）。"
          }
        ]
      }
    },
    { id: "sec-c2", label: "Chorus 2", cn: "副歌二 · 跟着新节拍起舞" },
    {
      id: "sec-br",
      label: "Bridge",
      cn: "桥段 · 纽约就像一场真爱",
      grammarFocus: {
        intro: "全曲最精彩的三连排比！把这 3 个高频口语短语背下来，聊天立刻变地道：",
        points: [
          {
            rule: "让某人一直处于某种状态",
            formula: "keep sb. + 动词-ing（keeps you guessing）",
            explain: "`keep you guessing` 字面是“让你一直猜”，地道意思是“总让你猜不透、充满惊喜”。"
          },
          {
            rule: "把某人逼疯 / 让人抓狂",
            formula: "drive sb. + 形容词（drives you crazy）",
            explain: "除了“开车”，`drive` 加情绪形容词表示“把某人逼到某种情绪”，比如 `drive me crazy`。"
          },
          {
            rule: "含蓄虚拟语气：绝不后悔",
            formula: "wouldn't + 动词原形（wouldn't change anything）",
            explain: "意思是“（哪怕重来一次），我也一点都不想改变”，表达最高级别的认可与热爱。"
          }
        ]
      }
    },
    { id: "sec-out", label: "Final Chorus", cn: "尾声 · 璀璨收尾" }
  ],
  lines: [
    // ================= VERSE 1 =================
    {
      id: "l1",
      sectionId: "sec-v1",
      start: 27.72,
      end: 31.63,
      en: "Walking through a crowd, the village is aglow",
      highlights: ["crowd", "the village", "aglow"],
      cn: "穿过熙攘人群，格林威治村灯火微漾",
      vocab: [
        {
          term: "aglow",
          ipa: "/əˈɡloʊ/",
          pos: "adj.",
          meaning: "泛着暖光的、灯火通明的；也可形容人容光焕发",
          example: "The street was aglow with holiday lights."
        },
        {
          term: "walk through",
          ipa: "/wɔːk θruː/",
          pos: "phr. v.",
          meaning: "穿过（人群/空间）；在职场口语里也常表示“带某人过一遍流程”",
          example: "Let me walk you through the plan."
        }
      ],
      grammar: [
        "句首的 `Walking through a crowd` 是现在分词短语作伴随状语，省略了主语 `I am`，像电影开场镜头一样瞬间把听众拉进第一人称视角。",
        "英语中以 `a-` 开头的一类表语形容词（如 `aglow`, `asleep`, `awake`, `alive`, `afraid`）通常只放在 be 动词后面作表语，而不放在名词前（不说 *an aglow village*，而说 *the village is aglow*）。"
      ],
      sound: "美式口语中 `through a` 会自然连读，中间带出一个轻柔的 /w/ 过渡音，听起来像 `through-wa`；`crowd` 尾音 /d/ 在停顿前收得很轻。",
      culture: {
        tone: "yellow",
        title: "🗽 文化便利贴 · 这里的 \"the village\" 可不是农村！",
        body: "在纽约人口中，**the Village** 特指曼哈顿下城的 **Greenwich Village（格林威治村）**。这里遍布红砖老楼、独立爵士俱乐部、复古咖啡馆和纽约大学（NYU）街区，曾是 Bob Dylan 等民谣歌手的摇篮，也是美剧《老友记》公寓外景所在地。傍晚暖黄色的街灯亮起时，用 `aglow` 形容最贴切不过。"
      }
    },
    {
      id: "l2",
      sectionId: "sec-v1",
      start: 31.63,
      end: 35.71,
      en: "Kaleidoscope of loud heartbeats under coats",
      highlights: ["Kaleidoscope", "heartbeats"],
      cn: "大衣之下，是万花筒般喧嚣跳动的心脏",
      vocab: [
        {
          term: "kaleidoscope",
          ipa: "/kəˈlaɪdəskoʊp/",
          pos: "n.",
          meaning: "万花筒；引申为“千变万化、五光十色的景象或人群”",
          example: "The market was a kaleidoscope of colors and smells."
        },
        {
          term: "heartbeat",
          ipa: "/ˈhɑːrtbiːt/",
          pos: "n.",
          meaning: "心跳；常用来比喻一座城市的“脉搏”",
          example: "I'd move there in a heartbeat!（我一秒都不会犹豫就搬过去！）"
        }
      ],
      grammar: [
        "这句省略了主谓结构 `It's a...`，用纯名词短语堆叠出电影蒙太奇般的意象。`a kaleidoscope of + 复数/抽象名词` 是非常高级的写作加分表达，表示“斑斓交织的……”。",
        "`under coats` 暗示纽约微凉的早春或秋冬街头：外表大家都裹着厚大衣步履匆匆，内里每颗心却都怀揣滚烫的野心与梦想。"
      ],
      sound: "`kaleidoscope` 是四音节词，重音落在第二个音节 `LI` 上：ka-**LAI**-do-scope；`of` 在语流中弱读成很轻的 /əv/。"
    },
    {
      id: "l3",
      sectionId: "sec-v1",
      start: 35.71,
      end: 39.79,
      en: "Everybody here wanted something more",
      highlights: ["Everybody", "something more"],
      cn: "这里的每一个人，都曾渴望得到更多",
      vocab: [
        {
          term: "something more",
          ipa: "/ˈsʌmθɪŋ mɔːr/",
          pos: "phr.",
          meaning: "更多的东西、更广阔的人生可能（不甘平庸）",
          example: "She left her hometown looking for something more."
        }
      ],
      grammar: [
        "不定代词 `something / anything / nothing` 被形容词修饰时，修饰语必须**后置**，所以是 `something more` / `something special`，而不能说 *more something*。",
        "注意这里用的是过去式 `wanted`：指大家在**来到纽约之前**就怀着不甘现状的渴望，所以才汇聚到了这里。"
      ],
      sound: "`wanted` 在美音快读中，中间的 `/nt/` 常发生鼻音弱化，听起来接近 `wan-nid`。"
    },
    {
      id: "l4",
      sectionId: "sec-v1",
      start: 39.79,
      end: 43.28,
      en: "Searching for a sound we hadn't heard before",
      highlights: ["Searching for", "hadn't heard before"],
      cn: "追寻着一种我们从未听过的崭新旋律",
      vocab: [
        {
          term: "search for",
          ipa: "/sɜːrtʃ fɔːr/",
          pos: "phr. v.",
          meaning: "搜寻、苦苦追寻（比 look for 更有“认真探索”的意味）",
          example: "They were searching for a fresh start."
        }
      ],
      grammar: [
        "这里是教科书级的**过去完成时**（`had + 过去分词`）：主句动作 `wanted` 是“过去”，而“以前从未听过”发生在“过去之前”，即**过去的过去**，所以用 `we hadn't heard before`。",
        "`we hadn't heard before` 是省略了关系代词 `that/which` 的定语从句，修饰前面的 `a sound`。"
      ],
      sound: "`for a` 连读为 `fo-ra`；`hadn't heard` 中 `hadn't` 的尾音 `/t/` 在辅音 `/h/` 前会失去爆破（只做口型不发出清脆的 t）。",
      culture: {
        tone: "sky",
        title: "🎹 音乐彩蛋 · 一语双关的 \"a new sound\"",
        body: "这句词不仅是写初来纽约的年轻人，更是 Taylor 本人的宣言：在《1989》之前，她一直被贴着“乡村小天后”的标签。为了寻找「从未听过的声音」，她彻底转向 80 年代复古合成器流行乐（Synth-Pop），《1989》最终也帮她拿下了格莱美年度专辑大奖。"
      }
    },
    {
      id: "l5",
      sectionId: "sec-v1",
      start: 43.28,
      end: 43.98,
      en: "And it said",
      highlights: ["said"],
      cn: "而那个声音仿佛在说——",
      vocab: [
        {
          term: "say",
          ipa: "/seɪ/ (过去式 /sed/)",
          pos: "v.",
          meaning: "说；在英语里，指示牌、歌词、城市的声音都可以作主语用 say",
          example: "The sign says 'No Parking'."
        }
      ],
      grammar: [
        "非常短却极有推动力的过渡句：`it` 指代前一句的 `a sound`（也可以理解为纽约这座城市本身），用拟人手法引出紧接着爆发的副歌！"
      ]
    },

    // ================= CHORUS 1 =================
    {
      id: "l6",
      sectionId: "sec-c1",
      start: 43.98,
      end: 48.01,
      en: "Welcome to New York, it's been waiting for you",
      highlights: ["it's been waiting for"],
      cn: "欢迎来到纽约，这座城市一直在等你",
      vocab: [
        {
          term: "wait for",
          ipa: "/weɪt fɔːr/",
          pos: "phr. v.",
          meaning: "等待某人/某事",
          example: "A whole new chapter is waiting for you."
        }
      ],
      grammar: [
        "`it's been waiting` = `it has been waiting`，这是**现在完成进行时**（`have/has been + doing`）。",
        "为什么不用普通进行时 `it is waiting`？因为 `has been waiting` 强调“从很久以前就开始等，一直等到你今天终于到来”，自带一种宿命感与久别重逢的温暖！"
      ],
      sound: "注意听 `it's been`：美式发音里 `been` 在非重读位置通常读成短元音 `/bɪn/`（类似 bin），而不是长音 `/biːn/`；`waiting` 的 `/t/` 浊化为轻弹音，像 `wai-ding`。"
    },
    {
      id: "l7",
      sectionId: "sec-c1",
      start: 48.01,
      end: 60.91,
      en: "Welcome to New York, welcome to New York\nWelcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York",
      highlights: ["Welcome to New York"],
      cn: "欢迎来到纽约，欢迎来到纽约\n欢迎来到纽约，它一直在等着你\n欢迎来到纽约，欢迎来到纽约",
      vocab: [
        {
          term: "welcome to + 地点",
          ipa: "/ˈwelkəm tuː/",
          pos: "phr.",
          meaning: "欢迎来到……（注意：表示“欢迎回家”时 home 是副词，不加 to，直接说 Welcome home!）",
          example: "Welcome to the club!（欢迎入伙 / 哈哈我也一样！）"
        }
      ],
      grammar: [
        "流行歌副歌经典的 **Hook（记忆钩子）** 结构：通过朗朗上口的重复，把兴奋感推到顶点，跟着节奏大声跟读非常适合练语感！"
      ],
      sound: "`New York` 两个词连起来时，美音的卷舌 `/r/` 非常饱满，且重音在 `York` 上。"
    },
    {
      id: "l8",
      sectionId: "sec-c1",
      start: 60.91,
      end: 69.34,
      en: "It's a new soundtrack, I could dance to this beat, beat\nForevermore",
      highlights: ["soundtrack", "dance to", "Forevermore"],
      cn: "这是人生的全新原声带，我能伴着这节拍起舞\n直到永远",
      vocab: [
        {
          term: "soundtrack",
          ipa: "/ˈsaʊndtræk/",
          pos: "n.",
          meaning: "电影原声带、配乐；常用来浪漫地比喻“人生某阶段的背景音乐”",
          example: "This album was the soundtrack to my college years."
        },
        {
          term: "dance to (a beat / song)",
          ipa: "/dæns tuː/",
          pos: "phr.",
          meaning: "伴着（某节拍/歌曲）跳舞（介词固定用 to，不用 with！）",
          example: "Everyone started dancing to the music."
        },
        {
          term: "forevermore",
          ipa: "/fəˌrevərˈmɔːr/",
          pos: "adv.",
          meaning: "永远地、永恒地（比 forever 更带诗意和复古童话感）",
          example: "They promised to stay friends forevermore."
        }
      ],
      grammar: [
        "`I could dance to this beat` 里的 `could` 并不是过去式，而是用来表达**一种轻松、畅快的可能性或意愿**（“我真能跟着这节奏一直跳下去”），语气比 `can` 更松弛浪漫。",
        "中文常说“跟着音乐跳舞”，容易错译成 *dance with the beat*，记住地道搭配一定是 **`dance to the beat`**！"
      ],
      sound: "`It's a` 连读为 `It-sa`；`beat` 的元音 `/iː/` 饱满且短促有力，配合鼓点重复两次。"
    },
    {
      id: "l9",
      sectionId: "sec-c1",
      start: 69.34,
      end: 76.65,
      en: "The lights are so bright, but they never blind me, me",
      highlights: ["bright", "blind"],
      cn: "这里的霓虹如此耀眼，却从不令我迷失双眼",
      vocab: [
        {
          term: "blind",
          ipa: "/blaɪnd/",
          pos: "v. / adj.",
          meaning: "作动词时意为“使失明；使眼花缭乱、使失去判断力”",
          example: "Don't let success blind you to what really matters."
        }
      ],
      grammar: [
        "这里把形容词 `blind` 用作**及物动词**（`blind sb.`），极具张力：既指纽约时代广场彻夜不灭的巨型霓虹灯，也隐喻名利与繁华——虽然耀眼，但我依然保持清醒、不会迷失自己。"
      ],
      sound: "`lights are` 连读为 `light-sar`；`bright` 和 `blind` 共享双元音 `/aɪ/`，形成顺耳的内部押韵（Assonance）。",
      culture: {
        tone: "mint",
        title: "✨ 文化便利贴 · 不夜城与“不被霓虹迷眼”",
        body: "纽约素有 **\"The City That Never Sleeps\"（不夜城）** 之称。在美国文学和流行文化里（从《了不起的盖茨比》到各种纽约题材电影），纽约的璀璨灯光常常象征着诱惑与迷失。Taylor 这句 `but they never blind me` 给出了一个年轻、自信的现代视角：我拥抱繁华，但我清醒地知道自己是谁。"
      }
    },
    {
      id: "l10",
      sectionId: "sec-c1",
      start: 76.65,
      end: 86.72,
      en: "Welcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York",
      highlights: [],
      cn: "欢迎来到纽约，它一直在等着你\n欢迎来到纽约，欢迎来到纽约",
      isRepeat: true,
      repeatNote: "副歌尾句回归，可以试着开启「遮挡翻译」或「单句循环」，模仿连读与律动跟唱。"
    },

    // ================= VERSE 2 =================
    {
      id: "l11",
      sectionId: "sec-v2",
      start: 86.72,
      end: 91.15,
      en: "When we first dropped our bags on apartment floors",
      highlights: ["dropped our bags", "apartment"],
      cn: "当我们最初把行囊随手丢在公寓地板上时",
      vocab: [
        {
          term: "drop one's bags",
          ipa: "/drɒp/",
          pos: "phr.",
          meaning: "放下行李（比 put down 更有风尘仆仆、如释重负的感觉）",
          example: "Let's drop our bags at the hotel and grab dinner."
        },
        {
          term: "apartment",
          ipa: "/əˈpɑːrtmənt/",
          pos: "n.",
          meaning: "公寓（美式英语常用 apartment，英式英语多用 flat）",
          example: "Renting a studio apartment in Manhattan isn't cheap."
        }
      ],
      grammar: [
        "`When we first + 过去式` 是讲回忆故事的绝佳开头（“当我们最初……的时候”），比如 `When we first met`（当我们初遇时）。",
        "注意 `apartment floors` 用了复数，暗示的不是某一个人，而是千千万万怀揣梦想、拎包入住纽约小公寓的年轻人。"
      ],
      sound: "`dropped our` 中 `dropped` 结尾的 `-ed` 发清音 `/t/`，紧接着和元音开头的 `our` 连读，听起来像 `drop-tour`。"
    },
    {
      id: "l12",
      sectionId: "sec-v2",
      start: 91.15,
      end: 95.29,
      en: "Took our broken hearts, put them in a drawer",
      highlights: ["broken hearts", "drawer"],
      cn: "收起破碎的心，轻轻放进抽屉里",
      vocab: [
        {
          term: "broken heart",
          ipa: "/ˌbroʊkən ˈhɑːrt/",
          pos: "n. phr.",
          meaning: "破碎的心、情伤（也可作形容词 heartbroken“心碎的”）",
          example: "Time heals a broken heart."
        },
        {
          term: "drawer",
          ipa: "/drɔːr/",
          pos: "n.",
          meaning: "抽屉（超容易读错的词！注意它只有一到两个极短音节，美音读 /drɔːr/，和 floor 押韵！）",
          example: "I keep my old postcards in the top drawer."
        }
      ],
      grammar: [
        "这句承接上一句的主语 `we`，连续使用两个简短有力的过去式动词 `Took ... put ...`（注意 `put` 的过去式还是 `put`），画面极其潇洒轻盈：不再沉溺于旧日伤痛，而是像整理房间一样把心事收好，轻装上阵。"
      ],
      sound: "重点练 **`drawer`** 的发音！很多同学会误读成 *draw-er* 两个分开的重音，听 Taylor 怎么唱：它几乎就是 `drɔːr`，和上一句的 `floors` 完美押韵。"
    },
    {
      id: "l13",
      sectionId: "sec-v2",
      start: 95.29,
      end: 98.67,
      en: "Everybody here was someone else before",
      highlights: ["someone else"],
      cn: "这里的每一个人，从前都曾是另一个模样",
      vocab: [
        {
          term: "someone else",
          ipa: "/ˈsʌmwʌn els/",
          pos: "pron.",
          meaning: "另一个人、别的什么人（这里的深层含义是“从前的自己”）",
          example: "Moving abroad made me feel like someone else."
        }
      ],
      grammar: [
        "短短七个词却写尽了大都市的浪漫：`was someone else before` 意思是“来纽约之前，每个人都有过一段截然不同的过去，而来到这里，你拥有了重新定义自己的自由”。",
        "`else` 同样紧跟在不定代词（`someone / anyone / everyone / what / where`）后面，表示“其他的、别的”。"
      ],
      sound: "`someone else` 连读为 `some-wo-nels`，流畅自然。"
    },
    {
      id: "l14",
      sectionId: "sec-v2",
      start: 98.67,
      end: 104.17,
      en: "And you can want who you want\nBoys and boys and girls and girls",
      highlights: ["want who you want"],
      cn: "你可以去爱任何你想爱的人\n无论男孩与男孩，还是女孩与女孩",
      vocab: [
        {
          term: "want sb.",
          ipa: "/wɒnt/",
          pos: "v.",
          meaning: "在情歌语境中不仅指“想要”，更常表示“爱慕、渴望拥有某人”",
          example: "You can love who you want to love."
        }
      ],
      grammar: [
        "`who you want` 是宾语从句，作第一个 `want` 的宾语。传统书面语法有时用 `whom`，但现代美式口语和流行歌词里几乎清一色用 `who`，听起来更真诚自然。",
        "整句结构 `you can + V + who you + V` 是很地道的口语自由表达，例如：`You can be who you want to be.`（你可以成为任何你想成为的人。）"
      ],
      sound: "`and` 在快节奏排比里弱读成极轻的 `/ən/` 或 `/n/`：`Boys 'n' boys 'n' girls 'n' girls`，像鱼和薯条 `fish 'n' chips` 一样！",
      culture: {
        tone: "yellow",
        title: "🏳️‍🌈 文化便利贴 · 2014 年的一句温暖注脚",
        body: "这首歌发行于 **2014 年 10 月**——那时距离美国最高法院正式裁定全美同性婚姻合法化（2015 年 6 月）还有大半年。而且别忘了第一句提到的 **Greenwich Village（格林威治村）**，正是现代 LGBTQ+ 平权运动发源地石墙酒吧（Stonewall Inn）的所在地。对于刚从相对保守的乡村乐坛转型的 Taylor 来说，把这句坦荡写进专辑第一首歌，在当年引发了极大的文化共鸣。"
      }
    },

    // ================= CHORUS 2 =================
    {
      id: "l15",
      sectionId: "sec-c2",
      start: 104.17,
      end: 120.96,
      en: "Welcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York\nWelcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York",
      highlights: ["it's been waiting for you"],
      cn: "欢迎来到纽约，它一直在等着你\n欢迎来到纽约，欢迎来到纽约（×2）",
      isRepeat: true,
      repeatNote: "🔁 副歌重现 · 试着不看歌词，只靠听觉捕捉 `it's been waiting` 的弱读连读。"
    },
    {
      id: "l16",
      sectionId: "sec-c2",
      start: 120.96,
      end: 136.74,
      en: "It's a new soundtrack, I could dance to this beat, beat\nForevermore\nThe lights are so bright, but they never blind me, me",
      highlights: ["soundtrack", "dance to this beat", "blind me"],
      cn: "这是人生的新原声带，我能伴着这节拍起舞，直到永远\n霓虹如此耀眼，却从不让我迷失双眼",
      isRepeat: true,
      repeatNote: "🔁 重点复习：`dance to`（介词用 to）与动词 `blind`（使迷眩）。"
    },
    {
      id: "l17",
      sectionId: "sec-c2",
      start: 136.74,
      end: 145.26,
      en: "Welcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York",
      highlights: [],
      cn: "欢迎来到纽约，它一直在等着你\n欢迎来到纽约，欢迎来到纽约",
      isRepeat: true,
      repeatNote: "🔁 准备好进入全曲文采最出彩的 Bridge 桥段啦！"
    },

    // ================= BRIDGE =================
    {
      id: "l18",
      sectionId: "sec-br",
      start: 145.26,
      end: 149.34,
      en: "Like any great love, it keeps you guessing",
      highlights: ["keeps you guessing"],
      cn: "就像任何一场伟大的爱恋，它总让你猜不透",
      vocab: [
        {
          term: "keep sb. guessing",
          ipa: "/kiːp ˈɡesɪŋ/",
          pos: "idiom",
          meaning: "让某人猜不透、始终充满悬念与惊喜（超地道口语习语！）",
          example: "That TV show really knows how to keep you guessing."
        }
      ],
      grammar: [
        "`keep + 宾语 + doing` 表示“使某人一直处于某种状态/动作中”，比如 `Sorry to keep you waiting`（抱歉让你久等了）。",
        "这里的 `it` 指纽约，整段 Bridge 把“爱上一座城市”比作“谈一场轰轰烈烈的恋爱”，构成了极其工整的 `Like any ... love` 三连排比！"
      ],
      sound: "`keeps you` 在自然口语中容易发生同化连读，听起来略微接近 `keep-syou`。"
    },
    {
      id: "l19",
      sectionId: "sec-br",
      start: 149.34,
      end: 153.39,
      en: "Like any real love, it's ever-changing",
      highlights: ["ever-changing"],
      cn: "就像任何一场真实的爱恋，它永远在变化流转",
      vocab: [
        {
          term: "ever-changing",
          ipa: "/ˌevər ˈtʃeɪndʒɪŋ/",
          pos: "adj.",
          meaning: "瞬息万变的、不断演变更新的",
          example: "We live in an ever-changing digital world."
        }
      ],
      grammar: [
        "`ever- + 现在分词` 是非常优雅的复合形容词构词法！举一反三：`ever-growing`（不断增长的）、`ever-lasting`（永恒的）、`ever-smiling`（总是面带微笑的）。用在英文写作和口语里非常加分！"
      ],
      sound: "`ever-changing` 的主重音落在 `chang` 上。"
    },
    {
      id: "l20",
      sectionId: "sec-br",
      start: 153.39,
      end: 157.29,
      en: "Like any true love, it drives you crazy",
      highlights: ["drives you crazy"],
      cn: "就像任何一场刻骨的真爱，它能把你逼疯",
      vocab: [
        {
          term: "drive sb. crazy / mad / nuts",
          ipa: "/draɪv ˈkreɪzi/",
          pos: "idiom",
          meaning: "把某人逼疯、让某人抓狂（也可带点宠溺地指“让人欲罢不能”）",
          example: "The traffic in rush hour drives me crazy."
        }
      ],
      grammar: [
        "`drive + sb. + adj.` 表示“把某人推向某种极端情绪状态”，除了 `crazy`，日常还常说 `drive me insane`（让我抓狂）或 `drive me up the wall`（气得我快爬墙了）。"
      ],
      sound: "`drives you` 连读时 `/z/` + `/j/` 常融合成柔和的 `/ʒ/` 音，听起来接近 `drive-zhoo`。"
    },
    {
      id: "l21",
      sectionId: "sec-br",
      start: 157.29,
      end: 165.51,
      en: "But you know you wouldn't change anything, anything, anything",
      highlights: ["wouldn't change anything"],
      cn: "但你心里明白，你一点儿也不想改变它",
      vocab: [
        {
          term: "wouldn't change a thing / anything",
          ipa: "/ˈwʊdnt tʃeɪndʒ/",
          pos: "phr.",
          meaning: "哪怕重来一次也什么都不愿改变（最高级别的深情认可！）",
          example: "It was a chaotic trip, but I wouldn't change a thing."
        }
      ],
      grammar: [
        "这里的 `wouldn't` 是含蓄**虚拟语气**：言下之意是“（就算给你机会重新选择 / 就算它有种种缺点），你也不会改变任何一点”。",
        "日常聊天里想表达“虽然辛苦/不完美，但我完全不后悔”，直接套用 **`I wouldn't change a thing`**，地道指数拉满！"
      ],
      sound: "`wouldn't` 的 `/t/` 同样不爆破，轻轻衔接 `change`；连唱三遍 `anything` 时情绪层层拔高，把悬念瞬间推回最后一次副歌！",
      culture: {
        tone: "sky",
        title: "💛 文化便利贴 · 纽约客的“爱恨交织情结”",
        body: "真正的纽约客最喜欢吐槽纽约：高昂的房租、喧闹的地铁、闷热的夏天和永不停歇的鸣笛声（`it drives you crazy`）。但当你问他们愿不愿意搬走时，十个里有九个会耸耸肩说 `I wouldn't change a thing`。这座城市的不确定与鲜活感，正是它让人上瘾的原因。"
      }
    },

    // ================= FINAL CHORUS & OUTRO =================
    {
      id: "l22",
      sectionId: "sec-out",
      start: 165.51,
      end: 182.25,
      en: "Welcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York\nWelcome to New York, it's been waiting for you\nWelcome to New York, welcome to New York",
      highlights: ["Welcome to New York"],
      cn: "欢迎来到纽约，它一直在等着你\n欢迎来到纽约，欢迎来到纽约（×2）",
      isRepeat: true,
      repeatNote: "🎉 最后一次大副歌！伴着满格的 80 年代合成器音墙，试着完整跟唱一遍吧。"
    },
    {
      id: "l23",
      sectionId: "sec-out",
      start: 182.25,
      end: 212.64,
      en: "It's a new soundtrack, I could dance to this beat\nThe lights are so bright, but they never blind me\nWelcome to New York! (New York!)",
      highlights: ["soundtrack", "never blind me"],
      cn: "这是人生的全新原声带，我能伴着这节拍起舞\n霓虹如此耀眼，却从不令我迷失双眼\n欢迎来到纽约！",
      isRepeat: true,
      repeatNote: "✨ 尾声收束在明快的和声里——恭喜你听完了第一期手帐！"
    }
  ],
  takeaways: [
    "🌟 **三个最值得立刻用起来的口语表达**：`keep sb. guessing`（让你猜不透）、`drive sb. crazy`（把人逼疯）、`I wouldn't change a thing`（我一点儿也不后悔/不愿改变）。",
    "🌟 **两个容易踩坑的细节**：伴着音乐跳舞是 `dance to the beat`（不是 with）；抽屉 `drawer` 读 `/drɔːr/`，和 `floor` 押韵。",
    "🌟 **一个语法高光**：`it's been waiting for you`（现在完成进行时）自带“从过去一直等到此刻”的温柔温度。"
  ]
});
