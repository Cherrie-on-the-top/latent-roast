/* Latent Roast · 全站内容数据
 * 每天更新：在 daily 数组末尾追加一条课程（字段见 README.md）。配图放到 images/YYYY-MM-DD.png。
 * 课程总表在 Notion「Morning Gradient · Lessons」。这里只放已推送 / 当天要推的课。
 * 冲煮记录：更新 brews / recipe。其他页面不用改。
 * 所有文字都要遵循 ROUTINE.md 里的写作规则和术语表。
 * 注意：这是 JS 文件。最外层是 window.LR_DATA = {...}。
 */
window.LR_DATA = {
  "meta": {
    "title": "Latent Roast",
    "subtitle": "豪力的咖啡数据实验室",
    "updated": "2027-01-02",
    "location": "纽约 · 海拔 0 ft"
  },
  "curriculum": {
    "levels": [
      "入门",
      "进阶",
      "深入"
    ],
    "perCell": 2,
    "branches": [
      {
        "code": "EX",
        "name": "萃取原理",
        "desc": "酸苦甜从哪来、萃取率、浓度、通道"
      },
      {
        "code": "GR",
        "name": "研磨",
        "desc": "粒径、细粉、流速、刻度地图"
      },
      {
        "code": "WA",
        "name": "水",
        "desc": "水质、矿物质、纽约自来水"
      },
      {
        "code": "RT",
        "name": "比例与温度",
        "desc": "粉水比、水温"
      },
      {
        "code": "PO",
        "name": "注水",
        "desc": "闷蒸、分段、搅拌、流速"
      },
      {
        "code": "FD",
        "name": "滤杯与滤纸",
        "desc": "锥形 / 平底、滤纸、流速"
      },
      {
        "code": "OR",
        "name": "产区",
        "desc": "国家、海拔、风土"
      },
      {
        "code": "PR",
        "name": "处理法",
        "desc": "水洗、日晒、蜜处理、厌氧"
      },
      {
        "code": "VA",
        "name": "豆种",
        "desc": "阿拉比卡、铁皮卡、波旁、瑰夏"
      },
      {
        "code": "RO",
        "name": "烘焙与养豆",
        "desc": "烘焙度、排气、赏味期、储存"
      },
      {
        "code": "TA",
        "name": "品鉴与风味",
        "desc": "好酸坏酸、风味轮、杯测"
      },
      {
        "code": "MA",
        "name": "器具维护",
        "desc": "清洁、除垢、磨豆机保养"
      },
      {
        "code": "IN",
        "name": "行业与文化",
        "desc": "烘焙商、咖啡馆、纽约咖啡地图"
      }
    ],
    "next": null,
    "notion": "https://app.notion.com/p/5c1900b451aa49ecaa3bda352243a425"
  },
  "daily": [
    {
      "date": "2026-10-03",
      "code": "EX1",
      "branch": "萃取原理",
      "level": "入门",
      "lesson_no": 1,
      "title": "偏酸 = 萃取不足？",
      "summary": "偏酸、单薄、尾韵短，总时间也偏短（约 2:30）。这些信号说明，问题很可能是萃取不足。水还没带出足够的可溶物，就已经流走了。第一步：只调细研磨，让总时间回到 3:00 左右。",
      "body": "**萃取率**是咖啡粉溶进杯子里的比例。UC Davis 团队在 SCA 发表了一项研究。研究发现：萃取率越低，酸感越强。苦味和焦木味则随浓度和萃取率一起上升。所以，“偏酸 + 单薄 + 2:30 就滴完”指向萃取不足。\n\n常听到一个说法：“酸先出，甜随后，苦最后。”这个说法好记。但 Coffee ad Astra 的作者自己提醒：“快溶物偏酸”的证据还不充分。更稳的说法是：萃取太少时，杯里只有一部分风味，整体失衡。\n\n注意两个容易犯的错误：\n- 同一研究还发现：**浓度越高，酸感也越强**。30 g 粉 : 350 g 水（粉水比约 1:11.7）偏浓。以后单独测试这个变量。\n- 如果**又酸又苦**，原因可能是萃取不均（通道效应）。这时继续调细，结果反而更糟。",
      "takeaways": [
        "萃取率低，酸感就强。总时间短是佐证。",
        "先只调研磨。一次只改一个变量。",
        "又酸又苦时，先检查萃取均匀度。不要一直调细。"
      ],
      "try_today": "1. 把 S3 从 7.0 调细到 6.6（4 格）。\n2. 其他参数不变：30 g / 350 g / 93 °C / 同样的 4 段注水。\n3. 记下总时间（目标 **3:00–3:15**）。\n4. 尝一尝：酸感有没有变圆？",
      "sources": [
        {
          "label": "SCA · Towards a New Brewing Chart（UC Davis，25 Issue 13）",
          "url": "https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",
          "reliability": "高 · 同行评审研究的作者科普版"
        },
        {
          "label": "Coffee ad Astra · The Dynamics of Coffee Extraction",
          "url": "https://coffeeadastra.com/2019/01/29/the-dynamics-of-coffee-extraction/",
          "reliability": "中高 · 物理学家的模型，作者注明部分为推测"
        },
        {
          "label": "BeanBench · Why Is My Coffee Sour?",
          "url": "https://beanbench.coffee/learn/sour-coffee-under-extracted-pour-over/",
          "reliability": "中 · 科普汇总，附文献引用"
        }
      ],
      "illustration_prompt": "Hand-drawn comic illustration, ink lines, soft green and cream watercolor, sketchbook paper texture, morning light, gentle humor. Left: a frowning ceramic cone pour-over dripper over a glass server, a lemon beside it, a small stopwatch reading 2:30. Right: a smiling green hand grinder whose top dial is turned finer by a finger, small arrow 7.0 → 6.6. No other text. Leave clear space at top-left and top-center for 1–2 speech bubbles (bubbles are overlaid by the site).",
      "image": "images/2026-10-03.png",
      "tag": "",
      "image_alt": "左边：一个皱着眉的陶瓷滤杯，旁边放着柠檬。右边：一台微笑的手摇磨豆机，一根手指正在把刻度调细。",
      "bubbles": [
        {
          "text": "嘶……好酸。\n才 **2:30** 就滴完了",
          "x": 3,
          "y": 1,
          "tail": "left"
        },
        {
          "text": "调细 4 格！\n**7.0 → 6.6**",
          "x": 50,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "溶出顺序（常见说法，大致）",
        "steps": [
          {
            "label": "酸",
            "color": "#D9BE55"
          },
          {
            "label": "甜 · 醇厚度",
            "color": "#9CAF94"
          },
          {
            "label": "苦 · 涩",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "7.0 → 6.6",
      "illustration_note": "配图沿用方向 A 的插画（用户选中的参考手绘 morning-gradient-design/assets/ref-full.jpg），气泡由网页叠加"
    },
    {
      "date": "2026-10-04",
      "code": "TA1",
      "branch": "品鉴与风味",
      "level": "入门",
      "lesson_no": 2,
      "title": "好酸 vs 坏酸",
      "summary": "品鉴桌上，「酸」常被当成贬义词。其实分两种：酸质是有结构、会收进甜感的明亮感；偏酸是尖、薄、空，像没甜感撑着的柠檬汁。第 2 杯热时酸感仍明显但入口顺了——今天练的，就是用舌头把这两种酸分开。",
      "body": "**酸质**是精品咖啡里的好词：明亮、有果味、有结构，像熟苹果的清脆。**偏酸**才是缺陷：尖、薄、空，在舌头两侧拉扯，咽下后没有甜感接住。\n\n怎么分？问三句：这酸有没有甜感垫底？口感是圆还是薄？尾韵是收进柔和，还是留下空、尖的边？\n\nUC Davis 在 SCA 的研究写得很清楚：同一豆，冲煮参数不同时，**sour taste（酸感）变化最大**。高浓度（TDS）+ 低萃取率（PE）→ 酸感最强；低浓度 + 高萃取率 → 酸感最弱。所以「这豆太酸」常常其实是「这杯冲少了」。\n\n结合你的杯：第 1 杯约 2:30，尖、薄——偏酸，萃取不足。第 2 杯热时酸感仍在，但入口顺了、咽下不回酸——调细到 6.6 在往对的方向走。Giant Steps 是深烘拼配，目标不是明亮酸质，而是低酸、丝滑、柔和。今天冲第 3 杯时，判断剩下的酸是还没萃够的**偏酸**，还是被甜和醇厚度托住的一点点提亮。",
      "takeaways": [
        "酸质 ≠ 偏酸。有甜、有结构的是酸质；尖、薄、空的是偏酸。",
        "UC Davis：酸感在高浓度、低萃取时最强。冲煮能大幅改酸感。",
        "你要低酸柔和杯。今天用舌头诊断，不改研磨，只把总时间测准。"
      ],
      "try_today": "1. 冲第 3 杯：S3 6.6 / 30 g / 350 g / 93 °C。先按 Timer，严格按注水表开始时刻注水。\n2. 热着小口尝：酸是「尖、薄、空」，还是「圆、有果味、咽下后不硌」？\n3. 记下总时间（目标 **3:00–3:15**）。一次只改计时，不改研磨。",
      "sources": [
        {
          "label": "SCA · Manipulating and Measuring a Key Attribute in Drip Brew Coffee（UC Davis，25 Issue 15）",
          "url": "https://sca.coffee/sca-news/25/issue-15/manipulating-and-measuring-a-key-attribute-in-drip-brew-coffee-zwlhz",
          "reliability": "高 · 同行评审研究的作者科普版"
        },
        {
          "label": "SCA · Towards a New Brewing Chart（UC Davis，25 Issue 13）",
          "url": "https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",
          "reliability": "高 · 感官实验，sourness 随 TDS↑ PE↓ 上升"
        },
        {
          "label": "Cascara · Bright vs sour",
          "url": "https://cascara.cafe/guide/coffee-acidity-explained",
          "reliability": "中 · 科普，区分 brightness 与 sourness"
        }
      ],
      "illustration_prompt": "Hand-drawn comic illustration, ink lines, soft green and cream watercolor, sketchbook paper texture, morning light, gentle humor. Left: frowning ceramic pour-over dripper with a lemon (harsh sour). Right: smiling dripper and cup with a glowing ripe citrus (pleasant brightness). No text in the image. Leave clear space at top-left and top-center for speech bubbles.",
      "image": "images/2026-10-04.png",
      "tag": "",
      "image_alt": "左边：皱眉的滤杯旁边放着柠檬。右边：微笑的滤杯和杯子，旁边是发光的熟柑橘。",
      "bubbles": [
        {
          "text": "这酸……是好酸\n还是坏酸？",
          "x": 3,
          "y": 1,
          "tail": "left"
        },
        {
          "text": "有甜垫底 → **酸质**\n尖薄空 → **偏酸**",
          "x": 52,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "酸的两端（品鉴用）",
        "steps": [
          {
            "label": "偏酸 · 尖薄",
            "color": "#D9BE55"
          },
          {
            "label": "酸质 · 有甜",
            "color": "#9CAF94"
          },
          {
            "label": "低酸 · 柔和",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "尝：尖还是圆？",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-05",
      "code": "GR1",
      "branch": "研磨",
      "level": "入门",
      "lesson_no": 3,
      "title": "研磨粗细与流速",
      "summary": "研磨粗细同时拧着两件事：咖啡床让水走多快（流速），和每克粉露出多少表面让水去溶解。调细，水走得慢、接触久、表面也多——两股力都把萃取往上推。所以总时间是研磨的读数，但前提是注水节奏固定、计时器真的在走。",
      "body": "**机制一：流速。** 手冲是渗滤：水在重力下穿过一层咖啡床。Barista Hustle 用达西定律（Darcy's Law）解释：流速取决于这层床的“透水性”（hydraulic conductivity）。粗粉之间缝隙大，像水泼在一堆砖上，一下就穿过去；细粉缝隙小，像泼在沙堡上，水得慢慢渗。粉床越深，水走的路越长，也越慢。\n\n**机制二：表面积。** Coffee ad Astra 讲得很透：单看一颗粒子，粗细不影响表面那层细胞的萃取速度；但同样 30 g 粉，磨得越细，总表面积越大，整体溶出就越快。粗颗粒里面还有很多深层细胞，水几乎够不着，萃取更不均匀，也相当于“白放了一部分粉”。\n\n**两股力同向。** 调细 = 接触时间变长 + 可溶表面变多，萃取率（EY）一起往上走。调粗则两者一起往下。这就是为什么刻度 7.0 那杯 2:30 就滴完，喝起来偏酸、单薄。\n\n**结合你的杯：** 6.6 那杯总时间约 3:45，但那是估计——没按 Timer、注水也慢。总时间同时受研磨和注水节奏影响；只有注水表固定，总时间才能当研磨的读数用。所以今天还是不动刻度，先拿到一个真实的总时间。",
      "takeaways": [
        "调细：水走得慢 + 表面积变大，两股力都让萃取变多；调粗则相反。",
        "总时间是研磨的读数，但只有注水节奏固定、Timer 真的在走时才准。",
        "S3 每次只动 2–4 格，一次只改一个变量。"
      ],
      "try_today": "1. 冲 Giant Steps：S3 6.6 / 30 g / 350 g / 93 °C，刻度不动。\n2. 先按秤上的 Timer 键，看到读数在走，再开始闷蒸。\n3. 按注水表的开始时刻注水（计时器读数，从按下 Timer 开始累计）：0:00 / 0:40 / 1:10 / 1:40。\n4. 滴滤结束时记下计时器读数，这就是总时间（目标 **3:00–3:15**）。\n5. 看滴滤：最后是均匀地滴，还是快结束时明显变慢、水积在粉面上？",
      "sources": [
        {
          "label": "Barista Hustle · P 3.01 Flow（Grind and Flow）",
          "url": "https://www.baristahustle.com/lesson/p-3-01-flow/",
          "reliability": "中高 · 专业咖啡教育课程，用达西定律解释粉床与流速"
        },
        {
          "label": "Coffee ad Astra · The Dynamics of Coffee Extraction",
          "url": "https://coffeeadastra.com/2019/01/29/the-dynamics-of-coffee-extraction/",
          "reliability": "中高 · 天体物理学家的萃取模型；作者注明模型未经实测验证"
        }
      ],
      "illustration_prompt": "Hand-drawn comic illustration, ink lines, soft sage-green and cream watercolor, sketchbook paper texture (#F4EEE1), gentle humor. Center: a cute slim hand grinder with a face holding a magnifying glass. Left: a ceramic dripper with coarse grounds, water rushing straight through, dripper dizzy and sweaty. Right: a dripper with finer grounds, water trickling evenly into a glass carafe, dripper calm and content. No text. Leave space at top-left and top-center for speech bubbles.",
      "image": "images/2026-10-05.png",
      "tag": "",
      "image_alt": "中间是拿着放大镜的手摇磨豆机。左边粗粉的滤杯被水一冲而过，满头大汗；右边细一点的粉，水慢慢均匀滴下，滤杯很淡定。",
      "bubbles": [
        {
          "text": "水一下就冲过去了……\n难怪偏酸、单薄",
          "x": 3,
          "y": 1,
          "tail": "left"
        },
        {
          "text": "调细 → 水走得慢\n表面多 → **萃取变多**",
          "x": 52,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "研磨粗细 → 流速 → 味道",
        "steps": [
          {
            "label": "粗 · 快 · 偏酸",
            "color": "#D9BE55"
          },
          {
            "label": "适中 · 3:00–3:15",
            "color": "#9CAF94"
          },
          {
            "label": "细 · 慢 · 偏苦",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "先按 Timer",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-06",
      "code": "RO2",
      "branch": "烘焙与养豆",
      "level": "入门",
      "lesson_no": 4,
      "title": "深烘豆的养豆期",
      "summary": "养豆其实是两条线在同时走：豆子里的 CO₂ 慢慢排出，香气也在慢慢散失、氧化。烘得越深，细胞结构越脆、越多孔，两条线都走得越快——所以深烘豆需要的养豆最短，香气退得也最早。Giant Steps 今天养豆第 20 天，没坏，但现在要做的是保住剩下的香气。",
      "body": "**机制一：排气。** 烘焙会在豆子里生成大量 CO₂。太新鲜的豆子，气体会挡在水和粉之间，让萃取不稳定。但 Scott Rao 指出：手冲时，粉一打湿，气体就直接逸散到空气里，不像意式那样在粉饼里形成背压。所以手冲本来就比意式更不需要长时间养豆。\n\n**机制二：细胞结构。** Rao 的观察是：烘得越浅，细胞壁越结实、越不多孔，越需要多养几天才到风味高峰；滚筒烘焙的传导热会削弱豆子外层细胞，让豆子更多孔，也更不需要养。深烘走得更远：结构更脆，气体和香气都散得快。他说深烘出油的豆他最多养一天，几天后可能就有一点哈喇味（这是他的个人经验，不是实验数据）。\n\n**机制三：保存。** Rao 还说：保存条件决定老化速度。真空冷冻几乎让时间停下，温暖环境会加速劣化。Blue Bottle 官方说法是：高阻隔袋加单向排气阀，未开封最多 100 天；开封后建议 14 天内喝完。\n\n**结合你的杯：** 10/3 那杯，整豆、研磨后、入杯的香气都弱，像普通热美式。这和“深烘 + 养豆第 17 天，挥发性香气已经散掉一部分”对得上——不是你冲错了，是豆子的时钟。所以香气弱不要靠研磨去“补”：研磨改的是萃取，补不回已经散掉的香气。剩下约 280 g，按你 10/2 第一次冲时开封算，10/16 前喝完最好。",
      "takeaways": [
        "养豆是两条线：CO₂ 往外排（太新鲜萃取不稳），香气同时在散失、氧化；烘得越深，两条线走得越快。",
        "手冲比意式更不需要长时间养豆：粉打湿时气体直接逸散，不形成背压。",
        "香气弱是豆子的时钟，不是研磨问题。挤出空气、封紧、放阴凉柜子（别放冰箱），开封 14 天内喝完。"
      ],
      "try_today": "1. 冲第 3 杯：S3 6.6 / 30 g / 350 g / 93 °C，刻度不动。先按秤上的 Timer 键。\n2. 按注水表的开始时刻注水（计时器读数，从按下 Timer 开始累计）：0:00 / 0:40 / 1:10 / 1:40。\n3. 闷蒸时看粉面：鼓起多高、冒泡多不多？这是养豆第 20 天的排气读数，记一句。\n4. 开袋先闻 3 秒整豆，磨完再闻一次，和 10/3 比：更弱，还是差不多？\n5. 滴滤结束时记下计时器读数（总时间，目标 **3:00–3:15**）。冲完把袋里空气挤出、封紧，放回阴凉柜子。",
      "sources": [
        {
          "label": "Scott Rao · Resting Roasts: Is Fresher Better?（2023-05-29）",
          "url": "https://www.scottrao.com/blog/restingbeans",
          "reliability": "中高 · 资深烘焙顾问的实践经验；作者自己说没人确切知道养豆期间具体改变了什么"
        },
        {
          "label": "Blue Bottle · How long does your coffee stay fresh?",
          "url": "https://support.bluebottlecoffee.com/hc/en-us/articles/12753763630875-How-long-does-your-coffee-stay-fresh",
          "reliability": "中高 · 你这袋豆的烘焙商官方说法；带一点营销口吻"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic illustration, black ink lines with soft sage-green and warm cream watercolor on cream paper texture, gentle humor. Three cute coffee bean bags with faces on a wooden kitchen shelf: left bag puffy and excited, middle bag relaxed and happy with aroma swirls, right bag sleepy and slightly wrinkled with only a faint wisp of aroma. Lower right: a ceramic pour-over dripper and a glass carafe with faces look up at the bags. Empty paper at top-left and top-center. No text.",
      "image": "images/2026-10-06.png",
      "tag": "",
      "image_alt": "木架上三袋有表情的咖啡豆：左边刚烘好、鼓鼓的很兴奋；中间放松地飘着香气；右边有点皱、犯困，香气只剩一缕。下方的滤杯和分享壶抬头看着它们。",
      "bubbles": [
        {
          "text": "第 20 天……\n香气在往外跑",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "挤出空气、封紧、避热\n**14 天内喝完**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "养豆天数 → 排气 → 香气",
        "steps": [
          {
            "label": "刚烘好 · 气多 · 萃取不稳",
            "color": "#D9BE55"
          },
          {
            "label": "气散了 · 香气还在",
            "color": "#9CAF94"
          },
          {
            "label": "第 20 天 · 香气渐散",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "看闷蒸鼓多高",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-09",
      "code": "RT2",
      "branch": "比例与温度",
      "level": "入门",
      "lesson_no": 5,
      "title": "水温怎么选",
      "summary": "水温是萃取的油门：越热，溶出越快，也越容易把后段的苦和涩一起带出来。深烘豆多孔、好溶，所以通常用比浅烘低一点的水温；但降太多，杯子会单薄、偏酸。你那杯 93 °C 热时偏酸、放凉发苦，先别急着动水温，因为总时间还没测准。",
      "body": "**机制一：温度是油门。** 水越热，可溶物溶出越快。温度主要改变“出多快、出多深”。推得越深，后段的苦和涩越容易进杯；推得不够，杯里只剩先出来的酸，单薄、偏酸。\n\n**机制二：深烘豆好溶。** 烘得越深，豆子越多孔。Barista Hustle 的 UX 文章提到，深烘颗粒的密度更低、孔隙更多。好溶就意味着同样的水温更容易推过头。Coffee ad Astra 的作者写道：深烘豆用沸水容易发苦、有焦烤味，这时调低壶温会好很多（这是他的个人经验，写的是爱乐压）。\n\n**机制三：壶上的数字不是粉床的温度。** 在 Barista Hustle 的浸泡实验里，93 °C 的水倒进没预热的容器，搅进粉后马上量到 87 °C，第 4 分钟是 83 °C。那不是手冲滤杯，但方向一样：水一落到粉上就开始降温。所以从 93 °C 降到 91 °C 是真实的变化，但不是剧变。\n\n**机制四：先定配方，再动温度。** Scott Rao 的建议：同一烘焙度的豆子，把水温、粉重、粉水比定下来，只用研磨把总时间调进目标范围。只有在萃取做得好、仍尝到缺陷味的时候，才试更低的水温。\n\n**结合你的杯：** 10/3 那杯 93 °C，热的时候偏酸，放凉后苦味浮出来。按 Rao 的顺序，现在还不能说是水温的问题：那杯总时间约 3:45 是估计值，没按 Timer。而降水温会让萃取变慢，对一杯本来就偏酸的咖啡，可能更酸。你偏爱低酸、丝滑、柔和，所以今天保持 93 °C，先拿到真实总时间。如果总时间落在 3:00–3:15、热的时候不再偏酸、放凉后仍苦，下一杯才降到 **91 °C**，只改这一个变量。",
      "takeaways": [
        "水温是萃取的油门：越热越快，越容易把苦和涩带出来；太低则单薄、偏酸。",
        "深烘豆多孔好溶，通常比浅烘用更低的水温。壶上的读数也高于粉床的实际温度。",
        "一次只改一个变量：先用研磨把总时间调准；萃取做好了还发苦，再降水温。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。先按秤上的 Timer 键。\n2. 下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。0:00 开始闷蒸，注到 60 g。\n3. 0:40 开始第 2 段，注到 150 g。\n4. 1:10 开始第 3 段，注到 250 g。\n5. 1:40 开始第 4 段，注到 350 g。滴滤结束时记下总时间（目标 **3:00–3:15**）。\n6. 趁热喝一口。留约 30 g 放 20 分钟再喝一口，看苦味有没有浮出来。这一口决定下一杯要不要降到 91 °C。",
      "sources": [
        {
          "label": "Scott Rao · How to approach brewing different coffees（2024-02-26）",
          "url": "https://www.scottrao.com/blog/2024/2/26/how-to-approach-brewing-different-coffees",
          "reliability": "中高 · 资深咖啡顾问的实践建议，不是实验数据"
        },
        {
          "label": "Coffee ad Astra · Reaching Fuller Flavor Profiles with the AeroPress（2021-09-07）",
          "url": "https://coffeeadastra.com/2021/09/07/reaching-fuller-flavor-profiles-with-the-aeropress/",
          "reliability": "中高 · 重机制的咖啡科学博客；深烘降温这句是作者的个人经验，而且写的是爱乐压"
        },
        {
          "label": "Barista Hustle · The UX Brew Method（2025-03-22，Steven Abbott 等）",
          "url": "https://www.baristahustle.com/research-papers/the-ux-brew-method/",
          "reliability": "中 · 温度读数来自浸泡实验装置，不是手冲滤杯，只用来说明“水落到粉上会降温”"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic illustration, black ink lines with soft sage-green and warm cream watercolor on cream paper. A matte black gooseneck kettle with a face holds a tiny thermometer like a baton; a white ceramic dripper on a glass carafe looks up at it; lower right, a cooled cup with a grimacing face next to a cheerful steaming cup; a few dark beans with faces. Empty paper at top-left and top-center. No text.",
      "image_alt": "一只有表情的黑色手冲壶举着小温度计，像在指挥；旁边的白色滤杯坐在分享壶上抬头看它。右下角，一杯放凉的咖啡皱着眉，旁边一杯冒着热气的咖啡在笑。",
      "bubbles": [
        {
          "text": "93 °C，放凉后\n苦味冒出来了……",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "先测准总时间\n再决定降不降到 **91 °C**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水温（大致）",
        "steps": [
          {
            "label": "太低 · 单薄 · 偏酸",
            "color": "#D9BE55"
          },
          {
            "label": "合适 · 甜 · 醇厚度",
            "color": "#9CAF94"
          },
          {
            "label": "太高 · 苦 · 涩",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "93 °C 不动",
      "image": "images/2026-10-09.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-10",
      "code": "PO1",
      "branch": "注水",
      "level": "入门",
      "lesson_no": 6,
      "title": "闷蒸在做什么",
      "summary": "闷蒸有两件事要做：让每一粒粉都先喝饱水，再把烘焙时留在粉里的气体放出去。粉大约能吸住自身重量 2 倍的水，所以你配方里 30 g 粉闷蒸注到 60 g，刚好是 2 倍。水太少会留下干粉团，水太多又容易堵住滤纸、让滴滤变慢。",
      "body": "**机制一：先让粉喝饱水。** Barista Hustle 的说法是：咖啡粉大约能吸住自身重量 2 倍的水。闷蒸就是先倒一小份水，给粉时间把水吸进去。没吸饱的地方会留下干粉团。水走后面几段时会绕开干粉团，有的粉萃取过度，有的萃取不足，杯里就会又酸又苦。\n\n**机制二：把气体放出去。** 烘焙时产生的气体还留在粉里。闷蒸时粉面会鼓起来、冒泡，就是气体在往外跑。先让它跑掉，后面的水才容易进到粉里。\n\n**机制三：闷蒸水不是越多越好。** Barista Hustle 做过一组 V60 实验（15 g 粉 / 250 g 水），只改闷蒸水量。闷蒸水越多，后面主注水流过粉床的速度就越慢，说明滤纸被细粉堵得越厉害。他们的建议是：闷蒸水量取粉重的 2–3 倍。少于这个范围，容易留干粉团；多于这个范围，容易堵，也更容易出现通道效应。\n\n**机制四：搅拌不一定更好。** 同一家的另一组实验里，闷蒸时用勺子搅拌，粉反而吸进的水更少，总时间多了大约 10 秒；最后杯子的浓度（TDS）几乎没差别。所以闷蒸时轻一点，不必搅。\n\n**结合你的杯：** 你的配方是 30 g 粉、闷蒸注到 60 g，正好是 2 倍，在推荐范围的下沿。Giant Steps 今天养豆第 24 天，又是深烘，粉里剩下的气体比刚开袋时少，所以粉面可能鼓得不高、泡也少。这本身不是问题。今天要看的是：闷蒸结束时，粉面上还有没有干的、颜色浅的粉团。如果有，下一杯才把闷蒸加到 75 g（2.5 倍），只改这一个变量。",
      "takeaways": [
        "闷蒸两件事：让所有粉先吸饱水，再把烘焙时留下的气体放出去。",
        "闷蒸水量取粉重的 2–3 倍。太少留干粉团、萃取不均；太多容易堵滤纸、拖慢滴滤。",
        "你现在 30 g 粉闷蒸 60 g = 2 倍。今天先看有没有干粉团，再决定要不要加到 75 g。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。先按秤上的 Timer 键，看到读数在走再开始。\n2. 下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。0:00 开始闷蒸，从中心往外画小圈，注到 60 g，尽量把所有粉都淋湿。不要搅拌。\n3. 闷蒸的 40 秒里看粉面：鼓得多高、泡多不多，有没有干的、颜色浅的粉团。记一句。\n4. 0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n5. 滴滤结束时记下计时器读数，这就是总时间（目标 **3:00–3:15**）。\n6. 留约 30 g 放 20 分钟再尝一口，看苦味有没有浮出来（这一口决定要不要降到 91 °C）。",
      "sources": [
        {
          "label": "Barista Hustle · Blooming and Clogging（2021-04-03）",
          "url": "https://www.baristahustle.com/blooming-and-clogging/",
          "reliability": "中高 · 专业咖啡教育机构的对照实验；样本小，用的是 V60，不是 Blue Bottle 滤杯"
        },
        {
          "label": "Barista Hustle · Blooming Marvellous（2021-10-30）",
          "url": "https://www.baristahustle.com/blooming-marvellous/",
          "reliability": "中高 · 同上，有重复实验和 T 检验；结论是“搅拌不明显提高浓度”，不是“哪种闷蒸最好”"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic illustration, black ink lines with soft sage-green and warm cream watercolor on cream paper. A white ceramic dripper on a glass carafe; the coffee bed puffs up into a soft dome with tiny bubbles and wisps of gas rising. A matte black gooseneck kettle with a friendly face waits patiently, a pocket watch dangling from its handle. Two dark roasted beans with faces at lower right, one gasping. Empty paper at top-left and top-center. No text.",
      "image_alt": "白色滤杯坐在玻璃分享壶上，杯里的咖啡粉像面团一样鼓起来，冒出小气泡。右边一只有表情的黑色手冲壶耐心地等着，壶把上挂着一块怀表。右下角两颗咖啡豆，一颗张大了嘴。",
      "bubbles": [
        {
          "text": "刚倒水就鼓起来了……\n要不要接着倒？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "先等 40 秒，让粉喝饱水\n闷蒸 60 g = 粉重 **2 倍**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "闷蒸水量（粉重的几倍）",
        "steps": [
          {
            "label": "不到 2 倍 · 干粉团 · 萃取不均",
            "color": "#D9BE55"
          },
          {
            "label": "2–3 倍 · 均匀湿透",
            "color": "#9CAF94"
          },
          {
            "label": "太多 · 堵滤纸 · 滴滤变慢",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "60 g = 2 倍",
      "image": "images/2026-10-10.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-11",
      "code": "EX2",
      "branch": "萃取原理",
      "level": "入门",
      "lesson_no": 7,
      "title": "第一周复盘 · 萃取的三个变量",
      "summary": "手冲里能推动萃取率的，主要是三个变量：研磨粗细、水温、接触时间（就是总时间）。粉水比主要管浓度，后面 RT1 再讲。这三个变量互相牵连：调细会让滴滤变慢，总时间也跟着变长。所以一次只动一个，而且总时间必须测准。",
      "body": "**先分清两个数。** 萃取率（EY）是豆子里有多少溶进了杯里；浓度（TDS）是杯里有多浓。UC Davis 的研究把它们写成同一条质量守恒式，再用粉水比连起来。\n\n**机制一：浸泡会走到终点，手冲不会。** UC Davis 做过浸泡实验：泡够约 20 分钟后，萃取率稳定在约 21%。从 80 °C 到 99 °C，从很细到很粗，终点几乎一样。水温和研磨只改变走到终点的速度，不改变终点。手冲 3 分钟左右就结束，远没到终点，所以速度就是一切：磨得越细（表面积越大、粉床越紧），水越热，接触越久，萃取率越高。论文自己也写了：滴滤可以靠流速、粉水比和总时间组合出不同的浓度和萃取率，浸泡做不到。\n\n**机制二：水温是通过萃取率起作用的。** 同一组人做过滴滤实验：87 / 90 / 93 °C 三种水温，调研磨和流速，把浓度和萃取率做成一样。训练过的品鉴员几乎尝不出水温的差别。决定味道的是浓度和萃取率本身。\n\n**机制三：酸跟着萃取率走。** 在那项滴滤实验里，“酸”是变化最大的味道：浓度高、萃取率低的时候最酸，萃取率升高后酸明显下降。苦和涩则主要跟着浓度走。醇厚感（Viscous）也随浓度上升。\n\n**结合你这一周：** 第 1 杯 S3 刻度 7.0、总时间 2:30，偏酸，醇厚度不足，是萃取率偏低的典型样子。所以第 2 杯只动了研磨，调细到 6.6，水温 93 °C 没动。第 2 杯入口顺了很多，但没按 Timer，总时间约 3:45 是估计值。三个变量里，研磨已经动过，水温 RT2 讲过先不动，只剩时间还没测准。时间也是另外两个变量的结果，测不准它，就不知道 6.6 到底是不是对的刻度。",
      "takeaways": [
        "手冲里推动萃取率的三个变量：研磨粗细、水温、接触时间。粉水比主要管浓度。",
        "三个变量互相牵连：调细会拖长总时间。所以一次只动一个，并且每杯测准总时间。",
        "UC Davis 的滴滤实验里，萃取率升高后酸明显下降。想要低酸、柔和，方向是把萃取率往上推，而不是降水温。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。今天是周日，趁上午冲，下午不喝。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤结束时记下计时器读数，这就是总时间（目标 **3:00–3:15**）。\n5. 只记三件事：总时间、热的时候酸不酸、醇厚度够不够。语音说一句就行。",
      "sources": [
        {
          "label": "Liang, Chan, Ristenpart · An equilibrium desorption model for the strength and extraction yield of full immersion brewed coffee（Scientific Reports，2021-03-25）",
          "url": "https://www.nature.com/articles/s41598-021-85787-1",
          "reliability": "高 · UC Davis 同行评审论文，数据完整；但研究的是浸泡，不是手冲，手冲部分是作者在讨论里的推论"
        },
        {
          "label": "Batali, Ristenpart, Guinard · Brew temperature, at fixed brew strength and extraction, has little impact on the sensory profile of drip brew coffee（Scientific Reports，2020-10-05）",
          "url": "https://www.nature.com/articles/s41598-020-73341-4",
          "reliability": "高 · UC Davis 同行评审论文，训练过的品鉴小组盲测；用的是商用滴滤机和单一支中浅烘豆，不是 Blue Bottle 滤杯和深烘拼配"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic illustration, black ink lines with soft sage-green and warm cream watercolor on cream paper. A white ceramic cone dripper on a glass carafe looks thoughtful, hand on chin. Around it, like a small team meeting: a matte-black hand grinder, a black gooseneck kettle holding a thermometer, and a small brass hourglass with a face. A kitchen scale in front, beans with faces at lower right, one taking notes. Empty paper at top-left and top-center. No text.",
      "image_alt": "一只白色滤杯坐在玻璃分享壶上，托着下巴在想事情。旁边站着三个有表情的伙伴：黑色手摇磨豆机、夹着温度计的黑色手冲壶、一个小沙漏。前面是一台秤，右下角两颗咖啡豆，一颗在本子上记笔记。",
      "bubbles": [
        {
          "text": "一周两杯……\n到底该动哪个？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "研磨、水温、时间\n**一次只动 1 个**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "萃取率（UC Davis 滴滤实验，大致）",
        "steps": [
          {
            "label": "低 · 酸突出",
            "color": "#D9BE55"
          },
          {
            "label": "中 · 酸变柔",
            "color": "#9CAF94"
          },
          {
            "label": "高 · 焦香上来",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "测总时间",
      "image": "images/2026-10-11.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加"
    },
    {
      "date": "2026-10-12",
      "code": "FD1",
      "branch": "滤杯与滤纸",
      "level": "入门",
      "lesson_no": 8,
      "title": "滤杯形状与流速",
      "summary": "你这只 Blue Bottle 滤杯是平底的，底下只有一个中心孔。同样的粉、水、温度，换成锥形滤杯（比如 V60），杯里的味道就会变——UC Davis 做过盲测。平底粉床厚度更均匀，旁路更少，深烘时更容易往巧克力、木质、柔和那边走；锥形更容易把酸和苦拉出来。流速主要由底部孔和粉床一起决定，所以你更要靠研磨和计时把总时间卡进 3:00–3:15。",
      "body": "**你手里的是什么。** Blue Bottle 滤杯是平底，底下一孔。它和 Kalita Wave 同属平底阵营，但 Wave 是三孔，Blue Bottle 是单孔。Prima Coffee 的横向对比里，同样条件下这只杯的萃取率略高，杯子偏甜、偏圆。\n\n**机制一：形状会改水流，从而改味道。** UC Davis Coffee Center 和 SCA 做过盲测：其他变量固定，只换平底篮和半锥形篮。非专家品鉴员能分辨出两种形状做出的杯子（中等研磨时 45 人里 25 人猜对，p=0.004）。训练过的小组进一步描述：浅烘时，平底更偏干果、甜、花香，锥形更偏柑橘、莓果、酸；深烘时，平底更偏巧克力、可可、木质，锥形苦更重。你喜欢低酸、丝滑饱满、柔和——平底滤杯本身就在帮这个方向。\n\n**机制二：锥形旁路多，平底更“必须穿过粉床”。** Coffee ad Astra（Jonathan Gagné）把旁路（bypass）定义为绕过粉床、不怎么参与萃取的水。锥形滤杯（V60）滤纸面积大、不易堵，但旁路也多；磨得越细、粉床阻力越大，旁路占比越高，杯子容易又淡又涩。平底把粉床摊平，粉床厚度更均匀，水更难从边上溜走。Scott Rao 也写过：Kalita 这类平底更容易做出均匀萃取，但往往要分段注水。\n\n**机制三：流速是孔 + 粉床一起定的。** 锥形大孔时，流速很大程度上跟你的注水节奏走；平底小孔会自己限流，所以“手感”更宽容，但总时间仍然受研磨粗细影响（粉床越细、越深，滴得越慢）。你第 1 杯 S3 7.0、总时间约 2:30，偏酸、醇厚度不足——那是萃取不足。第 2 杯调细到 6.6 后入口顺了。今天不换滤杯、不改研磨，只把计时做准，顺便低头看一眼粉床是不是大体平整。",
      "takeaways": [
        "Blue Bottle 滤杯是平底单孔。形状会改变水流路径，UC Davis 盲测证明它会改变味道。",
        "平底粉床更均匀、旁路更少，深烘时更容易往巧克力、木质、柔和走；锥形更容易拉出酸和苦。",
        "平底小孔会限流，但总时间仍主要由研磨决定。今天配方不动，重点还是测准总时间，并看粉床是否平整。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。先按秤上的 Timer 键，看到读数在走再开始。\n2. 下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。0:00 开始闷蒸，注到 60 g。\n3. 0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤时低头看粉床：表面是不是大体平整？水是不是从中间孔均匀往下走，而不是在一边冲出一个坑？\n5. 滴滤结束记下计时器读数，这就是总时间（目标 **3:00–3:15**）。热着尝：酸是不是比第 1 杯更圆？醇厚度够不够？",
      "sources": [
        {
          "label": "Frost, Guinard, Ristenpart · Flat vs. Cone: Basket Shape is as Important as Grind Size in Drip Brew Coffee（SCA 25 Magazine Issue 8 / UC Davis）",
          "url": "https://sca.coffee/sca-news/25-magazine/issue-8/english/flat-vs-cone-basket-shape-is-as-important-as-grind-size-in-drip-brew-coffee-25-magazine-issue-8-lpgsg",
          "reliability": "高 · SCA 刊载的 UC Davis Coffee Center 盲测与感官描述；用的是商用滴滤机可换篮，不是手冲滤杯"
        },
        {
          "label": "Scott Rao · Some Observations on Hand Pours（2016-10-08）",
          "url": "https://www.scottrao.com/blog/2016/10/8/some-observations-on-hand-pours",
          "reliability": "中高 · 资深烘焙/冲煮作者的一手观察与分类；不是受控实验"
        },
        {
          "label": "Jonathan Gagné · The Four Rules of Optimal Coffee Percolation（Coffee ad Astra，2021-03-04）",
          "url": "https://coffeeadastra.com/2021/03/04/the-four-rules-of-optimal-coffee-percolation/",
          "reliability": "中高 · 物理学家写的渗滤机制（旁路、堵塞、均匀流动）；部分流量数字是作者的示意估算"
        },
        {
          "label": "Michael Butterworth · Guest Review: Flat-Bottom Coffee Drippers（Prima Coffee，2017）",
          "url": "https://prima-coffee.com/learn/article/comparisons/guest-review-flat-bottom-coffee-drippers/32818",
          "reliability": "中 · 从业者横向对比，明确写了 Blue Bottle 单孔平底与略高萃取、偏甜偏圆；样本量小"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. Left: smiling white ceramic flat-bottom dripper on glass carafe. Right: surprised white cone dripper with ribs, water pouring in. Gooseneck kettle lower left, coffee beans with faces lower right. Empty upper-left/center for bubbles. No text.",
      "image_alt": "左边一只微笑的白色平底滤杯坐在玻璃分享壶上，右边一只惊讶的白色锥形滤杯，水正倒进去。左下角露出手冲壶壶嘴，右下角几颗有表情的咖啡豆。",
      "bubbles": [
        {
          "text": "平底 vs 锥形\n味道真的不一样？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "形状改水流\n**平底更柔和**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "滤杯形状（UC Davis 深烘大致倾向）",
        "steps": [
          {
            "label": "锥形 · 酸/苦更易出来",
            "color": "#D9BE55"
          },
          {
            "label": "平底 · 巧克力·木质",
            "color": "#9CAF94"
          },
          {
            "label": "你的 Blue Bottle",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "看粉床",
      "image": "images/2026-10-12.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（Figma generate_image，原生 GenerateImage 本轮不可用）"
    },
    {
      "date": "2026-10-13",
      "code": "RT1",
      "branch": "比例与温度",
      "level": "入门",
      "lesson_no": 9,
      "title": "粉水比",
      "summary": "粉水比主要管浓度（TDS），研磨、水温和总时间主要管萃取率。你现在 30 g : 350 g = 1:11.7，大约 86 g 粉 / 升水——比手冲常见的 1:15–1:17、也比 SCA 家用滴滤测试用的 55 g/L（约 1:18）浓得多。第 2 杯放凉后「入口很浓」，很可能就是浓度偏高，而不一定是萃取过度。今天先不改比例，把总时间测准；尝的时候分清「浓」和「偏酸」。",
      "body": "**两件事，别混在一起。** 浓度（TDS）说的是杯里溶解物有多浓；萃取率（EY）说的是粉里有多少比例溶进了水。Lockhart 1957 年的冲煮控制图把这两件事画在一起：纵轴是浓度，横轴是萃取率，粉水比是斜线。SCA / UC Davis（Frost 等人）后来用感官实验确认：苦和涩往往更跟**高浓度**绑在一起；酸感会随浓度升高、随萃取率降低而更强；甜感反而在低浓度时更明显。\n\n**粉水比主要推浓度。** Coffee ad Astra 写得很直白：要同时落在多数人喜欢的浓度（约 1.15–1.35% TDS）和萃取率（约 18–22%）里，手冲常用质量比大约在 **1:15–1:17**。SCA 家用滴滤机标准（310-2021）测试用的标准粉水比是 **55 g 粉 / kg 水**（约 1:18），目标浓度约 1.15–1.55%。Barista Hustle 的 Coffee Compass 也把「想更浓 → 加粉或减水」「想更淡 → 减粉或加水」和「想多萃 → 调细 / 拉长总时间」拆开。\n\n**你的数字。** 30 g : 350 g = **1:11.7**，换算大约 **86 g/L**。这比上面那些参考区间浓一截。第 1 杯总时间约 2:30、偏酸、醇厚度不足——那是萃取不足。第 2 杯调细到 S3 6.6 后入口顺了，但放凉后「入口很浓」、苦味浮出来：浓，多半是粉水比带来的高浓度；苦，可能是深烘 + 变凉后甜感撑不住，也可能还有一点萃取不均。你喜欢低酸、丝滑饱满、柔和——偏浓本身可以帮醇厚度，但别把「浓」当成「已经萃够了」。\n\n**今天只改一件事：还是不改比例。** 配方保持 30:350 / S3 6.6 / 93 °C。先把计时做准，测出真实总时间。尝的时候问自己：热着喝，是糊口的**浓**，还是舌头两侧尖的**偏酸**？如果总时间进了 3:00–3:15、热着也不偏酸，只是觉得太浓，下一杯再只动粉水比（例如水量加到 390–400 g），一次一个变量。",
      "takeaways": [
        "粉水比主要管浓度（TDS）；研磨、水温、总时间主要管萃取率。浓 ≠ 已经萃够。",
        "你现在 30:350 = 1:11.7（约 86 g/L），比手冲常见 1:15–1:17 和 SCA 测试用的 55 g/L 都浓。",
        "今天配方不动。测准总时间；尝的时候分清「浓」和「偏酸」。真要改比例，下一杯再只动水量。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。心里记一下：这是粉水比 1:11.7。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。\n5. 热着小口尝：是糊口、压舌头的**浓**，还是两侧尖、咽下空的**偏酸**？醇厚度够不够丝滑？",
      "sources": [
        {
          "label": "Frost, Batali, Guinard, Ristenpart · Towards a New Brewing Chart（SCA 25 Magazine Issue 13 / UC Davis）",
          "url": "https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",
          "reliability": "高 · SCA 刊载的 UC Davis Coffee Center 感官描述实验；说明浓度与萃取率如何分别拉动苦、酸、甜等属性"
        },
        {
          "label": "SCA Standard 310-2021 · Home Coffee Brewers（标准粉水比 55 g/kg）",
          "url": "https://coffeegeek.com/wp-content/uploads/2023/10/SCAGoldCupStandard.pdf",
          "reliability": "高 · SCA 正式标准；测试用标准粉水比 55 g 粉 / kg 水，目标浓度约 1.15–1.55%；针对家用电动滴滤机，不是手冲滤杯"
        },
        {
          "label": "Jonathan Gagné · How to Brew Better Coffee with a V60 §4.1 Coffee to Water Ratio（Coffee ad Astra，2018）",
          "url": "https://coffeeadastra.com/2018/11/30/brewing-better-coffee/",
          "reliability": "中高 · 物理学家写的冲煮变量拆解；手冲常用 1:15–1:17；部分 TDS/萃取换算是近似"
        },
        {
          "label": "Barista Hustle · The Coffee Compass（2021）",
          "url": "https://www.baristahustle.com/coffee-compass/",
          "reliability": "中高 · 把「加减粉水」和「加减萃取」拆成可操作指南；基于行业经验与教学，不是单篇受控实验"
        }
      ],
      "illustration_prompt": "hand-drawn sketchbook comic, ink lines, sage-green and cream watercolor on #F4EEE1 paper; smiling gooseneck kettle pouring into flat-bottom dripper on a scale; see-saw balancing a water droplet and a heap of grounds (coffee-to-water ratio); top-left left blank for speech bubbles; no text.",
      "image_alt": "右上角一只微笑的鼠尾草绿手冲壶正往平底滤杯里注水，滤杯坐在玻璃分享壶和电子秤上；旁边一座木质跷跷板，一端是水滴，一端是一小堆咖啡粉。左侧大片奶油色纸面留白给气泡。",
      "bubbles": [
        {
          "text": "粉多水少\n就一定更浓？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "粉水比管浓度\n**研磨管萃取**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "粉水比（大致浓度倾向）",
        "steps": [
          {
            "label": "1:18 · SCA 测试点",
            "color": "#D9BE55"
          },
          {
            "label": "1:15–1:17 · 手冲常见",
            "color": "#9CAF94"
          },
          {
            "label": "你的 1:11.7",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "分清浓淡",
      "image": "images/2026-10-13.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（父进程生成插画）"
    },
    {
      "date": "2026-10-14",
      "code": "EX3",
      "branch": "萃取原理",
      "level": "进阶",
      "lesson_no": 10,
      "title": "TDS 与萃取率",
      "summary": "浓度（TDS）说的是杯里有多浓；萃取率（EY）说的是粉里有多少比例溶进了水。它们被粉水比连在一起，但不是一回事：同样的浓度、不同的萃取率，味道会差很多。SCA / UC Davis 的感官图里，苦随浓度和萃取率一起升；酸随浓度升、随萃取率降；甜反而在低浓度时更明显。你没有折射仪也没关系——热着喝时分清「糊口的浓」和「两侧尖的偏酸」。配方仍不动，先把总时间测准。",
      "body": "**两轴，不是一句话。** 浓度（TDS）= 杯里溶解物有多浓。萃取率（EY / PE）= 干粉里有多少比例溶进了水。Lockhart 1957 年把它们画成冲煮控制图：纵轴浓度、横轴萃取率，粉水比是斜线——质量守恒把三件事锁在一起，但味道不只跟其中一轴走。\n\n**同样的浓，味道可以完全不同。** Coffee ad Astra（Jonathan Gagné）写过一个思想实验：三杯同样冲到约 1.3% TDS，但萃取率分别约 18%、22%、27%，加水调到同一浓度后，味道仍差一截——偏低更偏植物/酸、中间更平衡、偏高更苦更涩。滤杯咖啡常见浓度大约在 **1.3–1.45% TDS**，平均萃取率多在 **约 19–23%**（可溶物上限大约 30%，再高也挤不出更多「好东西」）。\n\n**感官图怎么走。** SCA / UC Davis（Frost 等人）的新冲煮控制图：苦和焦木/灰随 **高浓度 + 高萃取率** 一起升；酸随浓度升、随萃取率降（左上角更酸）；甜反而在 **低浓度 + 低萃取率** 更明显；有的焙度里黑巧克力会在高萃取、偏低浓度一侧更突出。Barista Hustle 的 Coffee Compass 也把「加减粉水（改浓度）」和「调细/拉长总时间（改萃取）」拆成两条路。\n\n**你的杯子。** 30:350 = 1:11.7，粉水比偏浓，所以第 2 杯放凉后「入口很浓」首先像高浓度，不一定是萃取过度。热的时候若还有两侧尖的偏酸，更像萃取率还不够、或萃取不均。你没有折射仪：用舌头当两轴——糊口、压舌头 → 浓（TDS）；两侧尖、咽下空 → 萃取不足（EY 偏低）。配方保持 S3 6.6 / 93 °C / 30:350，先测准总时间进 3:00–3:15。",
      "takeaways": [
        "TDS 是浓度，EY 是萃取率；粉水比把它们连在一起，但浓 ≠ 已经萃够。",
        "同样浓度、不同萃取率，味道可以差很多（Coffee ad Astra）；苦随两轴升，酸随浓度升、随萃取率降（SCA / UC Davis）。",
        "今天配方不动。测准总时间；热着喝时分清「浓」和「偏酸」。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。心里记两轴：粉水比主要推浓度，研磨与总时间主要推萃取率。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。\n5. 热着小口尝：糊口、压舌头 → 更像高浓度；两侧尖、咽下空 → 更像萃取不足。醇厚度够不够丝滑？",
      "sources": [
        {
          "label": "Frost, Batali, Guinard, Ristenpart · Towards a New Brewing Chart（SCA 25 Magazine Issue 13 / UC Davis）",
          "url": "https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",
          "reliability": "高 · SCA 刊载的 UC Davis Coffee Center 感官描述实验；说明苦、酸、甜等属性如何分别随浓度与萃取率变化"
        },
        {
          "label": "Jonathan Gagné · The Dynamics of Coffee Extraction（Coffee ad Astra，2019-01-29）",
          "url": "https://coffeeadastra.com/2019/01/29/the-dynamics-of-coffee-extraction/",
          "reliability": "中高 · 物理学家写的 TDS vs EY 机制与同浓度不同萃取率的思想实验；部分动力学模型未与实验全面对照"
        },
        {
          "label": "Jonathan Gagné · Measuring and Reporting Extraction Yield（Coffee ad Astra，2019-02-17）",
          "url": "https://coffeeadastra.com/2019/02/17/measuring-and-reporting-extraction-yields/",
          "reliability": "中高 · 渗滤/浸泡下如何从 TDS 算萃取率、液体滞留比；公式细节偏进阶，日常冲煮不必逐项复算"
        },
        {
          "label": "Barista Hustle · The Coffee Compass（2021）",
          "url": "https://www.baristahustle.com/coffee-compass/",
          "reliability": "中高 · 把「加减粉水（浓度）」和「加减萃取」拆成可操作指南；基于行业经验与教学，不是单篇受控实验"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Right side: a smiling gooseneck kettle and flat-bottom dripper on a scale, with a simple two-axis chart vignette (vertical arrow as a thick line for strength/concentration, horizontal arrow for extraction) made of coffee beans and water droplets as cartoon characters standing on the axes. Empty upper-left and center for speech bubbles. No text in the image.",
      "image_alt": "右边一只微笑的鼠尾草绿手冲壶和平底滤杯坐在秤上；旁边用咖啡豆和水滴小人摆成简单的两轴示意图（纵轴浓度、横轴萃取）。左侧大片奶油色纸面留白给气泡。",
      "bubbles": [
        {
          "text": "浓和萃够\n是一回事？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "浓度看 TDS\n**萃取看 EY**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "冲煮控制图两轴（大致）",
        "steps": [
          {
            "label": "低 EY · 偏酸",
            "color": "#D9BE55"
          },
          {
            "label": "浓度 · TDS",
            "color": "#9CAF94"
          },
          {
            "label": "高 EY · 偏苦",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "分清两轴",
      "image": "images/2026-10-14.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（父进程 GenerateImage）"
    },
    {
      "date": "2026-10-15",
      "code": "WA1",
      "branch": "水",
      "level": "入门",
      "lesson_no": 11,
      "title": "水里的矿物质",
      "summary": "水不是「就是水」。硬度（GH，主要是钙和镁）帮水把风味分子带出来；碱度（KH，主要是碳酸氢根）会中和杯里的酸。碱度太高，杯子会发闷、发苦、变平；硬度太低，杯子容易空、偏酸。SCA 一类的目标大致是碱度约 40 ppm as CaCO3、硬度落在可冲区。你喜欢低酸、丝滑饱满——今天先分清这两轴，配方不动，明天再谈纽约自来水。",
      "body": "**两轴：硬度 vs 碱度。** 硬度（GH / total hardness）≈ 水里钙（Ca²⁺）和镁（Mg²⁺）的量。Barista Hustle 写得很直：这些带双正电的离子，和肥皂起反应的那股力，也参与把咖啡里的风味分子拽出来。碱度（alkalinity，常测成 KH）≈ 碳酸氢根（HCO₃⁻）的缓冲能力——它会中和咖啡酸。SCA 合作稿里写：氢碳酸盐太高，会和细腻的咖啡酸反应，杯子变得 unbalanced、bitter、flat；多数人更偏好偏软、碳酸硬度偏低的水。\n\n**别把碱度当成 pH。** SCA 25 Issue 9（Wellinger）强调：在接近中性的区间里，碱度对杯里可滴定酸、进而对「酸感」的影响，远大于 pH 读数本身。Coffee ad Astra 也把碱度窄目标（约 40 ppm as CaCO₃）排在钙硬度（约 17–85 ppm as CaCO₃，对应较旧的 SCAA 表）前面：碱度过高会盖住芳香酸。测水时若只能测一个，他建议优先测 KH。\n\n**你的杯子。** Giant Steps 是深烘拼配，你又偏好低酸、丝滑饱满。碱度过高会把本来就不多的酸质压平，苦和闷更容易冒出来——这和第 2 杯放凉后「苦浮出来」不是同一机制，但方向一致：别再叠一层「水把酸掐死」。硬度太低则杯子容易空、尖。今天不换水、不调配方：S3 6.6 / 93 °C / 30:350，先把总时间测准进 3:00–3:15，舌头只负责分清「尖酸」和「被缓冲后的平」。明天 WA2 再谈纽约自来水能不能冲。",
      "takeaways": [
        "硬度（Ca / Mg）提味；碱度（HCO₃⁻）调酸——两轴，不是「水硬不硬」一句话。",
        "碱度过高 → 发闷、发苦、变平；多数人更偏好偏软水（SCA partner / Coffee ad Astra）。",
        "今天配方与水源都不动。测准总时间；热着喝时分清尖酸 vs 被缓冲后的平。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。心里记两轴：硬度提味，碱度调酸。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。\n5. 热着小口尝：酸是「尖」还是已被水「压平」？醇厚度够不够丝滑？今天只观察，不改水。",
      "sources": [
        {
          "label": "SCA · Water and the Taste of Coffee（partner / BRITA organoleptic，citing Wellinger & Water for Coffee）",
          "url": "https://sca.coffee/sca-news/news-from-our-partners/water-and-the-taste-of-coffee-ay9gh",
          "reliability": "高 · SCA 刊载的合作稿；明确 HCO₃⁻ 缓冲酸、过高则 flat/bitter，并归纳多数人偏好偏软水"
        },
        {
          "label": "Marco Wellinger · Water and Coffee Acidity（SCA 25 Magazine Issue 9）",
          "url": "https://sca.coffee/sca-news/25/issue-9/english/water-and-coffee-acidity-how-to-adapt-your-water-for-different-extraction-methods-25-magazine-issue-9-pxjby",
          "reliability": "高 · SCA 刊载的 ZHAW 水化学稿；说明碱度对杯酸的影响远大于 pH，并讨论滤杯 vs 意式比例"
        },
        {
          "label": "Jonathan Gagné · Water for Coffee Extraction（Coffee ad Astra，2018-12-16）",
          "url": "https://coffeeadastra.com/2018/12/16/water-for-coffee-extraction/",
          "reliability": "中高 · 梳理 SCA/SCAA 目标区间（碱度≈40、钙硬度约 17–85 ppm as CaCO₃）与高碱度盖酸机制；部分配方对照未做全面盲测"
        },
        {
          "label": "Barista Hustle · Water Hardness（2020-09-19）",
          "url": "https://www.baristahustle.com/water-hardness/",
          "reliability": "中高 · 讲清 GH=Ca+Mg、KH/碱度缓冲酸、过高发平；教学稿，非单篇受控感官实验"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Right side: smiling gooseneck kettle and flat-bottom dripper; small cartoon mineral characters — calcium/magnesium hardness ions pulling flavor notes from coffee grounds, and a bicarbonate buffer character gently toning down sharp acid sparks. Empty upper-left and center for speech bubbles. No text in the image.",
      "image_alt": "右边一只微笑的鼠尾草绿手冲壶和平底滤杯；旁边有钙/镁硬度小人从咖啡粉里拽出风味，碳酸氢根缓冲小人把尖酸火花调柔。左侧奶油色纸面留白给气泡。",
      "bubbles": [
        {
          "text": "水就是水？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "硬度提味\n**碱度调酸**",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水的两轴（大致）",
        "steps": [
          {
            "label": "碱度低 · 酸更尖",
            "color": "#D9BE55"
          },
          {
            "label": "硬度 · 提味",
            "color": "#9CAF94"
          },
          {
            "label": "碱度高 · 发闷",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "硬度碱度",
      "image": "images/2026-10-15.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（父进程 GenerateImage）"
    },
    {
      "date": "2026-10-16",
      "code": "WA2",
      "branch": "水",
      "level": "入门",
      "lesson_no": 12,
      "title": "纽约自来水能冲吗",
      "summary": "能冲。NYC DEP 2025 年报：硬度平均约 32 mg/L as CaCO₃（约 18–100），碱度平均约 25（约 16–72）。对照 SCA 一类目标（碱度约 40、钙硬度约 17–85），纽约水偏软、碱度略低，但落在可冲区。不用急着上 RO。今天配方仍不动，先把总时间测准；若氯味烦，冷水静置过夜或碳滤就行。",
      "body": "**结论先说：纽约自来水能冲手冲。** DEP《2025 Drinking Water Supply and Quality Report》分布系统取样：硬度 18–100 mg/L as CaCO₃，平均 32；碱度 16–72，平均 25；钙平均约 9 mg/L、镁约 2.4 mg/L；游离余氯平均约 0.6 mg/L；pH 平均约 7.3。2025 年 Catskill/Delaware 约 91%、Croton 约 9%。DEP FAQ 也写：Cat/Del 偏软或略硬，Croton 中等硬；全市平均硬度大约 1.8 grain/gallon。\n\n**对照昨天的两轴。** Coffee ad Astra 归纳的 SCA 目标大致是：碱度贴近 40 ppm as CaCO₃，钙硬度约 17–85 ppm as CaCO₃。纽约平均硬度 32 落在可冲区偏软一侧；平均碱度 25 比「约 40」略低——缓冲少一点，酸质更容易露出来。你喜欢低酸、丝滑饱满，又在喝深烘拼配 Giant Steps：碱度略低不等于「必须换水」，只是杯子可能比 SCA 靶心水稍尖一点。别把「能喝」和「靶心水」混成一件事。\n\n**实操，不折腾。** 配方与水源都不改：S3 6.6 / 93 °C / 30:350，先把总时间测进 3:00–3:15。若闻到氯味，冷水静置过夜或过一遍活性炭滤壶即可（会去掉氯，硬度/碱度大体还在）。不要用离子交换软水器把硬度换没——那会把昨天说的「硬度提味」轴砍掉。公寓楼管线偶尔会让你家水龙头和全市平均不一样；真要精调，再用 GH/KH 试纸测自己厨房的冷水。养豆已第 30 天，香气会更淡，这和水是另一件事。",
      "takeaways": [
        "DEP 2025：硬度均约 32、碱度均约 25 mg/L as CaCO₃——偏软可冲，不是「必须 RO」。",
        "碱度略低于 SCA≈40 → 缓冲少，酸质更容易露；深烘 + 你偏好低酸，先观察，不急换水。",
        "氯味：静置过夜或碳滤。别用软水器抽空硬度。配方仍不动，先测准总时间。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。用厨房冷水龙头的水（别用热水龙头）。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。\n5. 热着小口尝：酸是「尖」还是「平」？醇厚度够不够丝滑？今天只观察水源，不改研磨。",
      "sources": [
        {
          "label": "NYC DEP · 2025 Drinking Water Supply and Quality Report",
          "url": "https://www.nyc.gov/assets/dep/downloads/pdf/water/drinking-water/drinking-water-supply-quality-report/2025-drinking-water-supply-quality-report.pdf",
          "reliability": "高 · 官方年报；硬度/碱度/钙镁/余氯为分布系统实测范围与均值"
        },
        {
          "label": "NYC DEP · Drinking Water FAQs（硬度与水源）",
          "url": "https://www.nyc.gov/site/dep/water/drinking-water-frequently-asked-questions.page",
          "reliability": "高 · 官方说明 Cat/Del 偏软、Croton 中等硬及全市平均硬度"
        },
        {
          "label": "Jonathan Gagné · Water for Coffee Extraction（Coffee ad Astra）",
          "url": "https://coffeeadastra.com/2018/12/16/water-for-coffee-extraction/",
          "reliability": "中高 · 归纳 SCA 碱度≈40、钙硬度约 17–85 ppm as CaCO₃；部分配方对照未全面盲测"
        },
        {
          "label": "Barista Hustle · Water Hardness",
          "url": "https://www.baristahustle.com/water-hardness/",
          "reliability": "中高 · 讲清 GH/碱度与萃取、缓冲；教学稿，非单篇受控感官实验"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Right side: smiling NYC water tower pouring into a gooseneck kettle beside a flat-bottom dripper. Empty upper-left for speech bubbles. No text in the image.",
      "image_alt": "右边一只微笑的纽约水塔往鼠尾草绿手冲壶里倒水，旁边是平底滤杯；左侧奶油色纸面留白给气泡。",
      "bubbles": [
        {
          "text": "纽约水\n能冲吗？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "能。偏软\n**先测准时间**",
          "x": 3,
          "y": 42,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "纽约水 vs 靶心（大致）",
        "steps": [
          {
            "label": "碱度偏低 · 酸更易露",
            "color": "#D9BE55"
          },
          {
            "label": "硬度约 32 · 可冲",
            "color": "#9CAF94"
          },
          {
            "label": "别软化抽空",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "能冲",
      "image": "images/2026-10-16.png",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（GenerateImage）"
    },
    {
      "date": "2026-10-17",
      "code": "PO2",
      "branch": "注水",
      "level": "入门",
      "lesson_no": 13,
      "title": "分段注水与流速",
      "summary": "水穿过粉床，靠的是粉床上方那层水的重量往下压。段与段之间水位一落，往下压的力就小，水流变慢、也更不均匀：有的粉被绕开（萃取不足），有的通道被冲得太多（萃取过度），杯里就容易又酸又涩。所以分段注水真正要管的是：每段注得稳不稳、段间隔里粉床有没有露出来。今天配方不动，只练「水位不落底」。",
      "body": "**先说机制。** 手冲是渗滤：水靠重力穿过粉床。推它往下走的，是粉床上方那层水的重量；挡它的，是粉床的阻力。Coffee ad Astra 的 Jonathan Gagné 引用了一篇粉床流体模拟论文：流速太低时，水在粉床里走得不均匀，一些粉团被水流绕开，这部分就萃取不足。他据此推测，连续注水可能比两段注水萃取更均匀，因为它省掉了段间「水位低、往下压的水少、流速慢」的那段时间。他也写到：段数越多，萃取越不均匀，除非把研磨调粗来补偿——一是水位低的时间更多，二是粉层降温、水更粘。（这些是作者基于模拟的推论，不是定论。）\n\n**再说注水本身。** 注水也是搅动。Barista Hustle 的测试里，用 Hario Buono 壶要慢到约 3 ml/秒，水柱才接近垂直；平常的流速下水柱总带一点弧度，会把粉床推成斜面。壶嘴贴近液面，冲击和湍流小；所以他们建议注完水后再轻轻搅动或摇一下，把粉床整平。\n\n**放回你的杯子。** 你用的是 Blue Bottle 4 段（每段约 90–100 g，0:00 / 0:40 / 1:10 / 1:40 开始），段间隔只有 30 秒左右，本来就不算「多段慢等」。第 1 杯 S3 7.0 总时间约 2:30、偏酸单薄；第 2 杯 6.6 约 3:45 但没按 Timer，是估计值。这说明现在最大的不确定不是研磨，而是计时和注水节奏。今天不改变量，只把注水做稳：每段一口气、细流、绕小圈注完，下一段开始前粉床上始终留着一层水，不让它露出来。均匀一点的萃取，正好对你的口味：少一点「尖酸 + 涩」，多一点圆和饱满。",
      "takeaways": [
        "推水往下走的是粉床上方的水重。段间水位落底 → 压力小、流速慢 → 萃取不均（又酸又涩）。",
        "段数越多越容易不均，除非调粗补偿；Blue Bottle 4 段间隔约 30 秒，不算多，先把它做稳。",
        "壶嘴贴近液面、细流绕小圈；最后一段注完轻摇滤杯把粉床整平。今天不改变量，先测准总时间。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 每段：壶嘴放低、细流、绕小圈，一口气注到目标克数。下一段开始前看一眼——粉床上还有水吗？露出来了就记一句「第几段露床」。\n5. 第 4 段注完，端起滤杯轻轻转一圈，让粉床变平。滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。\n6. 热着小口尝：酸是尖还是圆？醇厚度够不够丝滑？",
      "sources": [
        {
          "label": "Jonathan Gagné · Extraction Uniformity and Channeling（Coffee ad Astra，2019-10-04）",
          "url": "https://coffeeadastra.com/2019/10/04/extraction-uniformity-and-channeling/",
          "reliability": "中高 · 物理学家解读粉床流体模拟论文；连续注水、多段注水的结论作者自己标为推测"
        },
        {
          "label": "Barista Hustle · P 1.06 The Mechanics of Pouring",
          "url": "https://www.baristahustle.com/lesson/p1-06-the-mechanics-of-pouring/",
          "reliability": "中高 · 教学课程，含自家手冲壶流速测试（约 3 ml/s 才接近垂直水柱）"
        },
        {
          "label": "Manual Coffee Brewing · Pulse Pouring vs. Continuous Pouring",
          "url": "https://manualcoffeebrewing.com/intro-to-pouring-techniques-pulse-pouring-and-continuous-pouring/",
          "reliability": "中 · 个人博客经验；用于分段注水的定义和常见每段 50–100 mL / 约 4 段"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A smiling sage-green gooseneck kettle pours a thin steady stream into a smiling flat-bottom dripper on a glass server; a smiling hand grinder and small scale on the right. Empty top-center and upper-right paper for speech bubbles. No text in the image.",
      "image_alt": "左边一只微笑的鼠尾草绿手冲壶细流注进微笑的平底滤杯，下面是玻璃分享壶；右边是微笑的手摇磨豆机和小秤；上方中间留白给气泡。",
      "bubbles": [
        {
          "text": "段与段之间\n要等多久？",
          "x": 38,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "别让粉床\n**露出来**",
          "x": 62,
          "y": 20,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "段间水位（大致）",
        "steps": [
          {
            "label": "露床 · 流慢不均",
            "color": "#D9BE55"
          },
          {
            "label": "薄薄一层水 · 稳",
            "color": "#9CAF94"
          },
          {
            "label": "满杯溢边 · 易绕流",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "不露床",
      "image": "",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加（GenerateImage）"
    },
    {
      "date": "2026-10-18",
      "code": "GR3",
      "branch": "研磨",
      "level": "进阶",
      "lesson_no": 14,
      "title": "细粉与均匀度",
      "summary": "研磨不是一个粒径，而是一整组粒径分布：同一刻度仍会同时产生细粉与较大颗粒。细粉贡献很大表面积，也会改变粉床阻力。2024 年 espresso 实验发现：细粉比例增加会降低渗透性、拉长萃取时间，但并未发现高细粉样品必然更难喝——所以「细粉越少越好」「磨得越细一定越苦」都过度简化。均匀度的价值是减少颗粒间萃取差异、让配方更可控，不是追求零细粉。你的 S3 是锥刀、Giant Steps 是深烘且已养到第 32 天，本来就会偏多细粉；今天配方不动，先把总时间测准，再观察粉里有没有明显大小差异。",
      "body": "**刻度不是一个数，是一条分布。** Coffee ad Astra 把一杯手冲想成：每一种粒径各自冲出一小杯，再混进你的杯子。分布宽，就相当于很多萃取不足的颗粒和一些萃取过度的细粉叠在一起。高品质磨豆机的意义，是把这条分布收窄，让平均萃取率可以推得更高，还不至于先被干涩拖垮。\n\n**细粉主要改的是渗透性。** 2024 年 *Scientific Reports*（Smrke 等）在 espresso 里系统加细粉（<100 µm）：细粉越多，粉床渗透性越低、流速越慢、总时间越长；但对萃取效率的额外贡献似乎不大。感官上，他们也没看到「细粉多 = 一定难喝」。结论限于压力萃取条件，不能直接抄到手冲的克数——但机制可以借：手冲里细粉同样会堵滤纸孔隙、拖慢滴滤，也会贡献更大表面积。\n\n**细粉不是越少越好。** Scott Rao 的「适中」说：细粉太多，局部堵死 → 通道 → 干涩；细粉太少，颗粒之间空隙过大 → 水走捷径，同样会把涩味大分子带出来。锥刀一般比平刀产更多细粉；深烘、偏干的豆也更容易碎出细粉。你的 Timemore S3 + Giant Steps（深烘拼配，养豆第 32 天）正好落在「细粉偏多」这一侧——这不是故障，是起点。\n\n**放回你的杯子。** 第 1 杯 S3 7.0、总时间约 2:30，偏酸单薄；第 2 杯 6.6、约 3:45 但没按 Timer。还没测准真实总时间之前，不要为了「去细粉」去筛粉或换磨——那会一次动好几个变量。今天只做两件事：按 Timer 把总时间测进 3:00–3:15；磨完粉看一眼分布，建立直觉。",
      "takeaways": [
        "同一刻度 = 细粉 + 主峰 + 大颗粒的混合；杯里是它们的平均。",
        "细粉主要降低渗透性、拖慢流速；2024 espresso 实验未证明「细粉多必然难喝」。",
        "适中的细粉让空隙更均匀；过少或过多都可能带来干涩。S3 锥刀 + 深烘 Day 32 → 细粉偏多是常态。"
      ],
      "try_today": "1. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。\n2. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n3. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n4. 磨完粉后捏一点在白纸上看一眼：有没有像面粉一样的细粉，和像粗海盐的大颗粒混在一起？不用筛、不用另做一杯——只是建立「分布」的直觉。\n5. 第 4 段注完轻摇滤杯整平粉床。滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。热着小口尝：酸是尖还是圆？有没有干涩？",
      "sources": [
        {
          "label": "Smrke et al. · The role of fines in espresso extraction dynamics（Scientific Reports, 2024）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10920694/",
          "reliability": "高 · 同行评审原始实验；结论限于所测 espresso 条件，不能直接当手冲定量结论"
        },
        {
          "label": "Jonathan Gagné · How to Brew Better Coffee with a V60 · Grind Size and Uniformity（Coffee ad Astra, 2018）",
          "url": "https://coffeeadastra.com/2018/11/30/brewing-better-coffee/",
          "reliability": "中高 · 物理学家博客；粒径分布图与「杯是多种粒径的混合平均」机制写得清楚"
        },
        {
          "label": "Scott Rao · The happy medium amount of fines（2023）",
          "url": "https://www.scottrao.com/blog/happymediumfines",
          "reliability": "中高 · 经验推测 + 引用 Gagné；提出细粉过少/过多都会带来涩感的「适中」说"
        },
        {
          "label": "Barista Hustle · The Grinder Paper: Explained（2017）",
          "url": "https://www.baristahustle.com/the-grinder-paper-explained/",
          "reliability": "中高 · 解读 Scientific Reports 研磨论文；细粉贡献绝大部分表面积"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A smiling Timemore-style conical hand grinder pours mixed-size grounds onto white paper — tiny flour-like fines mixed with larger coarse-salt particles, some cute faces. Smiling flat-bottom dripper and gooseneck kettle lower right. Large empty upper-left/top-center for speech bubbles. No text in the image.",
      "image_alt": "微笑的手摇磨豆机把大小不一的咖啡粉倒在白纸上，细粉和大颗粒混在一起；右下角是微笑的平底滤杯和手冲壶；左上留白给气泡。",
      "bubbles": [
        {
          "text": "细粉是不是\n越少越好？",
          "x": 8,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "先看**分布**\n别急着筛",
          "x": 52,
          "y": 18,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "细粉量（大致）",
        "steps": [
          {
            "label": "太少 · 空隙大",
            "color": "#D9BE55"
          },
          {
            "label": "适中 · 空隙匀",
            "color": "#9CAF94"
          },
          {
            "label": "太多 · 易堵易涩",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "看分布",
      "image": "",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩；气泡由网页叠加。本回合 executor 无 cursor GenerateImage，图留空占位。"
    },
    {
      "date": "2026-10-19",
      "code": "OR1",
      "branch": "产区",
      "level": "入门",
      "lesson_no": 15,
      "title": "咖啡带与主要产区",
      "summary": "「咖啡带」是南北回归线之间那一圈，但真正画出边界的是温度，不是纬度。阿拉比卡最适年均约 18–21 °C，怕霜冻，也怕长期 30 °C 上下的高温。赤道附近太热，所以好咖啡多长在热带高地，用海拔换凉爽。你的 Giant Steps 来自乌干达、巴布亚新几内亚和苏门答腊，三个都贴着赤道。",
      "body": "**带子是温度画出来的。** NOAA 的整理说，阿拉比卡占全球咖啡产量约 70%，最适温度 18–21 °C，年均最多能忍到约 24 °C。再热，果实成熟会加快，品质反而下降；长期 30 °C 上下会伤树。CIAT 与 World Coffee Research 的研究（Bunn 等，PLOS ONE 2015）给的经济门槛是：年均约 20 °C、年降雨 1200 mm 以上；霜冻几天就能冻伤甚至冻死植株。所以「回归线之间」只是粗框。他们统计，北纬 30° 到南纬 33° 这一大圈里，真正适合阿拉比卡的土地只占约 7.2%。\n\n**赤道附近靠海拔降温。** 同一研究里，适合阿拉比卡的土地海拔中位数约 1024 m。最稳定的一类叫「恒温型」：几乎没有季节温差，海拔中位数约 1575 m，集中在哥伦比亚、埃塞俄比亚、肯尼亚和印尼这类赤道高地。巴西南部在热带边缘，季节温差大，要防霜。海拔为什么改变风味，明天 OR2 细讲。\n\n**「产区味」是一个打包。** 气候、品种、处理法会一起写进豆子。Kenneth Davids（Coffee Review）认为，苏门答腊那种醇厚度高、酸低的性格，更多来自当地特殊的处理和分段干燥，而不只是土壤和气候。处理法在 10/21 的 PR1 讲。\n\n**放回你的杯子。** Giant Steps 是乌干达、巴布亚新几内亚、苏门答腊的有机拼配，再烘到深烘，本来就是冲着低酸、厚重去的。所以第 1 杯的偏酸，更可能是萃取不足（总时间 2:30），不是产地的问题。今天配方仍不改，先把第 3 杯的总时间测准。",
      "takeaways": [
        "咖啡带的真正边界是温度：阿拉比卡最适约 18–21 °C，怕霜冻，也怕长期 30 °C 上下。",
        "赤道附近用海拔换凉爽：适合的土地海拔中位数约 1024 m，最稳定的「恒温型」高地约 1575 m。",
        "产区味 = 气候 + 品种 + 处理法。Giant Steps（乌干达 + 巴新 + 苏门答腊，深烘）天生偏低酸厚重；偏酸先查萃取。"
      ],
      "try_today": "1. 冲之前看一眼豆袋：上面写了哪些产地？和「乌干达、巴布亚新几内亚、苏门答腊」一致吗？记一句。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。\n3. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n4. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n5. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。热着小口喝：是巧克力、可可那种低沉的味道多，还是酸多？",
      "sources": [
        {
          "label": "NOAA Climate.gov · Climate & Coffee（2015，Kew 的 Aaron Davis 审阅）",
          "url": "https://www.climate.gov/news-features/climate-and/climate-coffee",
          "reliability": "高 · 美国政府气候机构科普，经植物学家审阅；温度数字有出处"
        },
        {
          "label": "Bunn et al. · Multiclass Classification of Agro-Ecological Zones for Arabica Coffee（PLOS ONE, 2015）",
          "url": "https://doi.org/10.1371/journal.pone.0140490",
          "reliability": "高 · 同行评审，CIAT 与 World Coffee Research 合作；基于 3545 个阿拉比卡产地格点"
        },
        {
          "label": "Kenneth Davids · Sumatra Coffees（Coffee Review, 1998）",
          "url": "https://www.coffeereview.com/sumatras/",
          "reliability": "中 · 资深杯测师的实地观察与观点，年代较早；「处理法决定苏门答腊性格」是他的判断，不是实验结论"
        },
        {
          "label": "Good Eggs · Blue Bottle Giant Steps 商品页",
          "url": "https://www.goodeggs.com/bluebottlecoffeessfbay/giant-steps-coffee-beans/5b7f30310d3d20000fa71123",
          "reliability": "中 · 第三方零售页转述 Blue Bottle 的产地信息；Blue Bottle 官网今天拒绝访问，未能直接核对"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A hand-drawn globe with a soft green band around the middle between the tropics (the coffee belt), cute smiling coffee cherry plants dotted along the band. Lower right: a smiling kraft coffee bag holding a magnifying glass and a smiling pour-over dripper look up at the globe. Large empty upper-left/top-center for speech bubbles. No text in the image.",
      "image_alt": "手绘地球仪，中间绕着一条绿色的咖啡带，带上有一排微笑的咖啡果苗；右下角是拿着放大镜的牛皮纸豆袋和微笑的手冲滤杯，抬头看着地球；左上留白给气泡。",
      "bubbles": [
        {
          "text": "咖啡为什么\n只长在这一圈？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "不是纬度\n是**温度**",
          "x": 60,
          "y": 8,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "年均温度（阿拉比卡）",
        "steps": [
          {
            "label": "太冷 · 怕霜冻",
            "color": "#9CB3C4"
          },
          {
            "label": "约 18–21 °C · 最适",
            "color": "#9CAF94"
          },
          {
            "label": "太热 · 熟太快",
            "color": "#C8794A"
          }
        ]
      },
      "try_big": "看产地",
      "image": "",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩已生成，但图片文件今天没有落到 box 上，image 先留空（占位）。"
    },
    {
      "date": "2026-10-20",
      "code": "OR2",
      "branch": "产区",
      "level": "入门",
      "lesson_no": 16,
      "title": "海拔与风味",
      "summary": "海拔本身不加风味，它改的是温度：越往上越凉，咖啡果熟得越慢，种子有更多时间存糖和风味前体，豆子也往往更致密。但「多高才算高」要看纬度：赤道附近要 1000–2000 m 才够凉，离赤道远的地方几百米就够。研究还显示，海拔的效果常被遮荫和处理法改写，不是一条直线。",
      "body": "**海拔是温度的代号。** Barista Hustle 引用农学家 Leonardo Henao：白天约 17–23 °C 时，阿拉比卡的代谢和往种子里存糖最顺；在热带，这个温度多半要到海拔 1000–2000 m 才有。巴西农场主 Luiz Saldanha 说得更直接：高海拔本身不是品质的原因，降温才是。白天光合作用，夜里低温让代谢放慢，糖和有机酸才存得住。\n\n**熟得慢，存得多。** Worku 等（Food Research International 2018，埃塞俄比亚 1150–1820 m、108 个样本）在引言里总结：低温拉长果实成熟期，风味前体积累更多。他们测到：每升高 100 m，绿原酸约少 1.23 g/kg，咖啡因约少 0.12 g/kg；蔗糖随海拔增加，但只在水洗豆里显著；酸质只在遮荫种植时随海拔上升。Hu 等（Foods 2024，云南普洱 930–1520 m）发现：越高，坚果、烘烤类香气越少，焦糖、甜香越多；杯测的酸质和醇厚度几乎不随海拔变。\n\n**同一个数字，要配纬度读。** Saldanha 的农场在南纬 23.25°，只有 600–750 m，靠秋冬降温；他说同样 600 m 放在赤道附近的哥伦比亚，完全是另一回事。\n\n**放回你的杯子。** Giant Steps 的三个产地（乌干达、巴布亚新几内亚、苏门答腊）都贴着赤道，得靠海拔降温。但我今天打开的来源都没有给出这三处的具体海拔，所以不报数字。深烘会盖掉不少产地差别；对你要的低酸、丝滑、柔和，烘焙度和萃取比海拔更直接。配方仍不改，先把第 3 杯的总时间测准。",
      "takeaways": [
        "海拔是温度的代号：热带要 1000–2000 m 才有白天约 17–23 °C。凉 → 果实熟得慢 → 种子存的糖和风味前体更多，豆子往往更致密。",
        "海拔要配纬度读：离赤道越远，降到同样温度需要的海拔越低。同样 600 m，在回归线附近和在赤道附近完全不同。",
        "海拔不是一条直线：埃塞俄比亚研究里蔗糖只在水洗豆里随海拔显著增加、酸质只在遮荫时上升；普洱研究里酸质和醇厚度几乎不变。想要低酸柔和，先看烘焙度和萃取。"
      ],
      "try_today": "1. 早上冲。下午不喝咖啡（10/2 下午那杯让你熬到凌晨 2 点）。\n2. 冲之前看豆袋：有没有写海拔（m 或 masl）？有就记下数字；没有就记「没写」。\n3. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。\n4. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n5. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n6. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。热着小口喝：焦糖、可可那种甜和低沉多，还是酸多？",
      "sources": [
        {
          "label": "Worku et al. · Effect of altitude on biochemical composition and quality of green arabica coffee beans can be affected by shade and postharvest processing method（Food Research International, 2018）",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S0963996917307858",
          "reliability": "高 · 同行评审，108 个埃塞俄比亚样本，给出每 100 m 的量化变化；今天只读到摘要、引言和部分正文预览"
        },
        {
          "label": "Hu et al. · The Growing Altitude Influences the Flavor Precursors, Sensory Characteristics and Cupping Quality of the Pu’er Coffee Bean（Foods, 2024）",
          "url": "https://doi.org/10.3390/foods13233842",
          "reliability": "中高 · 同行评审开放全文；但只采了一个村、5 个海拔点、单一品种，作者自己承认样本少"
        },
        {
          "label": "Barista Hustle · T 1.03 Altitude and Latitude — Interview with Willem Boot",
          "url": "https://www.baristahustle.com/lesson/t-1-03-altitude-and-latitude-a-balancing-act/",
          "reliability": "中高 · 专业咖啡教育平台，引用文献和农学家；访谈里「酸随海拔升高」是 Boot 的推测，他说自己没测过"
        },
        {
          "label": "Barista Hustle · T 1.03.1 Coffee Farming at High Latitudes — Interview with Luiz Roberto Saldanha",
          "url": "https://www.baristahustle.com/lesson/t-1-03-1-coffee-farming-at-high-latitudes-interview-with-luiz-roberto-saldanha/",
          "reliability": "中 · 一线农场主兼 Q Grader 的经验观点；「降温才是原因」「越高豆子越致密」没有附数据"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A misty mountain summit with a calm, smiling coffee cherry resting in cool fog; below, a sleepy, sweaty coffee cherry lounging in a warm sunny valley; a winding path connects them down the slope. Bottom-right: a curious pour-over dripper character looking up the mountain. Large empty space upper-left / top-center for speech bubbles. No text in the image.",
      "image_alt": "手绘水彩山景：雾气缭绕的山顶上，一颗神情安静、微笑的咖啡果；山下阳光很暖的山谷里，一颗昏昏欲睡的咖啡果；一条弯弯的小路连着上下。右下角一只好奇的手冲滤杯抬头看山；左上留白给气泡。",
      "bubbles": [
        {
          "text": "同样是咖啡果\n山顶和山谷差在哪？",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "**凉**一点\n熟得**慢**一点",
          "x": 44,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "热带海拔与成熟（大致）",
        "steps": [
          {
            "label": "低海拔 · 热 · 熟得快",
            "color": "#C8794A"
          },
          {
            "label": "约 1000–2000 m · 白天约 17–23 °C",
            "color": "#9CAF94"
          },
          {
            "label": "太高 · 太冷 · 怕霜冻",
            "color": "#9CB3C4"
          }
        ]
      },
      "try_big": "看海拔",
      "image": "",
      "tag": "",
      "illustration_note": "方向 A 手绘水彩已生成，但图片文件今天没有落到 box 上，image 先留空（占位）。"
    },
    {
      "date": "2026-10-21",
      "code": "PR1",
      "branch": "处理法",
      "level": "入门",
      "lesson_no": 17,
      "title": "水洗 vs 日晒",
      "summary": "水洗和日晒的区别，不在于晒不晒太阳，而在于干燥时果肉还在不在种子外面。水洗先去掉果皮、果肉，再发酵、洗掉果胶，只带羊皮层干燥；日晒把整颗果实一起晒干，最后再脱壳。所以水洗常更干净、酸质更清楚；日晒常醇厚度更高、酸更低、甜更浓，也可能带酒香或发酵感。",
      "body": "**差在「干燥时包着什么」。** 美国咖啡协会（NCA）讲得很直白：日晒是果实整颗不剥，摊开晒到含水约 11%（可能要好几周），再一次脱掉干果皮、果肉和羊皮层；水洗是先去果肉，按重量在水渠里分选，再在发酵池里泡 12–48 小时，让酶把果胶分解掉，洗净后只带羊皮层干燥（日晒或机器干燥都行），同样干到约 11%。所以「水洗豆」也可以是晒干的。\n\n**机制：果肉在不在，决定了种子接触到什么。** 日晒豆在几周的干燥里一直包在糖分高的果肉里，杯里更容易出现熟果、果酱、酒香；水洗豆早早和果肉分开，NCA 说它只能靠生长期自己存下的糖和养分出风味，所以更能显出产地本身，常被形容为「干净」，带花香、柑橘或偏酸的调性。\n\n**杯里的倾向。** Origin Coffee Roasters 的咖啡主管 Stephen Gray 在 Perfect Daily Grind 的采访里总结：水洗通常酸更多、更干净、风味更清晰、醇厚度较弱；日晒通常醇厚度更高、酸更低、甜更浓，但清晰度和层次少一些，还可能有「酒感」或「funk」。StoneX 的品质经理 Neil Oney 提醒：发酵味越重，越容易两极化。\n\n**放回你的杯子。** 你要的是低酸、丝滑、饱满。按这个倾向，干净的日晒豆更接近你的口味；但发酵味重的日晒你可能不喜欢。Giant Steps 是深烘拼配，Notion 里没记处理法，我今天也没查到，所以不猜。深烘本身会压低酸、盖住处理法的差别。下一袋候选 Dorado 是水洗，它的饱满是靠产地和烘焙，不是靠处理法。",
      "takeaways": [
        "区别在干燥时外面包着什么：日晒整颗果实一起干，干后再脱壳；水洗先去果肉、发酵 12–48 小时洗掉果胶，只带羊皮层干燥。两种都要干到含水约 11%。",
        "常见倾向：水洗更干净、酸质更清楚、醇厚度较弱；日晒醇厚度更高、酸更低、甜更浓，可能带酒香或发酵感。这是倾向，不是品质高低。",
        "想要低酸、饱满：可以优先试干净的日晒；但豆袋写「发酵感重」「酒香」的要小心。产地、烘焙度、冲煮的影响同样大，别只看处理法下结论。"
      ],
      "try_today": "1. 早上冲。下午不喝咖啡（10/2 下午那杯让你熬到凌晨 2 点）。\n2. 冲之前看豆袋：有没有写处理法（washed / natural / honey）？有就记下；没有就记「没写」。\n3. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。\n4. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n5. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n6. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**）。热着和放凉后各喝一口，只记三件事：香气像鲜果/花，还是熟果/可可？酸质清楚还是低沉？口感轻还是饱满？",
      "sources": [
        {
          "label": "National Coffee Association · About Coffee — Processes",
          "url": "https://www.aboutcoffee.org/beans/processes/",
          "reliability": "高 · 美国咖啡行业协会的基础科普，步骤和数字（含水约 11%、发酵 12–48 小时）清楚；风味描述较概括"
        },
        {
          "label": "Perfect Daily Grind · Washed vs natural processing: Why specialty coffee shouldn’t have a favourite（2024-07-08）",
          "url": "https://perfectdailygrind.com/2024/07/washed-vs-natural-processing-favouritism-in-specialty-coffee/",
          "reliability": "中高 · 行业媒体采访烘焙商咖啡主管和生豆贸易商品质经理；是经验总结，不是对照实验"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Left: a neat coffee seed in a thin parchment jacket stepping out of a wooden water bucket. Right: a plump whole red coffee cherry lounging happily on a raised drying bed. Bottom-right: a curious pour-over dripper character watching. Large empty space upper-left / top-center for speech bubbles. No text in the image.",
      "image_alt": "手绘水彩：左边一颗穿着薄薄羊皮层外衣的咖啡豆正从木桶里跨出来；右边一颗整颗的红色咖啡果躺在晾晒架上晒太阳，很满足；右下角一只手冲滤杯好奇地看着它们。左上留白给气泡。",
      "bubbles": [
        {
          "text": "同一颗咖啡果\n为什么一个清爽、一个饱满？",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "看干燥时\n**果肉还在不在**",
          "x": 44,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "处理法与杯中倾向（大致）",
        "steps": [
          {
            "label": "水洗 · 干净 · 酸质清楚",
            "color": "#9CB3C4"
          },
          {
            "label": "蜜处理 · 介于两者之间",
            "color": "#D9B86A"
          },
          {
            "label": "日晒 · 饱满 · 酸低 · 熟果",
            "color": "#B5654A"
          }
        ]
      },
      "try_big": "看处理法",
      "image": "images/2026-10-21.png",
      "tag": ""
    },
    {
      "date": "2026-10-22",
      "code": "PR2",
      "branch": "处理法",
      "level": "入门",
      "lesson_no": 18,
      "title": "蜜处理与厌氧",
      "summary": "蜜处理是水洗和日晒中间那一档：去掉果皮，但把一部分黏糊糊的果胶层留在种子上一起干燥，留得越多越接近日晒，甜感和醇厚度通常越高。厌氧说的不是「去掉哪层」，而是发酵时把咖啡关进密封容器、断开氧气；氧气一少，参与发酵的微生物换了一批，杯里常出现乳酸般的酸、更强的风味和更厚的口感。",
      "body": "**蜜处理：控制的是「留多少果胶」。** Perfect Daily Grind（2025-01）的解释：先把果皮去掉，留下黏稠的果胶层（mucilage，「蜜」这个名字就来自它的黏感），然后带着它干燥。常见的颜色大致对应留下的比例：白蜜约 10%（接近水洗）、黄蜜约 25%、红蜜约 50%、黑蜜 75–100%（最接近日晒）。留得越多，干燥时种子周围的糖越多，通常越甜。美国咖啡协会（NCA）补一句：果胶去得多，就更像水洗；留得多，就更像日晒。\n\n**颜色不是标准。** 同一篇里生豆贸易商 DRWakefield 的 Jamie Treby 说：果胶比例、发酵和干燥时间每家都不同，「一个产区的红蜜，可能是另一家的黄蜜或黑蜜」。所以豆袋上写「红蜜」，只能当方向，不能当参数。他还提到，蜜处理在阿拉比卡上常被用来**柔化酸质**——这正对你的口味。\n\n**厌氧：控制的是「有没有氧气」。** Coffee Review（2021）的定义：采摘后不久就把果实或豆子关进密封罐或袋子，发酵产生的 CO₂ 越积越多，进一步挤走氧气；单向阀让多余的 CO₂ 出去、不让空气进来。密封通常约 1–6 天，越久影响越明显。机制是：有氧时，喜氧的酵母占上风，带来水果和酒香；缺氧时酵母受抑制，细菌更活跃，常产出乳酸，杯里会有酸奶、奶酪般的「乳酸调」。之后再按日晒、水洗或蜜处理去干燥，于是有「厌氧日晒」「厌氧水洗」「厌氧蜜处理」；往罐里额外打 CO₂ 的叫「二氧化碳浸渍」（carbonic maceration）。\n\n**放回你的杯子。** Coffee Review 测的 43 支厌氧豆，普遍「强度更高、口感更饱满、常常更甜」，但那股乳酸般的酸和发酵感很两极。你要低酸、丝滑、柔和：红蜜、黑蜜是值得试的方向；厌氧先在咖啡馆点一杯试，别一上来买一整袋。Treby 提到「厌氧蜜处理」能把过重的发酵感收成「复杂但柔和」，这是一个折中选项。Giant Steps 是深烘拼配，处理法没记录，今天不猜。",
      "takeaways": [
        "蜜处理 = 去果皮、留部分果胶一起干燥。白蜜约 10%、黄蜜约 25%、红蜜约 50%、黑蜜 75–100%；留得越多越像日晒，通常越甜、越饱满。",
        "颜色没有统一标准：每家的果胶比例、发酵和干燥时间都不同。豆袋上的「红蜜」只说明方向。",
        "厌氧 = 密封发酵、断氧。酵母受抑制、细菌更活跃，常带乳酸般的酸和更强的风味；口感常更厚，但风格两极。适合你的顺序：先试红蜜/黑蜜，厌氧先在咖啡馆试一杯。"
      ],
      "try_today": "1. 早上冲。下午不喝咖啡（10/2 下午那杯让你熬到凌晨 2 点）。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。今天不改变量，先把第 3 杯真正冲出来、测准总时间。\n3. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n4. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n5. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**），语音记一句口感就行。\n6. 下次路过精品咖啡馆，看菜单上有没有 honey / anaerobic：有的话点一杯，只记一件事——酸是「柔和」还是「像酸奶」。",
      "sources": [
        {
          "label": "Perfect Daily Grind · How honey processing is evolving（2025-01-08）",
          "url": "https://perfectdailygrind.com/2025/01/how-honey-processing-is-evolving-in-specialty-coffee/",
          "reliability": "中高 · 行业媒体采访生豆贸易商和 Cup of Excellence 获奖生产者；颜色比例是行业常见说法，文中也明说没有统一标准"
        },
        {
          "label": "Coffee Review · Fun With Ferment: Anaerobically Processed Coffees（Kenneth Davids，2021-05-11）",
          "url": "https://www.coffeereview.com/anaerobically-processed-coffees/",
          "reliability": "中高 · 资深评测机构，对术语和机制解释清楚；风味结论来自 43 支样品的杯测，不是对照实验"
        },
        {
          "label": "National Coffee Association · About Coffee — Processes",
          "url": "https://www.aboutcoffee.org/beans/processes/",
          "reliability": "高 · 美国咖啡行业协会的基础科普；蜜处理部分较概括"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Left-center: a coffee bean in a glossy golden sticky honey-like coat resting on a raised drying bed under a shade cloth. Right: a sealed stainless-steel fermentation tank with an airlock on top and a cheeky coffee cherry peeking from a porthole. Bottom-right: a curious pour-over dripper character watching. Large empty space upper-left / top-center for speech bubbles. No text in the image.",
      "image_alt": "手绘水彩：左边一颗裹着金黄色黏亮果胶的咖啡豆，盖着遮阳布躺在晾晒架上；右边一只密封的不锈钢发酵罐，顶上有单向阀，一颗咖啡果从圆窗里探头；右下角一只手冲滤杯好奇地看着。左上留白给气泡。",
      "bubbles": [
        {
          "text": "蜜处理和厌氧\n到底差在哪？",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "一个看**留多少果胶**\n一个看**有没有氧气**",
          "x": 36,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "果胶留得越多（大致）",
        "steps": [
          {
            "label": "白蜜 ~10% · 接近水洗",
            "color": "#C9D3C0"
          },
          {
            "label": "黄蜜 ~25%",
            "color": "#E3C77A"
          },
          {
            "label": "红蜜 ~50% · 更甜更厚",
            "color": "#C4774F"
          },
          {
            "label": "黑蜜 75–100% · 接近日晒",
            "color": "#6E3B2E"
          }
        ]
      },
      "try_big": "看果胶",
      "image": "images/2026-10-22.png",
      "tag": ""
    },
    {
      "date": "2026-10-23",
      "code": "VA1",
      "branch": "豆种",
      "level": "入门",
      "lesson_no": 19,
      "title": "阿拉比卡与罗布斯塔",
      "summary": "阿拉比卡和罗布斯塔不是同一种豆的高低两档，而是两个物种：Coffea arabica 和 Coffea canephora。阿拉比卡长在凉爽高地、自己给自己授粉；罗布斯塔长在湿热低地、必须和别的树杂交，更耐病。生豆里，罗布斯塔的咖啡因约是阿拉比卡的 1.8 倍（2.3% 对 1.3%），绿原酸更多；阿拉比卡的油脂和碳水化合物更多。",
      "body": "**两个物种，两种活法。** Elsevier《Comprehensive Natural Products II》里 Oestreich-Janzen 的「Chemistry of Coffee」（2010）把两者并排列了出来：阿拉比卡有 44 条染色体，自花授粉，种在约 950–1950 m 的热带高地，喜欢 15–24 °C；罗布斯塔（学名 *C. canephora*）是 22 条染色体的二倍体，必须异花授粉，种在低地（约 250–1500 m），能忍 18–36 °C。更有意思的是：阿拉比卡本身被认为是两个祖先杂交来的，其中父本一侧就接近 canephora。所以罗布斯塔不是「外人」，算是阿拉比卡的亲戚。\n\n**名字就是它的卖点。** 19 世纪末叶锈病从锡兰一路扫到印尼，比利时人推广的这种咖啡更抗病、对温湿度和海拔要求更低，于是被叫作「Robusta」（强健）。World Coffee Research（2024）的数据：1990 年代初以来，罗布斯塔在全球产量里的占比从 25% 涨到 40%；越南、巴西、印尼、乌干达、印度、科特迪瓦六国产了 95%。乌干达出口里 80% 是罗布斯塔。\n\n**杯里的差别从成分来。** 同一张表（生豆，按干重）：咖啡因 1.3% 对 2.3%；绿原酸 8.1% 对 9.9%；油脂 15.2% 对 9.4%；碳水化合物 53.7% 对 50.7%。烘焙后，罗布斯塔留下的绿原酸仍更多（3.8% 对 2.5%）。WCR 的概括是：罗布斯塔冲出来常常酸更低、苦更重、更「厚」，带吡嗪类的泥土气。注意一个反直觉的点：同一来源说，咖啡因纯品虽然苦，但在咖啡的苦味里只占小头。苦和土气主要不是咖啡因造成的。\n\n**放回你的杯子。** 那篇来源说，正常冲煮几乎会把咖啡因全部带进杯里，咖啡因在成年男性体内的半衰期约 2.5–4.5 小时。按平均含量粗算，你那 30 g 粉如果是纯阿拉比卡，一杯就有约 360 mg；换成纯罗布斯塔，约翻一倍。这就是为什么 10/2 下午那一杯能让你熬到凌晨 2 点。纸面上，罗布斯塔「低酸、厚」挺合你的口味，但代价是更苦、更土、咖啡因更猛。想尝的话，在咖啡馆点一杯标明 fine robusta 的就好，WCR 说发酵处理过的罗布斯塔更干净。Giant Steps 产地里有乌干达，但我今天没查到它的物种标注，所以不猜它有没有罗布斯塔。",
      "takeaways": [
        "阿拉比卡与罗布斯塔是两个物种：阿拉比卡 44 条染色体、自花授粉、凉爽高地；罗布斯塔 22 条染色体、必须杂交、湿热低地、更抗病。",
        "生豆成分：咖啡因 1.3% 对 2.3%，绿原酸 8.1% 对 9.9%，油脂 15.2% 对 9.4%。罗布斯塔常更低酸、更苦、更厚、带泥土气。",
        "咖啡因几乎全进杯：30 g 纯阿拉比卡粗算约 360 mg，罗布斯塔约翻倍；半衰期 2.5–4.5 小时，所以咖啡只在早上喝。"
      ],
      "try_today": "1. 早上冲。下午不喝咖啡（今天的课说明了原因：咖啡因几乎全进杯，半衰期 2.5–4.5 小时）。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。今天不改变量，先把第 3 杯真正冲出来、测准总时间。\n3. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n4. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n5. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**），语音记一句口感就行。\n6. 看一眼 Giant Steps 袋子背面：有没有写 100% arabica？拍给我，我们就知道它的底细了。",
      "sources": [
        {
          "label": "Oestreich-Janzen · 3.25 Chemistry of Coffee（Comprehensive Natural Products II, Elsevier, 2010）",
          "url": "https://booksite.elsevier.com/brochures/conap2/PDFs/Vol3_Chemistry_of_Coffee_lr.pdf",
          "reliability": "高 · 学术参考书章节；成分表是多篇文献的平均值，单支豆会上下浮动"
        },
        {
          "label": "World Coffee Research · The roots of Robusta（Maeve Holler & Robert Kawuki，2024-11-01）",
          "url": "https://worldcoffeeresearch.org/news/2024/the-roots-of-robusta",
          "reliability": "高 · 咖啡育种研究机构，带文献脚注；风味描述是概括性的"
        },
        {
          "label": "Daily Coffee News · Massive Coffee Variety Trial Reveals Yield and Leaf Rust Winners（Nick Brown，2026-10-22）",
          "url": "https://dailycoffeenews.com/2026/10/22/massive-coffee-variety-trial-reveals-yield-and-leaf-rust-winners/",
          "reliability": "中高 · 行业媒体报道 Scientific Reports 论文；研究没有评估杯品质"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Center: a tall slender elegant coffee bean character with a scarf holding a tiny teacup (arabica), next to a shorter rounder sturdy bean character flexing its arm (robusta); a misty mountain and coffee plants behind; bottom-right a curious pour-over dripper character. Large empty space upper-left for speech bubbles. No text in the image.",
      "image_alt": "手绘水彩：一颗高挑优雅、围着围巾端着小茶杯的咖啡豆（阿拉比卡），旁边一颗矮圆结实、秀着肌肉的咖啡豆（罗布斯塔）；背后是雾中的山和咖啡树，右下角一只手冲滤杯好奇地看着。左上留白给气泡。",
      "bubbles": [
        {
          "text": "阿拉比卡和罗布斯塔\n是一种豆的两档吗？",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "是**两个物种**\n咖啡因差了快一倍",
          "x": 5,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "生豆咖啡因含量（% 干重）",
        "steps": [
          {
            "label": "Laurina 0.6%",
            "color": "#C9D3C0"
          },
          {
            "label": "Typica 1.05%",
            "color": "#A9BC9A"
          },
          {
            "label": "阿拉比卡平均 1.3%",
            "color": "#C4A26A"
          },
          {
            "label": "罗布斯塔平均 2.3%",
            "color": "#8A5A3C"
          },
          {
            "label": "个别罗布斯塔 >4%",
            "color": "#4A2A20"
          }
        ]
      },
      "try_big": "1.3 : 2.3",
      "image": "images/2026-10-23.png",
      "tag": ""
    },
    {
      "date": "2026-10-24",
      "code": "VA2",
      "branch": "豆种",
      "level": "入门",
      "lesson_no": 20,
      "title": "常见品种：铁皮卡、波旁、瑰夏",
      "summary": "品种是物种下面的家族分支。铁皮卡和波旁是阿拉比卡的两条老根：都从也门出发，被殖民贸易带到世界各地，拉美很多传统品种（卡杜拉、卡杜艾、新世界）都是它们的后代。瑰夏是另一条线：1930 年代从埃塞俄比亚森林里采来，2005 年在巴拿马比赛上一鸣惊人。三者都长得高、产量低、怕叶锈病，但杯品质高。",
      "body": "**铁皮卡：最老的那条根。** World Coffee Research（WCR）品种目录写：1696 和 1699 年，几颗种子从印度马拉巴尔海岸被送到爪哇，后来的铁皮卡都源于这几颗种子。1706 年一棵树从爪哇到了阿姆斯特丹植物园，1714 年分给法国，再顺着殖民航线去了苏里南、巴西、马提尼克、牙买加、古巴、哥斯达黎加。到 1940 年代，中南美大部分咖啡园种的都是铁皮卡。它树高、新叶尖是古铜色、豆粒大、产量低、极易感叶锈病，第 4 年才结果。今天它主要留在秘鲁、多米尼加和牙买加，在牙买加它就叫「蓝山」。\n\n**波旁：岛上藏了一百多年。** 18 世纪初，法国传教士把也门的咖啡带到波旁岛（今天的留尼汪），品种名就是岛名。直到 19 世纪中叶它都没离开那个岛；约 1860 年进入巴西，再往北扩散到中南美。WCR 对它的描述是：产量相对低、易感主要病害，在最高海拔上杯品质「出色」。新叶尖是绿色，这是和铁皮卡最直观的区别。现在拉美的波旁大多被它的后代（卡杜拉、卡杜艾、新世界）替换了。\n\n**瑰夏：不是老根，是野生「外来户」。** WCR 写：它 1930 年代采自埃塞俄比亚森林，经坦桑尼亚的研究站，1953 年到了中美洲的 CATIE，编号 T2722。1960 年代因为耐叶锈病被分发到巴拿马，但枝条脆、农民不爱种。2005 年 Peterson 家族拿它参加「Best of Panama」比赛和拍卖，生豆卖到每磅 20 美元以上，破了纪录。它的招牌是茉莉、桃子般的细腻花香。注意：很多叫「Geisha」的咖啡，基因上并不是巴拿马这条 T2722 线。\n\n**放回你的杯子。** 品种决定的是「上限和方向」：同一品种种在高海拔（OR2 讲过）、用不同处理法（PR1、PR2），杯子会差很多。瑰夏的花香和明亮酸质是一种很美的方向，但和你偏爱的低酸、丝滑、厚实正好相反。Giant Steps 是拼配，袋上大概率不写品种；WCR 把「Sumatra」列为铁皮卡的别名之一，但这不代表你那袋里的苏门答腊豆就是铁皮卡，我没查到，不猜。",
      "takeaways": [
        "铁皮卡和波旁都从也门出发：铁皮卡 1696 年经爪哇再到欧洲和美洲；波旁 18 世纪初到波旁岛（留尼汪），约 1860 年才进巴西。新叶尖古铜色是铁皮卡，绿色是波旁。",
        "三者都树高、产量低、易感叶锈病，但杯品质高，所以很多产区换成了它们的后代（卡杜拉、卡杜艾等）。",
        "瑰夏来自埃塞俄比亚森林，巴拿马那条线编号 T2722，2005 年拍出纪录价；花香、明亮，和你偏爱的低酸厚实是两个方向。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C。今天不改变量，先把第 3 杯真正冲出来、测准总时间。\n3. 先按秤上的 Timer 键，看到读数在走再开始。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计，不是每段持续多久。\n4. 0:00 开始闷蒸，注到 60 g。0:40 开始第 2 段，注到 150 g。1:10 开始第 3 段，注到 250 g。1:40 开始第 4 段，注到 350 g。\n5. 滴滤结束记下计时器读数（目标总时间 **3:00–3:15**），语音记一句口感就行。\n6. 下次在咖啡馆看菜单：找写了 Bourbon 或 Typica 的单品，和 Geisha 各尝一口，只记一件事：哪杯更厚、哪杯更亮。",
      "sources": [
        {
          "label": "World Coffee Research · Coffee Varieties Catalog · Typica",
          "url": "https://varieties.worldcoffeeresearch.org/varieties/typica",
          "reliability": "高 · 咖啡育种研究机构的品种目录；传播史是概述，年份来自历史文献"
        },
        {
          "label": "World Coffee Research · Coffee Varieties Catalog · Bourbon",
          "url": "https://varieties.worldcoffeeresearch.org/varieties/bourbon",
          "reliability": "高 · 同上；杯品质是定性评级"
        },
        {
          "label": "World Coffee Research · Coffee Varieties Catalog · Geisha (Panama)",
          "url": "https://varieties.worldcoffeeresearch.org/varieties/geisha-panama",
          "reliability": "高 · 同上，含 WCR 自己的遗传多样性分析结论"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. Three coffee-tree characters in a row on a misty mountainside: a bronze-leaf-tipped tree in a vintage hat (Typica), a green-tipped tree with red cherries (Bourbon), an elegant tree with a jasmine flower (Geisha); a small pour-over dripper looking up at them. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：雾山坡上站着三棵咖啡树角色。左边古铜色叶尖、戴旧式帽子的是铁皮卡；中间绿叶尖、挂满红果的是波旁；右边头顶一朵小茉莉花的是瑰夏。右下角一只手冲滤杯抬头看着它们。左上留白给气泡。",
      "bubbles": [
        {
          "text": "铁皮卡、波旁、瑰夏\n是三个物种吗？",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "都是**阿拉比卡**\n只是家族分支不同",
          "x": 5,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "三个品种的时间线",
        "steps": [
          {
            "label": "1696 铁皮卡到爪哇",
            "color": "#C9D3C0"
          },
          {
            "label": "1700s 波旁到波旁岛",
            "color": "#A9BC9A"
          },
          {
            "label": "约 1860 波旁进巴西",
            "color": "#C4A26A"
          },
          {
            "label": "1953 瑰夏到 CATIE",
            "color": "#8A5A3C"
          },
          {
            "label": "2005 瑰夏拍出纪录",
            "color": "#4A2A20"
          }
        ]
      },
      "try_big": "T2722",
      "image": "images/2026-10-24.png",
      "tag": ""
    },
    {
      "date": "2026-10-25",
      "code": "TA2",
      "branch": "品鉴与风味",
      "level": "入门",
      "lesson_no": 21,
      "title": "风味轮怎么用",
      "summary": "风味轮是一张「找词地图」：最里圈是 9 个大类（花香、果香、酸/发酵、青草/植物、其他、烘焙、香料、坚果/可可、甜），越往外越具体。用法是从中心往外走，走不动就停在那一圈，然后回到中心找下一个味道。它只管风味（味道 + 气味），醇厚度这类口感不在轮上，要另外记。",
      "body": "**它是怎么来的。** 第一版风味轮是 SCAA 在 1995 年做的（Ted Lingle）。2016 年 SCA 和 World Coffee Research（WCR）出了新版。新版的词来自 WCR 的感官词典：Kansas State 和 Texas A&M 的训练评审团整理了约 110 个描述词，每个词都有定义和参照物。然后 UC Davis 请 72 位专家在网上给其中 99 个风味词分组（不喝咖啡，只给词分类）。统计上用层次聚类切出 9 个大类和 3 层，再用多维尺度分析决定大类在圆上的位置：越像的类挨得越近。\n\n**所以它的本质是「大家脑子里的相似度」。** 两个格子连在一起，说明专家觉得它们很接近；中间有缝，说明没那么近；缝一直开到靠近中心，说明差得更远。这就是为什么从中心往外走不容易错：你先在大类上和别人达成一致，再往细处走。说「蓝莓」和「草莓」不一样没关系，它们都在「浆果」下面；但说「果香」和「发酵」，就是两种完全不同的判断。\n\n**注意它不管什么。** 做分组前，研究者把「涩」和整个「口感/质地」部分都拿掉了。所以醇厚度、丝滑、单薄，在轮上找不到。你最在意的「丝滑饱满」，要单独记。\n\n**放回你的杯子。** 你第 2 杯记的是「酸感仍明显」「像普通热美式」「放凉后苦味浮出来」。用风味轮翻译：偏酸如果像醋、刺，落在「酸/发酵 → 酸」；如果像橙子、苹果，那是「果香 → 柑橘 / 其他水果」，这就是 TA1 讲的坏酸和好酸。放凉后的苦，落在「其他 → 化学 → 苦」，或者「烘焙 → 焦」。你喜欢的低酸、柔和方向，在轮上大多在「坚果/可可」和「甜（红糖、焦糖化）」这一片。以后挑豆，看包装上的风味词落在轮的哪一片，就能先猜它是不是你的菜。",
      "takeaways": [
        "从中心往外走：先定 9 个大类之一，再往外细化；走不动就停在那一圈，停在大类也是准确的记录。",
        "格子连着 = 专家觉得很接近；有缝 = 没那么近。新版是 72 位专家给 99 个词分组、再用统计排出来的。",
        "风味轮只管风味（味道 + 气味），不管醇厚度和涩感。你最在意的「丝滑饱满」要另外记。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。今天不改变量，先把第 3 杯真正冲出来。\n3. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 风味轮练习，分三个时刻：刚磨好闻粉、注水时闻香、趁热喝第一口。每次只问自己一句：这是 9 个大类里的哪一个？走得动就往外一圈，走不动就停。\n5. 另外用一个词记醇厚度（单薄 / 中等 / 饱满）。语音记下就行。",
      "sources": [
        {
          "label": "Spencer, Sage, Velez, Guinard (2016) · Using Single Free Sorting and Multivariate Exploratory Methods to Design a New Coffee Taster's Flavor Wheel · Journal of Food Science 81(12)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5215420/",
          "reliability": "高 · UC Davis 与 SCAA 的同行评审论文，讲清了新版风味轮的数据和统计方法"
        },
        {
          "label": "SCA · How to Use the Coffee Taster's Flavor Wheel in Eight Steps（Wayback 存档）",
          "url": "https://web.archive.org/web/2024/https://sca.coffee/sca-news/how-to-use-the-flavor-wheel-in-eight-steps",
          "reliability": "中高 · 风味轮发布方的官方用法说明；原网址现在 404，读的是存档"
        },
        {
          "label": "SCA & WCR · Coffee Taster's Flavor Wheel V.2（PDF）",
          "url": "https://atlanticspecialtycoffee.com/wp-content/uploads/SCA_TasterWheel_English_8.5x11.pdf",
          "reliability": "中高 · 风味轮原图（© 2016 SCA and WCR），由零售商托管"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A big round watercolor flavor wheel with a smiling face in the center; a cute pour-over dripper character points at the inner ring; small doodles of chocolate, nut and caramel near the brown segment; a magnifying glass on the table. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：右边一个大大的风味轮，中心是一张笑脸；一只手冲滤杯伸手指着内圈，棕色那一片旁边飘着巧克力、坚果和焦糖；桌上放着一个放大镜。左上留白给气泡。",
      "bubbles": [
        {
          "text": "这杯是什么味？\n词到嘴边说不出",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "从**中心**往外走\n走不动就停",
          "x": 5,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "从中心往外走一步",
        "steps": [
          {
            "label": "大类：坚果/可可",
            "color": "#C9D3C0"
          },
          {
            "label": "第二圈：可可",
            "color": "#A9BC9A"
          },
          {
            "label": "外圈：黑巧克力",
            "color": "#8A5A3C"
          },
          {
            "label": "回到中心：甜",
            "color": "#C4A26A"
          },
          {
            "label": "外圈：红糖",
            "color": "#4A2A20"
          }
        ]
      },
      "try_big": "9",
      "image": "images/2026-10-25.png",
      "tag": ""
    },
    {
      "date": "2026-10-26",
      "code": "EX4",
      "branch": "萃取原理",
      "level": "进阶",
      "lesson_no": 22,
      "title": "通道效应：又酸又苦",
      "summary": "一杯同时偏酸又发苦，往往不是萃取不足或萃取过度二选一，而是两者同时发生：水抄了近路，近路两边的粉萃取过度，水没好好走过的粉萃取不足。杯里尝到的是两个极端混在一起，平均萃取率却可能看起来正常。",
      "body": "**近路是怎么来的。** 干粉会排斥水，湿粉更容易让水通过。第一口水总会先打湿一部分粉，之后的水就偏爱已经湿了的地方，沿同一条“隧道”往下走（Jonathan Gagné 在 Scott Rao 博客的客座文）。Rao 还补了一点：通道旁边的粉不只分到更多水，分到的还是更“干净”、溶解物更少的水，所以萃取得更狠；一旦湿得不均，后面很难救回来。\n\n**为什么又酸又苦。** 通道里的粉被冲过头，带出苦和涩；通道外的干区几乎没泡透，只交出最先溶出的酸。两股液体混进同一个杯子，平均数可能正常，舌头尝到的却是两头。所以又酸又苦时，先别急着调粗或调细，先问一句：均不均？\n\n**怎么防。** 三个办法，目的都是让每一粒粉被水同样对待。第一，闷蒸要把粉全部打湿：Rao 建议闷蒸水量约为粉重的 3 倍，因为粉能吸住约 2 倍自重的水，2 倍不够让整床粉湿透。第二，注水稳、覆盖整个粉面，不留干块。第三，轻转滤杯（Rao Spin）：离心力把水从旧通道里甩出去，去打湿干区，转完粉床会落平。但转太久，细粉沉到底部堵住滤纸，滴滤变慢，反而出现看不见的微通道，带来涩感（Barista Hustle）。Gagné 的对比里，每次转 7 秒比转 2 秒，滴滤多花了约 50 秒。Barista Hustle 还提到，深烘豆更脆、细粉更多，这对你的 Giant Steps 更要紧。\n\n**放回你的杯子。** 第 2 杯放凉后“酸感仍在，苦味浮出来”，正是又酸又苦的样子。但那杯没计时，原因还说不清。你现在闷蒸注到 60 g，是粉重的 2 倍。所以今天配方先不改，把第 3 杯冲出来，滴滤结束后看一眼粉床：平整、颜色一致，说明水走得均匀；有坑洞、一边高一边低、或者粉挂在滤纸壁上，说明有通道。如果有，下次改就是把闷蒸加到 90 g。",
      "takeaways": [
        "又酸又苦 = 同一杯里有的粉萃取过度、有的萃取不足。问题在“不均”，不在“平均”。",
        "通道的根源是干粉排斥水，水一旦找到湿路就一直走。闷蒸把粉全部打湿是第一道防线（约 3 倍粉重的水）。",
        "轻转滤杯能拆掉通道、让粉床落平，但约 2 秒就够；转多了细粉堵滤纸，滴滤变慢、发涩。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。今天不改变量，先把第 3 杯真正冲出来。\n3. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，注的时候绕圈，让所有粉都湿，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 滴滤结束后，低头看粉床：平不平？有没有坑洞或挂壁的粉？拍一张照片。\n5. 趁热喝一口，放 10 分钟再喝一口。放凉后如果又酸又苦，记下来，这就是通道的线索。语音记下就行。",
      "sources": [
        {
          "label": "Scott Rao (2016) · Prewetting: When to do it, when not to",
          "url": "https://www.scottrao.com/blog/prewetting-when-to-do-it-when-not-to",
          "reliability": "中高 · 资深咖啡顾问、多本冲煮书作者，讲清了闷蒸与通道的机制；属经验总结，不是同行评审"
        },
        {
          "label": "Jonathan Gagné（Scott Rao 博客客座文，2019）· Why Spin the Slurry?",
          "url": "https://www.scottrao.com/blog/2019/1/8/why-spin-the-slurry",
          "reliability": "中高 · 天体物理学家（Coffee ad Astra 作者）用物理解释通道成因和转杯，附自己的对比数据"
        },
        {
          "label": "Barista Hustle (2020) · The Rao Spin",
          "url": "https://www.baristahustle.com/the-rao-spin/",
          "reliability": "中高 · 专业咖啡师培训机构，有咖啡馆访谈和滤纸对比小实验"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A cut-away cone dripper full of coffee grounds with one narrow tunnel running straight down, a tiny worried water droplet sliding through it while the grounds on both sides look surprised; on the right a friendly kettle character gently wobbles. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：左边是一个剖开的滤杯，粉床中间被冲出一条窄窄的隧道，一滴紧张的小水滴正往下滑，两边的粉露出吃惊的表情；右边一只友好的手冲壶在轻轻晃动。左上留白给气泡。",
      "bubbles": [
        {
          "text": "又酸又苦？\n不一定是磨错了",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "是水**抄了近路**\n先把粉全打湿",
          "x": 38,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "通道是怎么让一杯又酸又苦的",
        "steps": [
          {
            "label": "干粉排斥水",
            "color": "#C9D3C0"
          },
          {
            "label": "水找到湿路",
            "color": "#A9BC9A"
          },
          {
            "label": "通道旁：萃取过度",
            "color": "#8A5A3C"
          },
          {
            "label": "干区：萃取不足",
            "color": "#C4A26A"
          },
          {
            "label": "杯里：又酸又苦",
            "color": "#4A2A20"
          }
        ]
      },
      "try_big": "平",
      "image": "images/2026-10-26.png",
      "tag": ""
    },
    {
      "date": "2026-10-27",
      "code": "RO3",
      "branch": "烘焙与养豆",
      "level": "进阶",
      "lesson_no": 23,
      "title": "豆子怎么存",
      "summary": "烘好的豆子变老，主要靠两件事：香气分子自己跑掉，和空气里的氧把它们氧化掉。袋子一开，里面保护豆子的二氧化碳和氮气很快被空气换掉，所以存豆的本质是少碰空气、保持凉，而且别让冷豆子沾上水汽。",
      "body": "**袋子一开，保护层就没了。** 烘焙商把豆子装进充氮、带单向排气阀的袋子，豆子自己还在放二氧化碳，袋里几乎没有氧。苏黎世应用科技大学（ZHAW）Smrke 等人 2022 年的研究测了开袋后的袋内气体：把豆子倒进密封罐，或者开袋后用胶带封口，不到一周袋里的氧就升到和空气一样的 21%，二氧化碳几乎归零。用夹子或螺旋盖好一点，但开袋后氧也超过 10%，约两周后同样接近空气。代表新鲜香气的甲硫醇，开袋 8 周后只剩约 15%。\n\n**一个反直觉的结果。** 那项研究里表现最差的，恰恰是“倒进密封罐”。原因是倒的那一下，罐子里装满了空气；“密封”只防后来的空气进来，挡不住已经在里面的。所以容器要贴着豆子的量，或者干脆留在原袋里，每次把空气挤出去再封紧。\n\n**冷冻为什么有用。** 化学反应和分子扩散都随温度变慢。宾州州立大学 Cotter 和 Hopfer 2018 年的实验把豆子放在 −18 °C 冷冻柜里 9 周、不去动它：深烘豆闻起来和刚烘的几乎分不出来，室温放 9 周的深烘豆则被消费者明显分开。浅烘豆三种条件差别都小。深烘豆香气分子多、掉得也多，所以更值得冻。\n\n**冻豆的坑是水汽。** 咖啡豆会吸水和吸味（NCA）。冷豆子一碰到暖空气，表面就结露。所以要分小份、真正密封；拿出来那份先别开袋，等它回到室温再打开，剩下的别反复进出冰箱。\n\n**放回你的豆子。** Giant Steps 今天养豆第 41 天，一直放在室温，已经过了最香的时候，冷冻也找不回散掉的香气，只能保住剩下的。还剩约 280 g，差不多 9 杯。",
      "takeaways": [
        "豆子变老 = 香气跑掉 + 被氧化。开袋后保护用的二氧化碳和氮气很快被空气换掉。",
        "“密封”挡不住已经装进去的空气：容器贴着豆量，或留在原袋里挤掉空气再封。",
        "冷冻能保住深烘豆的香气，前提是小份密封、回到室温再开袋，避免结露。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以不改变量。\n3. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 称完豆子，把袋里的空气挤出去再封紧，放进远离炉灶和阳光的柜子里。\n5. 想冻的话：把剩下的豆子按 30 g 一份装进小密封袋，挤掉空气放进冷冻。喝之前取一份，先别开袋，等袋子回到室温、外面没有水珠再打开。",
      "sources": [
        {
          "label": "Smrke, Adam, Mühlemann, Lantz, Yeretzian (2022) · Effects of different coffee storage methods on coffee freshness after opening of packages · Food Packaging and Shelf Life 33:100893",
          "url": "https://digitalcollection.zhaw.ch/server/api/core/bitstreams/78b612ba-7578-4046-a3dd-4be48a182fcd/content",
          "reliability": "高 · 同行评审论文（ZHAW 咖啡研究团队），用 GC/MS 和袋内气体实测四种开袋后的存法；只测化学，没做感官"
        },
        {
          "label": "Cotter & Hopfer (2018) · The Effects of Storage Temperature on the Aroma of Whole Bean Arabica Coffee · Beverages 4, 68",
          "url": "https://pdfs.semanticscholar.org/8bd4/1bf1ce023711868490b4db72c58b68b33bb0.pdf",
          "reliability": "高 · 同行评审论文，48 位消费者盲闻 + GC-MS；只闻粉没喝，样本 6 种"
        },
        {
          "label": "Penn State News (2019) · Research shows freezing beans can preserve aroma",
          "url": "https://www.psu.edu/news/research/story/wake-and-smell-coffee-research-shows-freezing-beans-can-preserve-aroma",
          "reliability": "中高 · 大学官方对上面论文的报道，补充了研究背景"
        },
        {
          "label": "NCA · Storage and shelf life",
          "url": "https://www.aboutcoffee.org/beans/storage-and-shelf-life/",
          "reliability": "中高 · 美国国家咖啡协会科普页，给出冷冻防结露的实操建议；不是研究论文"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A half-full coffee bean bag character with a one-way valve squeezes air out of itself on a kitchen counter, looking relieved; a grumpy little oxygen cloud is shooed away; below, small sealed portion bags of beans nap in a frosty freezer drawer. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：柜台上一袋带排气阀的咖啡豆正用双手挤出袋里的空气，旁边一朵气鼓鼓的小氧气云被赶走；下面打开的冷冻抽屉里，几小袋分装好的豆子在安静地睡觉。左上留白给气泡。",
      "bubbles": [
        {
          "text": "开了袋，\n香气就开始跑",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "**挤掉空气**\n分小份冻起来",
          "x": 8,
          "y": 42,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "开袋后豆子是怎么变老的",
        "steps": [
          {
            "label": "刚开袋：充氮护着",
            "color": "#C9D3C0"
          },
          {
            "label": "空气进来",
            "color": "#A9BC9A"
          },
          {
            "label": "香气分子跑掉",
            "color": "#C4A26A"
          },
          {
            "label": "被氧化",
            "color": "#8A5A3C"
          },
          {
            "label": "杯里：平、闷",
            "color": "#4A2A20"
          }
        ]
      },
      "try_big": "封",
      "image": "images/2026-10-27.png",
      "tag": ""
    },
    {
      "date": "2026-10-28",
      "code": "MA1",
      "branch": "器具维护",
      "level": "入门",
      "lesson_no": 24,
      "title": "滤杯与手冲壶的日常清洁",
      "summary": "手冲器具上的脏东西其实有两种：一种来自咖啡，是油；一种来自水，是水垢。油要靠洗洁精和热水洗掉，放久了会氧化发哈喇；水垢是矿物，要靠弱酸溶掉。分清是哪一种，才知道该用什么洗。",
      "body": "**第一种：咖啡油。** 豆子烘焙时，里面的油脂被带到表面，冲煮时这些油会贴在滤杯、分享壶和壶嘴上。意式维修商 Espresso Engineers 的维护说明里写，这层油氧化得很快，大约 12–18 小时就会出现哈喇味，残留会给下一杯带来苦和陈的味道。这说的是意式冲煮头，温度更高，但油会氧化这件事在手冲器具上一样成立。油不溶于清水，所以只冲水去不掉，要用洗洁精这类表面活性剂。\n\n**第二种：水垢。** 水一加热，里面的钙、镁就会析出，主要成分是碳酸钙，看起来像壶底白色或像锈的斑点。Fellow 官方说明讲得很清楚：这是加热水必然会有的，出现快慢取决于你的水有多硬。水垢多了，温度读数会变慢、不准，加热效率变差。对一杯咖啡来说，这意味着你设的 93 °C 可能不是真的 93 °C。水垢是碱性矿物，所以要用弱酸溶：白醋或柠檬酸。\n\n**所以要对症。** 洗洁精对付油，酸对付水垢，互相替代不了。还有一个共同的规矩：不要用钢丝球或硬刷。Fellow 说刮伤内壁反而会让水垢更容易附着，甚至生锈。\n\n**放回你的器具。** Blue Bottle 陶瓷滤杯有 40 条内壁棱，粉和油容易卡在棱里；官方建议手洗，用洗碗机就放上层。Stagg EKG Pro 只装清水，壶身和底座都不能泡水、不能进洗碗机；Fellow 建议至少每月清洁一次。你上一杯是 10/3，器具已经放了快四周，冲第 3 杯前先洗一遍，杯里尝到的才是豆子本身。",
      "takeaways": [
        "器具上的脏东西分两种：咖啡油（来自豆子，会氧化发哈喇）和水垢（来自水，是矿物）。",
        "油用洗洁精和热水洗，只冲清水去不掉；水垢用白醋或柠檬酸溶，洗洁精对它没用。",
        "滤杯手洗、棱里刷干净；手冲壶只装清水、不泡水、不用钢丝球，至少每月清洁一次。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 冲之前先洗器具：滤杯和分享壶用温水加一点无香味洗洁精、软海绵洗，滤杯的棱和出水孔周围多刷两下，用热水冲到没有泡沫和洗洁精味。\n3. 打开 Stagg EKG Pro 的盖子看壶底：有白色或像锈的斑点，就先除垢（见第 6 步），今天不急可以改天做。\n4. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以不改变量。\n5. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n6. 冲完马上倒掉滤纸和粉，趁滤杯还热用热水冲一遍。需要除垢时：500 mL 水加 2 勺柠檬酸（或白醋和水各半），在壶里煮开，放至少 30 分钟，倒掉，用清水冲净，再烧一壶清水倒掉。",
      "sources": [
        {
          "label": "Fellow 帮助中心 · How do I clean, maintain and descale my Fellow electric kettle?",
          "url": "https://help.fellowproducts.com/hc/en-us/articles/115001707911-How-do-I-clean-maintain-and-descale-my-Fellow-electric-kettle",
          "reliability": "高 · 手冲壶厂商官方说明：每月清洁、不泡水不进洗碗机、水垢成因和柠檬酸 / 白醋除垢比例"
        },
        {
          "label": "Fellow · Stagg EKG Pro and Pro Studio Edition Gear Guide",
          "url": "https://fellowproducts.com/pages/gear-guide-stagg-ekg",
          "reliability": "高 · 厂商官方页，和你的壶同型号；只装清水，钢丝球会让水垢更严重"
        },
        {
          "label": "Blue Bottle Coffee · Blue Bottle Coffee Dripper（产品页 Care Instructions）",
          "url": "https://bluebottlecoffee.com/us/eng/product/blue-bottle-coffee-dripper",
          "reliability": "高 · 滤杯厂商官方：40 条内壁棱、建议手洗、洗碗机放上层"
        },
        {
          "label": "Espresso Engineers · Daily Cleaning of Filters and Filter holders",
          "url": "https://espressoengineers.com/tips-and-training/care-information/daily-cleaning-of-filters-and-filter-holders",
          "reliability": "中 · 意式设备维修商的维护说明，讲咖啡油氧化（约 12–18 小时）带来苦和哈喇味；针对意式冲煮头，不是同行评审研究"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. At a kitchen sink, a cheerful green ceramic pour-over dripper character is rinsed under a warm tap and hugs a soft yellow sponge; a glass server dries on a rack. Beside it, a sleepy matte black gooseneck kettle character holds a small bowl with lemon and citric acid crystals, white limescale flakes on the counter. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：水槽边，一个绿色陶瓷滤杯在温水下抱着黄色海绵笑着洗澡，旁边玻璃分享壶在沥水架上晾干；右边一把睡眼惺忪的黑色细嘴手冲壶捧着一碗柠檬和柠檬酸，脚边散着白色水垢屑。左上留白给气泡。",
      "bubbles": [
        {
          "text": "油和水垢，\n不是一种脏",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "**油用洗洁精**\n水垢用柠檬酸",
          "x": 36,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "器具上的两种脏东西",
        "steps": [
          {
            "label": "咖啡油：来自豆子",
            "color": "#C4A26A"
          },
          {
            "label": "氧化：发哈喇",
            "color": "#8A5A3C"
          },
          {
            "label": "→ 洗洁精 + 热水",
            "color": "#A9BC9A"
          },
          {
            "label": "水垢：来自水",
            "color": "#E8E1D0"
          },
          {
            "label": "→ 柠檬酸 / 白醋",
            "color": "#C9D3C0"
          }
        ]
      },
      "try_big": "洗",
      "image": "images/2026-10-28.png",
      "tag": ""
    },
    {
      "date": "2026-10-29",
      "code": "MA2",
      "branch": "器具维护",
      "level": "入门",
      "lesson_no": 25,
      "title": "除垢与磨豆机清洁",
      "summary": "昨天讲了滤杯和手冲壶，今天轮到磨豆机。磨豆机里的脏东西是残留的咖啡粉和细粉，它们带着油，放久了会变陈，下一次研磨时会混进新粉里。S3 的刀盘是金属的，所以只能刷和吹，不能用水洗。",
      "body": "**磨豆机里藏着什么。** 每次研磨后，刀盘的齿缝、研磨腔的内壁和出粉口都会留下一些粉，最多的是很细的细粉。细粉表面积大，带着的咖啡油也多。放着不动，这些油会和空气接触、慢慢氧化，下一次研磨时，旧粉会被新豆子推出来，混进你那 30 g 里。日本咖啡烘焙师大島敬大拆开自己的 S3 时拍到：刀盘和研磨腔内壁都被细粉糊了一层。\n\n**为什么不能用水洗。** Timemore 的 S3 说明书写得很直接：只用刷子或吹气球清洁，不要用任何液体，包括水。原因是刀盘和轴承是金属的，水会让它们生锈；大島也提醒了同一点。1Zpresso 的官方 FAQ 讲的是同一个道理：手摇磨豆机切勿水洗，要保持干燥。Comandante 的 FAQ 也说，碳钢刀盘不是不锈钢，不能碰水。\n\n**多久清一次。** 1Zpresso 建议：平时把刻度调到最粗，用毛刷和吹气球清一下；用 1–2 周或换豆时，彻底拆开清洁。Comandante 说：每天用就每周清一次，偶尔用就每月一次。咖啡油本身，1Zpresso 认为正常使用不必专门去除，除非已经影响风味。它提到可以磨燕麦吸油，但 S3 说明书写的是只磨烘焙好的咖啡豆，所以 S3 不建议这么做。\n\n**拆开以后要重新找零点。** S3 底部的锁紧旋钮不是用来调研磨的。说明书写：要把它顺时针拧到最紧，外圈的刻度才能对准 0 当起点。所以只要拆过刀盘，装回去后一定要先拧紧锁紧旋钮、把外圈调到 0，再逆时针转到 6.6。说明书也写了不建议自己拆，如果你不想拆，日常刷和吹就够了。\n\n**放回你的杯子。** 你上一杯是 10/3，S3 里还留着快四周前的 Giant Steps 旧粉。第 3 杯想尝到豆子本身，冲之前先把磨豆机清一遍，比任何参数调整都便宜。",
      "takeaways": [
        "磨豆机里的脏东西是残留的粉和细粉，带着咖啡油，放久了会变陈，下次研磨时会混进新粉。",
        "S3 只能用刷子和吹气球清洁，不能用水或任何液体，金属刀盘和轴承会生锈。",
        "拆过刀盘就要重新找零点：锁紧旋钮顺时针拧到最紧，外圈对准 0，再转到刻度 6.6。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 先清 S3（不拆的做法）：拧下粉杯，把外圈逆时针转到最粗，用自带的刷子刷刀盘齿缝、研磨腔内壁和出粉口，再用吹气球吹几下。粉杯用干布擦干净。全程不碰水。\n3. 想深度清洁再拆（说明书不建议自己拆，可选）：粉杯朝下，拧下底部锁紧旋钮，取出内刀盘、弹簧和垫片，按拆下的顺序摆好，刷干净后按相反顺序装回。装回后先把锁紧旋钮顺时针拧到最紧，外圈顺时针转到底对准 0，再逆时针转到 **6.6**。\n4. 清完先磨 2–3 g 豆子倒掉，把残留的旧粉推出来（这是我的建议，不是厂商说法）。再称 30 g 正式研磨。S3 一次最多装 30 g。\n5. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以不改变量。\n6. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。",
      "sources": [
        {
          "label": "TIMEMORE Chestnut S3 说明书（ManualsLib 收录）",
          "url": "https://www.manualslib.com/guide/4112208/timemore-chestnut-s3-manual.html",
          "reliability": "高 · 厂商说明书，和你的磨同型号：只用刷子或吹气球、不用任何液体；锁紧旋钮拧到最紧外圈才对准 0；一次最多 30 g；不建议自己拆"
        },
        {
          "label": "1Zpresso 官方 FAQ（手摇磨豆机清洁）",
          "url": "https://1zpresso.com/and/",
          "reliability": "中高 · 另一家手摇磨厂商的官方说明：切勿水洗、1–2 周或换豆时拆洗、咖啡油一般不必专门去除；不是 S3 的厂商"
        },
        {
          "label": "Comandante FAQ · Grinder Care",
          "url": "https://comandantegrinder.com/pages/faq",
          "reliability": "中高 · 另一家手摇磨厂商的官方说明：每天用每周清、偶尔用每月清；碳钢刀盘不能碰水"
        },
        {
          "label": "大島敬大 · TIMEMORE S3｜分解・清掃・再組立を写真で解説（note，2025-06-29）",
          "url": "https://note.com/banboole/n/nc1189f471e2a",
          "reliability": "中 · 烘焙师的个人实拍拆解记录，同型号，有照片；非官方，需自担风险"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1. 16:9. A smiling sage-green hand grinder character rests on a folded towel; its parts (conical burr, shaft with spring, bottom knob, catch cup) are laid out in order on the counter. A cheerful brush character and a rubber air-blower character puff old coffee dust away; a bowl of oats sits aside. The grinder politely raises a hand to stop a worried water droplet. Empty space upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：右边一台绿色手摇磨豆机笑着坐在毛巾上，抬手拦住一滴紧张的水珠；台面上按顺序摆着拆下的锥形刀盘、轴和弹簧、底部旋钮和粉杯；左边一把小刷子和一个吹气球把旧咖啡粉吹走，旁边放着一碗燕麦。左上留白给气泡。",
      "bubbles": [
        {
          "text": "四周前的旧粉，\n还在刀盘里",
          "x": 5,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "**刷和吹**\n不碰水",
          "x": 36,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "磨豆机清洁",
        "steps": [
          {
            "label": "残留细粉 + 油",
            "color": "#8A5A3C"
          },
          {
            "label": "放久变陈",
            "color": "#C4A26A"
          },
          {
            "label": "→ 刷子 + 吹气球",
            "color": "#A9BC9A"
          },
          {
            "label": "不碰水（防锈）",
            "color": "#E8E1D0"
          },
          {
            "label": "→ 拆过要重新找零点",
            "color": "#C9D3C0"
          }
        ]
      },
      "try_big": "刷",
      "image": "images/2026-10-29.png",
      "tag": ""
    },
    {
      "date": "2026-10-30",
      "code": "GR2",
      "branch": "研磨",
      "level": "入门",
      "lesson_no": 26,
      "title": "建立你的 S3 刻度地图",
      "summary": "S3 外圈上的 6.6 不是粉的粒径，而是刀盘离零点走了 66 格。这个数只在你这台磨、拧紧锁紧旋钮、用同一个配方时才有意义。所以刻度地图要你自己画：每一杯记下刻度、总时间和三个词的口感，地图就一点点长出来。",
      "body": "**刻度是坐标，不是尺寸。** S3 外圈有 9 个数字，每个数字之间 10 格，一共 90 格。Timemore 官网写：每格让刀盘移动 0.015 mm，0 格时刀盘间隙是 0.075 mm。所以 6.6 的意思是：从零点往粗的方向走了 66 格。Coffeeholic 特别提醒：0.015 mm 是刀盘移动的距离，不是磨出来的粉有多大。同一个 6.6，换一台磨、换一种豆子，粉的粗细都不一样。\n\n**零点是地图的原点。** 说明书写：只有把底部锁紧旋钮顺时针拧到最紧，外圈才能对准 0 当起点。锁紧旋钮松了，整张地图就整体偏了，你记下的 6.6 也就不是上次那个 6.6。昨天讲了拆洗后要重新找零点，今天每次冲前都花 5 秒确认一下。\n\n**官方给的是大区，你要找的是街道。** Timemore 写手冲用 50–80 格，也就是 5.0–8.0。你现在的两个点都在中间：7.0 那杯总时间 2:30，偏酸、单薄；6.6 那杯约 3:45，酸感还在但顺了很多，可惜那次没按 Timer，是估计。\n\n**一步要迈多大。** 1 格只有 0.015 mm，对手冲来说太小。Brew Coffee Home 的测评说，这么小的变化对滤泡咖啡差别不大；CoffeeHQ 也说，手冲每次要动一个看得出来的步子，让滴滤时间明显变化。我的建议是：每次至少动 3 格（0.3），一次只改刻度这一个变量。\n\n**总时间只跟自己比。** CoffeeHQ 说得很透：总时间是一个读数，不是目标，只能和你自己上一杯同配方、同滤杯比。Barista Hustle 论坛上有人分享的做法一样：先有一个固定的默认配方当参照，再只动研磨。你的默认配方就是 30 g / 350 g / 93 °C / 同一张注水表。\n\n**放回你的杯子。** 你的 Notion Coffee Log 已经有刻度、总时间、口感这几栏，它本身就是这张地图。第 3 杯只要真的按了 Timer，就会成为地图上第一个准确的点。",
      "takeaways": [
        "6.6 = 离零点 66 格，是刀盘的位置，不是粉的粒径；换磨换豆就要重新找。",
        "锁紧旋钮拧到最紧，外圈才对准 0；零点偏了，整张地图都偏。",
        "手冲每次至少动 3 格（0.3），总时间只和自己上一杯同配方比。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 先校零点：确认底部锁紧旋钮已经顺时针拧到最紧。把外圈顺时针转到底，看 0 是不是对准红标。对不准，说明锁紧旋钮松了，先拧紧再转。\n3. 从 0 逆时针转到 **6.6**（66 格）。磨之前再看一眼刻度，握磨豆机时手别压在外圈上，免得碰动。\n4. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以今天不改变量。\n5. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，等到下一段的开始时刻。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n6. 冲完给地图添一个点：刻度、总时间、三个词的口感。语音说给我也行，我来记进 Coffee Log。",
      "sources": [
        {
          "label": "TIMEMORE 官网 · Chestnut S3 产品页",
          "url": "https://www.timemore.com/products/timemore-manual-coffee-grinder-chestnut-s3",
          "reliability": "高 · 厂商官方：每格 0.015 mm、0 格间隙 0.075 mm、手冲 50–80 格"
        },
        {
          "label": "TIMEMORE Chestnut S3 说明书（ManualsLib 收录）",
          "url": "https://www.manualslib.com/guide/4112208/timemore-chestnut-s3-manual.html",
          "reliability": "高 · 厂商说明书：锁紧旋钮拧到最紧外圈才对准 0；顺时针调细、逆时针调粗"
        },
        {
          "label": "Brew Coffee Home · Timemore Chestnut S3 测评（2025-03 更新）",
          "url": "https://www.brewcoffeehome.com/timemore-chestnut-s3-review/",
          "reliability": "中 · 测评者实测：9 个数字 × 10 格；15 µm 的小步对滤泡咖啡差别不大"
        },
        {
          "label": "Coffeeholic · Timemore Chestnut S3 研磨设置",
          "url": "https://coffeeholic.me/zh/grinders/timemore-chestnut-s3-grind-settings",
          "reliability": "中 · 对照表网站：核对了说明书，指出 0.015 mm 是刀盘移动距离、不是粉的粒径；粒径数字是推算"
        },
        {
          "label": "CoffeeHQ · Dialling in filter coffee",
          "url": "https://coffeehq.app/techniques/dial-in-filter-coffee",
          "reliability": "中 · 整理常见做法、注明未自己实测：一次一个变量、迈看得出的步子、总时间只和自己比"
        },
        {
          "label": "Barista Hustle 论坛 · Figuring Out New Beans（WesG，2018）",
          "url": "https://baristahustle.discourse.group/t/figuring-out-new-beans/2412",
          "reliability": "中 · 论坛经验帖：用固定默认配方当参照，只调研磨和出液量"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A cheerful sage-green hand grinder character wearing tiny round glasses reads an unrolled treasure-map scroll with dotted trails and two little flags. Lower middle: a smiling ceramic dripper, a small digital scale with a stopwatch face, and an open notebook with a pencil. Large empty upper-left and top-center for speech bubbles. No text.",
      "image_alt": "手绘水彩：右边一台绿色手摇磨豆机戴着小圆眼镜，捧着一张藏宝图，图上有虚线小路和两面小旗；前面摆着一个陶瓷滤杯、一台带秒表的电子秤和一本摊开的笔记本。左上留白给气泡。",
      "bubbles": [
        {
          "text": "6.6 到底\n是多细？",
          "x": 5,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "**不是粒径**\n是离零点 66 格",
          "x": 34,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "S3 手冲大区 5.0–8.0（官方）",
        "steps": [
          {
            "label": "5.0 细端",
            "color": "#5B4636"
          },
          {
            "label": "6.6 你在这（约 3:45，估计）",
            "color": "#9CAF94"
          },
          {
            "label": "7.0（2:30，偏酸单薄）",
            "color": "#D9BE55"
          },
          {
            "label": "8.0 粗端",
            "color": "#E8E1D0"
          }
        ]
      },
      "try_big": "66 格",
      "image": "images/2026-10-30.png",
      "tag": ""
    },
    {
      "date": "2026-10-31",
      "code": "GR4",
      "branch": "研磨",
      "level": "进阶",
      "lesson_no": 27,
      "title": "磨豆机与粒径分布",
      "summary": "磨豆机磨出来的不是同一种大小的粉，而是一整个分布：一小堆细粉、一座主峰，再拖着一些大颗粒。S3 的刻度只把主峰往左或往右推，主峰有多宽、细粉有多少，主要由刀盘的几何、对齐和材料决定。所以同样是 6.6，杯里的苦涩和酸，其实是这座“小山”两头在说话。",
      "body": "**一把粉 = 一座小山 + 一个小土堆。** 把磨好的粉用激光衍射仪量一遍，画出来几乎总是两个峰（双峰）。右边的主峰是你想要的尺寸，Coffee ad Astra 叫它“目标峰”；左边是细粉峰。Barista Hustle 解释了原因：刀盘一边“切”一边“压碎”。干净地切，产生的细粉很少；豆子在刀盘之间被挤碎时，就崩出一大把细粉和一些大块（大颗粒）。Uman 等人 2016 年在 *Scientific Reports* 上用 EK43 磨了四个产地的豆子，四条曲线几乎一样，都是这种双峰形状，说明形状主要由“磨”决定，不太由产地决定。\n\n**细粉：快、堵、苦涩。** 细粉里的细胞几乎全被打碎，可溶物直接碰到水，几秒就被冲走。Gagné 提到，细粉按重量只占一小部分，数量却多得多；Uman 等人的论文也显示，可接触的表面积大部分来自细粉。Gagné 还指出更要紧的一点：细粉会钻进粉床缝隙、跟着水往下走，堵住滤纸、拖慢滴滤，让水流不均，于是萃取不均。苦、涩、干，常常就是细粉萃取过度。\n\n**大颗粒：慢、酸、单薄。** Barista Hustle 解释：大颗粒里还有很多完整的细胞，水只能靠扩散慢慢穿过细胞壁进到中心。同样的时间里，大颗粒的中心还没被萃取到。大颗粒多，这部分就萃取不足，杯里留下酸和单薄。\n\n**刻度管位置，不管宽度。** Coffee ad Astra 说得很清楚：调刀盘间距，主峰左右移动；细粉峰的位置几乎不动（约 40 µm，接近咖啡细胞的大小），变的是细粉的量。调得越细，切得越多、缝越窄，细粉越多。主峰有多宽，取决于刀盘齿形、材料和涂层、对齐，转速也有影响但因刀盘而异。Barista Hustle 在 Mahlkönig 的测试里看到：同一支豆，不同磨豆机磨到能出好杯的点，曲线宽窄差很多，最宽的那台总是萃取不足。\n\n**放回你的 S3。** Timemore 说 S3 用的是自家 S2C890 刀盘，并把轴承精度提高，目的就是让粒径更均匀，但官方没给 PSD 数据。对你来说，意义有三条：第一，6.6 只决定主峰在哪，换不了这台磨的“山形”。第二，你喜欢低酸、丝滑、柔和：太粗，大颗粒多，偏酸；太细，细粉多，滴滤变慢、发苦发涩。所以 3:00–3:15 是在两头之间找平衡，不要为了压酸一路调细。第三，锁紧旋钮拧紧、刀盘不晃，就是在保护对齐，也就是保护山形不变宽。",
      "takeaways": [
        "磨出来的是一个分布：细粉峰 + 主峰（常是双峰），再拖一些大颗粒；细粉来自“压碎”，不是“切”。",
        "细粉萃取快、堵粉床，带来苦涩和滴滤变慢；大颗粒里面萃取不足，带来酸和单薄。",
        "刻度只推主峰左右；分布宽窄靠刀盘几何、材料、对齐和转速。调越细，细粉越多。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以今天不改变量，只加一个“看粉”的动作。\n3. 冲前先校零点：锁紧旋钮顺时针拧到最紧，外圈顺时针转到底对准 0，再逆时针转到 6.6。\n4. 磨完 30 g，先用勺子取一小撮（约 1 g）撒在白纸上，旁边放一枚硬币当比例尺，拍一张照片。看两样东西：比海盐粒大很多的大颗粒多不多；纸上和磨豆机粉杯壁上有没有一层像面粉的细粉。看完把这一小撮倒回粉里一起冲。\n5. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（开始时刻，从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，其余时间是滴滤。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n6. 冲完看一眼粉床：表面一层很细的泥、滴滤到最后越来越慢，多半是细粉在起作用；喝起来苦涩，就记下来，下一杯按计划调粗 3 格（6.6 → 6.9）。\n7. 把照片、总时间和三个词的口感发给我（语音也行），我记进 Coffee Log。",
      "sources": [
        {
          "label": "Coffee ad Astra · Pulling Low-Fines Espresso Shots（Jonathan Gagné，2021）",
          "url": "https://coffeeadastra.com/2021/04/14/pulling-low-fines-espresso-shots/",
          "reliability": "高 · 天体物理学家写的咖啡物理博客：目标峰随刀盘间距移动、宽度看对齐/齿形/材料/转速；细粉峰约 40 µm 不动、量会变；细粉控制流速并会迁移"
        },
        {
          "label": "Uman et al. 2016 · The effect of bean origin and temperature on grinding roasted coffee（Scientific Reports）",
          "url": "https://www.nature.com/articles/srep24483",
          "reliability": "高 · 同行评审论文：EK43 激光衍射测 PSD，四个产地曲线几乎相同、呈双峰；冷豆研磨分布更窄"
        },
        {
          "label": "Barista Hustle · IM 2.03 Erosion",
          "url": "https://www.baristahustle.com/lesson/im-2-03-erosion/",
          "reliability": "中高 · 专业教育课程：研磨是切+压碎，产生细粉和大颗粒（双峰）；细粉细胞全破、靠冲刷，大颗粒靠扩散"
        },
        {
          "label": "Barista Hustle · The EK43 Part Two（Matt Perger，2017）",
          "url": "https://www.baristahustle.com/the-ek43-part-two/",
          "reliability": "中高 · 在 Mahlkönig 工厂用激光衍射对比四台磨：多数呈双峰；分布越宽越难萃取（只测了浓缩，单一豆子）"
        },
        {
          "label": "TIMEMORE 官网 · Chestnut S3 产品页",
          "url": "https://www.timemore.com/products/timemore-manual-coffee-grinder-chestnut-s3",
          "reliability": "中高 · 厂商官方：S2C890 刀盘、定制轴承提高精度，宣称更均匀；属宣传，没给 PSD 数据"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A row of small glass jars holds coffee particles from tiny fines to big boulders, each with a cute face; the medium-sized jars hold the tallest happy piles like a gentle hill curve. Upper right: a sage-green hand grinder character with round glasses pours grounds. Lower right: a smiling ceramic dripper and a magnifying glass. Large empty upper-left and top-center for speech bubbles. No text.",
      "image_alt": "手绘水彩：一排带表情的小玻璃罐，从左到右装着细粉到大颗粒，中等颗粒那几罐堆得最高，连起来像一座小山；右上一个戴圆眼镜的绿色手摇磨豆机在倒粉，右下一个微笑的陶瓷滤杯和一个放大镜。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "都是 6.6，\n怎么又苦又酸？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "粉不是一个尺寸，\n是**一座小山**",
          "x": 34,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "一把粉里的三种颗粒",
        "steps": [
          {
            "label": "细粉 · 快 · 苦涩、堵",
            "color": "#5B4636"
          },
          {
            "label": "主峰 · 你要的尺寸",
            "color": "#9CAF94"
          },
          {
            "label": "大颗粒 · 慢 · 酸、单薄",
            "color": "#D9BE55"
          }
        ]
      },
      "try_big": "看粉",
      "image": "images/2026-10-31.png",
      "tag": ""
    },
    {
      "date": "2026-11-01",
      "code": "IN1",
      "branch": "行业与文化",
      "level": "入门",
      "lesson_no": 28,
      "title": "纽约咖啡地图",
      "summary": "纽约的咖啡地图不是按区画的，是按“谁烘、怎么烘”一层层长出来的：熟食店的商品豆，2003 年起的先锋咖啡馆，外地名牌烘焙商进城，再到 2010 年代布鲁克林的本地烘焙潮。找一杯合你口味的咖啡，先看烘焙风格，再看地址。",
      "body": "**第一层：熟食店的蓝杯子。** Village Voice 2017 年的长文写得很直：不久前，纽约咖啡几乎都是熟食店和小餐馆卖的商品豆，喝它是为了提神，不是为了享受；那只希腊风的 Anthora 蓝白纸杯就是标志。Liz Clayton 的看法是，纽约守着老喝法比别的城市都久，所以精品咖啡来得晚，一来就很猛。\n\n**第二层：先锋咖啡馆（2003 年起）。** 2003 年 Ithaca 的 Gimme! Coffee 在 Williamsburg 开店；2005 年 Café Grumpy 开在 Greenpoint，之后进了曼哈顿，和 Ninth Street Espresso、Joe 一起，把“按单冲煮、自己选豆子”带给纽约人。早期这些店多半不自己烘，用的是 Counter Culture、Intelligentsia、Stumptown 这些外地烘焙商的豆子。\n\n**第三层：外地名牌进城，然后被资本收购。** Stumptown 2009 年进驻 Ace Hotel，后来在 Red Hook 开烘焙厂；La Colombe、Intelligentsia、Blue Bottle 也来了。到 2015 年，Intelligentsia 和 Stumptown 被 JAB 旗下的 Peet's 收购，Blue Bottle 融了约 7,500 万美元。Intelligentsia 的 Doug Zell 说：纽约开店和生活都贵，房租是门槛。\n\n**第四层：本地烘焙潮。** Eater NY 2017 年报道：Variety 的 Erika Vonie 认为，大品牌被收购后，市场给小烘焙商留出了空位；自己烘还能控制更多供应链。真正的门槛是装烘焙机和排烟要几十万美元，所以 Red Hook 的 Pulley Collective 按半天出租烘焙机，Joe 和 Ninth Street 都在那里学着自己烘。Blue Bottle 2017 年 1 月在 Bushwick 开了烘焙厂。Fresh Cup 2016 年的文章补上了另一半地图：Bronx 的 Uptown Roasters（2014 年起）、Queens 的 For Five（约 1,100 家批发客户）、Washington Heights 的 Taszo 用 Devoción 的哥伦比亚豆。\n\n**这张地图对你有什么用。** 同一座城里，风格差很远：Eater 写 Sey 主打“北欧式浅烘、明亮”，这类杯子酸质突出；你喜欢低酸、丝滑饱满、柔和，更该找写着拼配、巧克力、醇厚度的豆子。Devoción 今天的菜单就是现成的例子：手冲吧台是 La Riviera Culturing NIU，官方写“鲜明的百香果酸质”，用了 144 小时以上的发酵；Special Drip 是秋季拼配 Dorado Blend，写的是牛奶巧克力、橙、像枫糖浆一样的醇厚度。你 9/25 在那里喝的冰拿铁觉得没味道，冰和奶都会把味道冲淡；要评价一家店，先点一杯热的黑咖啡。",
      "takeaways": [
        "纽约精品咖啡大致四层：熟食店商品豆 → 2003 年起的先锋咖啡馆 → 外地名牌进城与 2015 年前后的资本收购 → 2010 年代布鲁克林本地烘焙潮。",
        "本地烘焙潮的底层原因：大品牌被收购留出空位，自己烘能控制供应链；烘焙机和排烟很贵，所以出现了 Pulley Collective 这种按半天出租的共享烘焙厂。",
        "找合口味的店，先看烘焙风格和菜单用词，再看地址：北欧式浅烘、发酵处理偏酸亮；拼配、巧克力、醇厚度更接近你的低酸丝滑。"
      ],
      "try_today": "1. 早上冲，下午不喝咖啡。\n2. 配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以今天不改变量。\n3. 冲前校零点：锁紧旋钮顺时针拧到最紧，外圈顺时针转到底对准 0，再逆时针转到 6.6。\n4. 先按秤上的 Timer 键，看到读数在走再注水。下面每段写的是计时器读数（开始时刻，从按下 Timer 累计）：每段一开始就注水，注到目标克数后就等，其余时间是滴滤。\n   - 0:00–0:40 闷蒸：开头约 10 秒绕圈注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n5. 今天是周日，想出门的话，上午去一家 Devoción（曼哈顿有 NoMad 1134 Broadway、Flatiron 25 E 20th St，周末 7:30 开门），点一杯热的 Special Drip「Dorado Blend」，不加冰、不加奶。它和 Giant Steps 都是巧克力系拼配，正好对照：比一比醇厚度和酸。\n6. 练读菜单：看到“北欧式浅烘”“vibrant acidity”“发酵 / Culturing”，多半偏酸亮；看到“拼配”“巧克力”“body / 醇厚度”，更接近你的口味。\n7. 把总时间和三个词的口感发给我（语音也行），我记进 Coffee Log。",
      "sources": [
        {
          "label": "Village Voice · Stay Woke: Inside the Third-Wave Coffee Revolution（Liz Clayton，2017）",
          "url": "https://www.villagevoice.com/stay-woke/",
          "reliability": "中高 · 资深咖啡记者的长文，有多位店主和 CEO 的直接引语；2017 年的文章，之后的变化没写进去"
        },
        {
          "label": "Fresh Cup · New York's Own Coffee（Rachel Northrop，2016）",
          "url": "https://freshcup.com/new-yorks-own-coffee/",
          "reliability": "中高 · 咖啡行业杂志：列出纽约本地烘焙商谱系，写了 Bronx、Harlem、Queens 的店；2016 年的数据"
        },
        {
          "label": "Eater NY · Coffee Roasters Are Opening in New York Faster Than Ever（Melissa McCart，2017）",
          "url": "https://ny.eater.com/2017/8/25/16202348/coffee-roasters-new-york-brooklyn",
          "reliability": "中 · 餐饮媒体新闻：本地烘焙潮的原因、Pulley Collective、Blue Bottle Bushwick 烘焙厂；篇幅短"
        },
        {
          "label": "Devoción 官网 · Visit our cafés",
          "url": "https://www.devocion.com/pages/cafes",
          "reliability": "中高 · 店家官方：门店地址、营业时间、当季菜单和风味描述；风味描述属于宣传"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A loose watercolor map of New York City: Manhattan skyline, East River, a small bridge. Cute characters with faces: a paper deli coffee cup and a ceramic pour-over dripper in Manhattan, a sage-green hand grinder with round glasses holding a map in the middle, a small roaster machine puffing steam and a rooftop water tower in Brooklyn. Large empty upper-left and top-center for speech bubbles. No text.",
      "image_alt": "手绘水彩：一张纽约地图，左边是曼哈顿的高楼，旁边一只微笑的熟食店纸杯和一个皱眉的手冲滤杯；中间一座小桥跨过河，一个戴圆眼镜的绿色手摇磨豆机拿着地图；右边布鲁克林有一台冒着热气、带笑脸的烘焙机和一座水塔。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "纽约这么多店，\n从哪喝起？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "先看**烘焙风格**，\n再看地图",
          "x": 34,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "从熟食店到本地烘焙（大致）",
        "steps": [
          {
            "label": "熟食店 · 商品豆",
            "color": "#5B4636"
          },
          {
            "label": "先锋咖啡馆 · 2003 起",
            "color": "#9CAF94"
          },
          {
            "label": "本地烘焙潮 · 2010s",
            "color": "#D9BE55"
          }
        ]
      },
      "try_big": "先看风格",
      "image": "images/2026-11-01.png",
      "tag": ""
    },
    {
      "date": "2026-11-02",
      "code": "TA3",
      "branch": "品鉴与风味",
      "level": "进阶",
      "lesson_no": 29,
      "title": "杯测入门",
      "summary": "杯测是一种“把冲煮手法拿掉”的喝法：固定粉水比、水温、研磨和时间，粉直接泡在碗里，谁来做都一样。这样杯里剩下的差别只来自豆子本身。拿它和你的手冲对照，就能分清“是豆子的问题”还是“是我冲的问题”。",
      "body": "**为什么要杯测。** 手冲有很多变量：注水快慢、闷蒸、总时间。第 2 杯偏酸、放凉后发苦，可能来自豆子，也可能来自操作（那杯没按 Timer，总时间约 3:45 是估计值）。杯测把这些变量全部固定，像做实验时的“对照组”。Royal Coffee 的指南说，杯测是行业里大致标准化的感官评估方法，用来判断一支豆子的品质潜力、烘焙是否成功、有没有瑕疵。\n\n**配方是固定的。** SCA 标准：每 150 mL 水用 8.25 g 豆，约 1:18（Barista Hustle 写成 55 g/L，推荐 10 g 粉配 180 mL 水）；水温 92.2–94.4 °C；研磨比滤纸手冲略粗，70–75% 的粉能穿过 20 号筛（850 µm）。按豆子称重，再磨。2024 年起，SCA 用 Coffee Value Assessment（SCA-102/103/104）取代了 2004 年的杯测规程和评分表，但准备方法的核心没变。\n\n**流程有三个关键时刻。** ① 闻干粉（香气）。② 注水到碗沿，按计时；粉浮起来结成一层“壳”。Royal 写 4:00 破壳，Barista Hustle 写 5:00：用勺子推开壳，搅 3–4 下，鼻子凑近，闻冲出来的湿香，然后撇掉浮沫和浮粉。③ 等降温再喝：Royal 写约 77 °C（170 °F），通常是注水后 10–15 分钟；Barista Hustle 建议在 65 °C、55 °C、45 °C 各尝一次，并提醒用温度计判断，不要只看时间，因为碗的材质散热不同。\n\n**啜吸。** 用勺子快速“嘶”一口，让咖啡雾化铺满舌头，香气马上冲到鼻腔后部。Barista Hustle 解释：啜吸把液体甩到喉咙后壁，香气几乎立刻到达嗅觉区，比慢慢等鼻后嗅觉更快。可以吐掉，避免一早上喝太多咖啡因。\n\n**对你这袋豆子的意义。** Barista Hustle 的评分表把“苦”分成好苦和坏苦：好的苦要靠甜感撑着；深烘时咖啡酸分解出苯基茚满（phenylindanes），苦味刺、留得久，而且比别的苦味物质萃得慢。如果杯测碗在 45 °C 时也发苦，那是 Giant Steps 这支深烘拼配在养豆第 47 天的本色；如果杯测碗顺、手冲却苦，问题在冲煮，下一步该查萃取不均。",
      "takeaways": [
        "杯测 = 固定配方的浸泡：约 1:18（8.25 g / 150 mL）、约 93 °C、比手冲略粗、4–5 分钟破壳。所有人做法一样，所以杯里的差别只来自豆子。",
        "三个时刻：闻干粉 → 破壳闻湿香 → 降温后在不同温度啜吸。很多缺点（比如苦）放凉才露出来，所以要在几个温度各尝一次。",
        "拿杯测碗和自己的手冲对照：两边都酸 / 苦，是豆子的特点；只有手冲酸 / 苦，是冲煮的问题，回去查总时间和萃取不均。"
      ],
      "try_today": "1. 早上做，下午不喝咖啡。手冲配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。还没有第 3 杯的数据，所以手冲不改变量。\n2. 加一碗小杯测（只用 11 g 豆，剩余豆子够用）：找一只约 200 mL 的马克杯或碗，先称满杯水重，按 0.055 g/mL 算粉重（200 mL → 11 g）。\n3. 研磨比手冲略粗：S3 刻度先用 **7.5** 作为起点（比 6.6 调粗 9 格）。这个数字是估计的起点，不是从筛网测出来的。磨完先闻干粉，记一个词。\n4. Fellow 设 93 °C。下面写的是计时器读数（开始时刻，从按下 Timer 累计）：\n   - 0:00 开始注水，快速注到杯沿（约 200 g），然后等，不要搅。\n   - 4:00 破壳：勺子推开浮粉，搅 3 下，鼻子凑近闻湿香，记一个词；再用两把勺子撇掉浮沫和浮粉。\n   - 约 10:00 起第一次啜吸（够烫但不烫嘴）；约 15:00 再尝一次；约 20:00 第三次（温热）。没有温度计，时间只是大概。\n5. 杯测碗和手冲杯并排比：酸、苦、醇厚度，各打一个 1–5 的分。\n6. 判断：两边都酸 / 苦 → 是豆子的特点，考虑下一袋换更合口味的豆；只有手冲酸 / 苦 → 是冲煮问题，下一杯按注水表把总时间做准。\n7. 把总时间、两边的三个词发给我（语音也行），我记进 Coffee Log。",
      "sources": [
        {
          "label": "Royal Coffee · Cupping Protocols and Procedures（PDF）",
          "url": "https://cdn.royalcoffee.com/wp-content/uploads/2018/06/21124501/Copy-of-Cupping-Protocols-and-Procedures-Google-Docs.pdf",
          "reliability": "中高 · 大型生豆进口商的实操指南，列出 SCA 的配方、器具和流程；基于 2004 版 SCA 规程"
        },
        {
          "label": "Barista Hustle · Cupping Protocols v2（PDF，2024）",
          "url": "https://www.baristahustle.com/wp-content/uploads/2024/01/Barista-Hustle-Cupping-Protocols-10_01_2024.pdf",
          "reliability": "高 · 专业咖啡教育机构的规程，带文献引用：55 g/L、5:00 破壳、65/55/45 °C 三次品尝、苦味化学"
        },
        {
          "label": "SCA · The SCA Officially Adopts CVA Descriptive and Affective Assessments as New Cupping Standards",
          "url": "https://sca.coffee/sca-news/sca-new-cva-cupping-standards-7ga28",
          "reliability": "高 · SCA 官方公告：SCA-102/103/104 取代 2004 年杯测规程和评分表"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. Two identical white ceramic cupping bowls with a crust of floating grounds; a cute round cupping-spoon character breaking the crust with aroma steam curling up; a sage-green hand grinder with round glasses sniffing the steam with eyes closed; a smiling kitchen scale with a dial; a small cup and a rinse glass. Large empty upper-left and top-center for speech bubbles. No text.",
      "image_alt": "手绘水彩：木桌上两只一样的白色杯测碗，表面浮着一层咖啡粉；一个圆脑袋的杯测勺笑着破壳，热气冒出来；戴圆眼镜的绿色手摇磨豆机闭着眼凑近闻；旁边一台带笑脸的秤、一只小杯和一杯清水。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "酸是豆子的，\n还是我冲的？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "泡一碗**杯测**，\n把手法拿掉",
          "x": 34,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "杯测碗降温时尝三次（Barista Hustle）",
        "steps": [
          {
            "label": "65 °C · 烫但能喝",
            "color": "#5B4636"
          },
          {
            "label": "55 °C · 香气最足",
            "color": "#9CAF94"
          },
          {
            "label": "45 °C · 缺点露出来",
            "color": "#D9BE55"
          }
        ]
      },
      "try_big": "1:18",
      "image": "images/2026-11-02.png",
      "tag": ""
    },
    {
      "date": "2026-11-03",
      "code": "REV1",
      "branch": "复盘",
      "level": "入门",
      "lesson_no": 30,
      "title": "第一个月复盘 · 一张图收住 29 课",
      "summary": "29 课讲下来，可以收成一句话：杯子的味道主要由两个数决定，浓度（TDS）和萃取率（EY）；研磨、水温、总时间、注水，都只是把这两个数推到某个位置的手段。你要的低酸、丝滑饱满，方向是“萃取率往上推一点，浓度不必更高”。而这个月真正缺的不是知识，是第 3 杯的数据。",
      "body": "**一个月学了什么。** 10/3 从 EX1「偏酸 = 萃取不足？」开始，一路讲了萃取原理、研磨、水温、粉水比、水、注水、滤杯、产区、处理法、豆种、品鉴、存豆、清洁、刻度地图、杯测，共 29 课。拆开看很多，合起来其实是一张图：横轴萃取率，纵轴浓度。\n\n**今天再用一篇论文把它钉牢。** UC Davis 的 Batali 等人（2020）用同一支豆、同一台滴滤机，把浓度和萃取率各做到 9 个目标点，再分别用 87 / 90 / 93 °C 冲，训练过的品鉴小组盲测 31 个风味。结论有三条：① 浓度和萃取率固定时，水温几乎尝不出差别（31 个属性里只有“坚果”有很小的差异）。② “酸”是变化最大的属性：浓度高、萃取率低时最酸，萃取率升高后明显下降；作者推测是有机酸溶得快，后面慢慢萃出的苦味和烘焙味把它“盖住”。③ 苦、涩、醇厚（Viscous）主要跟着浓度走，和萃取率关系不显著。\n\n**对你这袋 Giant Steps 的意思。** 第 1 杯 S3 刻度 7.0、总时间 2:30，偏酸、醇厚度不足：萃取率偏低。第 2 杯调细到 6.6，入口顺了、咽下不回酸，但总时间约 3:45 是估计值（误按了秤的另一个键），放凉后发苦。按这篇论文的图：酸减少，说明萃取率往上走了；凉了发苦，更可能是浓度偏高或萃取不均，而不是水温问题。所以水温 93 °C 继续不动，下一步唯一要做的，是把总时间测准，看 6.6 到底落在图上的哪里。\n\n**诚实的一句。** 从 10/3 到今天，第 3 杯一直没冲。课程再多，没有新数据，配方就只能停在原地。豆子养豆第 48 天，深烘拼配的香气在走下坡；趁还剩约 280 g，冲一杯把总时间记下来，比再读十课更有用。",
      "takeaways": [
        "整个月的地图：味道主要由浓度（TDS）和萃取率（EY）决定。研磨、水温、总时间、注水都是推动这两个数的手段，一次只动一个变量。",
        "UC Davis 盲测：浓度和萃取率固定时，87–93 °C 几乎尝不出差别；酸随萃取率升高而下降，苦和醇厚主要跟着浓度走。",
        "你的下一步不是新知识，而是第 3 杯：S3 刻度 6.6、按下 Timer、测准总时间。有了这个数，才知道往哪边调。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键，看到读数在走再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00 开始闷蒸，注到 60 g，然后等。\n   - 0:40 开始第 2 段，注到 150 g，然后等。\n   - 1:10 开始第 3 段，注到 250 g，然后等。\n   - 1:40 开始第 4 段，注到 350 g，然后等滴滤结束。\n3. 滴滤结束时看计时器读数，这就是总时间。\n4. 热的时候喝一口、放凉再喝一口，各说一句：酸不酸、苦不苦、醇厚度够不够，再给一个评分 1–5。\n5. 语音发给我就行，我记进 Coffee Log，明天按这个数给第 4 杯的调整。",
      "sources": [
        {
          "label": "Batali, Ristenpart, Guinard · Brew temperature, at fixed brew strength and extraction, has little impact on the sensory profile of drip brew coffee（Scientific Reports，2020-10-05）",
          "url": "https://www.nature.com/articles/s41598-020-73341-4",
          "reliability": "高 · UC Davis 同行评审、训练品鉴小组盲测；但用的是商用平底滴滤机和一支中烘水洗豆，不是 Blue Bottle 滤杯和深烘拼配"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A white ceramic cone dripper character at a wooden desk looks back over a month calendar sketchbook, hand on chin; a sage-green hand grinder with round glasses, a gooseneck kettle, a kitchen scale with dials, a small hourglass and a half-empty bean sack with spilled beans. Large empty upper-left area for speech bubbles. No text.",
      "image_alt": "手绘水彩：一只白色滤杯托着下巴，坐在木桌前翻看一整个月的日历本；旁边是戴圆眼镜的绿色手摇磨豆机、手冲壶、带表盘的秤、一个小沙漏，还有一只半空的豆袋，洒出几颗豆子。左上留白给气泡。",
      "bubbles": [
        {
          "text": "学了 29 课……\n到底记住什么？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "两个数：**浓度、萃取率**\n下一步：测准第 3 杯",
          "x": 4,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "酸随萃取率升高而下降（UC Davis 滴滤盲测，示意）",
        "steps": [
          {
            "label": "萃取率低 · 最酸",
            "color": "#D9BE55"
          },
          {
            "label": "萃取率中 · 酸减弱",
            "color": "#9CAF94"
          },
          {
            "label": "萃取率高 · 烘焙味盖住酸",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "3:00–3:15",
      "image": "images/2026-11-03.png",
      "tag": ""
    },
    {
      "date": "2026-11-04",
      "code": "TA4",
      "branch": "品鉴与风味",
      "level": "入门",
      "lesson_no": 31,
      "title": "嗅觉入门 · 鼻前嗅与鼻后嗅",
      "summary": "咖啡的“味道”大半其实是气味。同一批香气分子走两条路到鼻子顶端：凑近杯口吸进去，是鼻前嗅；喝进嘴里、呼气时从喉咙后面上去，是鼻后嗅。第二阶段从这里开始：先学会分开用这两条路，再谈香气分子和豆子。",
      "body": "**两条路，一个终点。** 闻香和尝味靠的是不同的器官：舌头只分辨酸、甜、苦、咸、鲜，巧克力、坚果、焦糖这些描述全部来自鼻腔顶部的嗅觉区。香气分子到那里有两条路：一条从鼻孔进（鼻前嗅，喝之前闻杯子），一条从口腔后方经过软腭上去（鼻后嗅，含着咖啡或咽下后呼气）。我们常说的“尝到巧克力味”，其实是鼻后嗅，只是大脑把它算到了嘴里。\n\n**为什么两条路闻到的不一样。** 嘴里的咖啡被体温加热、被舌头搅动，又混着味觉信号一起进大脑。俄亥俄州立大学 Paravisini 等人（2019）做过一个干净的实验：把同一份咖啡香气提取物分别加进 7 种苦味物质，鼻前嗅（直接闻）小组分不出区别，仪器测到的挥发出来的香气也几乎不变；但含在嘴里用鼻后嗅评，焦糊、焦糖这些香气的强度差了最多 4 分（10 分制）。结论是：苦味不改变飘出来的分子，改变的是大脑怎么“读”这些分子。\n\n**对你这袋 Giant Steps 的意思。** 第 1 杯你写过“香气和入口的酸感反差大”，第 2 杯写“香气弱，像普通热美式”。这两句都是鼻前嗅的记录。今天加一件事：喝的时候刻意做一次鼻后嗅，看巧克力、烘焙味是不是在嘴里才出来。深烘拼配杯口香气内敛，在嘴里反而更完整，这是很常见的情况。另外 Paravisini 的结果也提醒一点：苦味会改变你在嘴里闻到的东西，所以萃取得更均匀、苦少一点，鼻后嗅到的香气也会跟着变。",
      "takeaways": [
        "舌头只管酸、甜、苦、咸、鲜；巧克力、坚果、焦糖这些描述都来自嗅觉。",
        "鼻前嗅＝凑近杯口吸气；鼻后嗅＝含着或咽下后从鼻子呼气。同一批分子，两条路，感受不同。",
        "嘴里的苦味会改变鼻后嗅读到的香气（Paravisini 2019），所以冲煮均匀也会影响你“闻”到的东西。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **鼻前嗅**：杯子稍凉 1–2 分钟后，凑近杯口短吸 2–3 下，说一个词。\n4. **捏鼻子试验**：捏住鼻子喝一小口，只剩酸甜苦；含着别咽，松开鼻子、用鼻子慢慢呼气，这一下冒出来的就是鼻后嗅。再说一个词。\n5. 两个词不一样很正常。语音发给我，连同总时间和评分 1–5，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Paravisini, Soldavini, Peterson, Simons, Peterson · Impact of bitter tastant sub-qualities on retronasal coffee aroma perception（PLOS ONE，2019-10-03）",
          "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0223280",
          "reliability": "高 · 同行评审，训练品鉴小组 + GC/MS；但用的是咖啡香气提取物加苦味物质，不是整杯手冲"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A smiling white coffee cup with a green steam character sniffing above it (orthonasal), an amber aroma ribbon rising from an open mouth up into a nose (retronasal), a sage-green hand grinder with round glasses holding a magnifying glass. Empty upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：一只微笑的白色咖啡杯，杯口升起一缕带鼻子的绿色蒸汽在闻香；右边一条琥珀色香气从张开的嘴里绕上鼻子；戴圆眼镜的绿色手摇磨豆机举着放大镜在看。左上留白给气泡。",
      "bubbles": [
        {
          "text": "闻着淡淡的……\n香气去哪了？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "含一口，**从鼻子呼气**\n鼻后嗅才是主场",
          "x": 4,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "香气的两条路",
        "steps": [
          {
            "label": "鼻前嗅 · 杯口吸气",
            "color": "#9CAF94"
          },
          {
            "label": "口中加热 + 味觉混入",
            "color": "#D9BE55"
          },
          {
            "label": "鼻后嗅 · 呼气时的“味道”",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "2 条路",
      "image": "images/2026-11-04.png",
      "tag": ""
    },
    {
      "date": "2026-11-05",
      "code": "TA5",
      "branch": "品鉴与风味",
      "level": "进阶",
      "lesson_no": 32,
      "title": "关键香气分子 · 咖啡香从哪来",
      "summary": "咖啡里有上千种挥发物，但撑起香气的只是几十种“关键分子”。一种分子香不香，不看多少，看浓度超过闻觉阈值多少倍（OAV）。它们几乎都是烘焙时生出来的：美拉德反应和焦糖化给坚果、焦糖、面包香，绿原酸分解给烟熏、木质香。",
      "body": "**多不等于香。** 2025 年北京工商大学 Chen 等人用 GC-O（仪器分离 + 人鼻子逐个闻）分析四款中烘阿拉比卡，共闻出 85 种有气味的物质。判断谁重要有两把尺：一是稀释多少倍还闻得到（FD 值），二是浓度除以闻觉阈值（OAV）。糠醇含量最高，但阈值也高，OAV 只有 17–31；4-乙烯基愈创木酚含量很低，阈值却只有 0.003 mg/kg，OAV 高达 340–761，是四款咖啡里影响最大的一个。\n\n**几个要记住的名字。** 吡嗪类（如 2,3,5-三甲基吡嗪）给坚果、可可香，拿掉它，Colombia 样品的巧克力坚果感明显下降；呋喃酮（furaneol）给焦糖、棉花糖香；愈创木酚和 4-乙烯基愈创木酚给木质、烟熏香；糠醛给杏仁、烤面包。前两类主要来自美拉德反应和糖的热分解，酚类来自绿原酸在烘焙中分解。\n\n**对你这袋 Giant Steps 的意思。** 它是深烘拼配，焦糖、可可、烟熏这几类分子本来就多，所以杯口香气“内敛”不是没有，是挥发性最强的那部分在养豆 50 天里散掉了，剩下的多是沸点高、要靠热和嘴里加温才出来的分子。所以今天不改配方，只改“闻”的方法：分三个时刻闻，给每次找一个大类。",
      "takeaways": [
        "香不香看 OAV（浓度 ÷ 阈值），不看含量：含量最高的糠醇贡献不如微量的 4-乙烯基愈创木酚。",
        "吡嗪＝坚果可可，呋喃酮＝焦糖，愈创木酚类＝烟熏木质，糠醛＝杏仁烤面包。",
        "这些分子几乎都在烘焙里生成：美拉德反应、焦糖化、绿原酸分解。深烘豆偏焦糖、可可、烟熏，就是这么来的。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **三次闻香**：① 磨完的干粉；② 闷蒸时的湿粉；③ 杯子稍凉后。每次只在“坚果 / 焦糖 / 烟熏”里挑一个最明显的。\n4. 把三个词连同总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Chen, Wu, Wang, Sun, Chen · Identification of Key Aroma-Active Compounds in Commercial Coffee Using GC-O/AEDA and OAV Analysis（Foods，2025-09-13）",
          "url": "https://www.mdpi.com/2304-8158/14/18/3192",
          "reliability": "中高 · 同行评审，GC-O + 定量 + 重组/缺失实验；但只测了四款中烘水洗阿拉比卡粉，不是深烘拼配、也不是冲好的杯"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A smiling white coffee cup whose steam turns into cute aroma characters: a hazelnut, a caramel drop, a smoke wisp, a piece of toast. A sage-green hand grinder with round glasses inspects them through a magnifying glass. Empty upper-left for speech bubbles. No text.",
      "image_alt": "手绘水彩：微笑的白色咖啡杯冒出热气，热气变成榛子、焦糖滴、烟雾和吐司几个小角色；戴圆眼镜的绿色磨豆机举着放大镜在看。左上留白给气泡。",
      "bubbles": [
        {
          "text": "上千种分子……\n谁才是主角？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "看 **OAV**：\n浓度 ÷ 阈值",
          "x": 4,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "香气从哪来",
        "steps": [
          {
            "label": "美拉德 · 坚果可可（吡嗪）",
            "color": "#9CAF94"
          },
          {
            "label": "焦糖化 · 焦糖（呋喃酮）",
            "color": "#D9BE55"
          },
          {
            "label": "绿原酸分解 · 烟熏（愈创木酚）",
            "color": "#5B4636"
          }
        ]
      },
      "try_big": "3 次闻",
      "image": "images/2026-11-05.png",
      "tag": ""
    },
    {
      "date": "2026-11-06",
      "code": "TA6",
      "branch": "品鉴与风味",
      "level": "入门",
      "lesson_no": 33,
      "title": "怎么练鼻子：每天五分钟气味训练",
      "summary": "鼻子能练。嗅觉训练靠反复暴露、对照、说出名字，把气味钉到词语上。厨房里的可可粉、红糖就是简化版气味库；对养豆第 51 天、香气已经偏弱的 Giant Steps，对照物比“空想一个词”更管用。",
      "body": "**闻香不是天赋。** Hummel 等人（2009）让嗅觉减退患者每天早晚各闻 4 种气味（玫瑰、桉树、柠檬、丁香）约 10 秒，坚持 12 周：训练组里约 28% 整体嗅觉明显改善，对照组只有 6%。机制是嗅觉通路有可塑性——反复、短时、有结构的暴露，能提高敏感度，而不只是“习惯了那个味”。\n\n**咖啡人同样成立。** Steen 等人（2023）给 44 名咖啡专业人士做了 6 周在线训练（含 Le Nez du Café 36 香识别）：平均识别率提升约 15%，练得越勤进步越大。专业杯测训练和病理康复用的是同一套逻辑：对照 → 命名 → 再对照。Le Nez 官方用法也一样——先盲闻，再对答案，每天几瓶，把没认出的留到下次。\n\n**对你这袋 Giant Steps。** 深烘拼配、养豆第 51 天，挥发性最强的那一层已经散了，杯里香气弱是事实，不是你鼻子坏了。所以今天不改配方，只加五分钟对照：先闻可可粉和红糖（深烘常见的两个锚点），再闻湿粉，逼自己选一个更像的词。词说出来，气味才进记忆。",
      "takeaways": [
        "嗅觉有可塑性：短时、反复、有结构的暴露，能提高敏感度（Hummel 2009）。",
        "对照 + 命名是核心：先盲闻，再说出词语，再对答案；咖啡专业训练平均也能涨约 15%（Steen 2023）。",
        "养豆 51 天的深烘豆香气弱是常态；厨房参照物（可可粉、红糖）比空想形容更管用。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. **冲前五分钟气味训练**：取一点可可粉、一点红糖，闭眼各闻约 10 秒，说出名字（“可可”“红糖”）。再磨豆，闻湿粉（闷蒸时），只在这两个词里挑一个更像的。\n3. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 把“更像可可 / 更像红糖 / 都不像”连同总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Hummel, Rissom, Reden, Hähner, Weidenbecher, Hüttenbrink · Effects of olfactory training in patients with olfactory loss（The Laryngoscope，2009）",
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/lary.20101",
          "reliability": "高 · 同行评审临床研究；12 周、每天 2 次、4 气味训练，训练组约 28% 整体嗅觉改善 vs 对照组 6%；对象是嗅觉减退患者，不是咖啡品鉴"
        },
        {
          "label": "Steen, Münchow, Jensen, Kjaer, Waehrens, Bredie · Evaluation of a sensory and cognitive online training tool for odor recognition in professional coffee tasters（Journal of Sensory Studies，2023）",
          "url": "https://doi.org/10.1111/joss.12819",
          "reliability": "高 · 同行评审开放获取；44 名咖啡专业人士、6 周在线训练，Le Nez 36 香识别平均提升约 15%，完成量与进步正相关"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. A kitchen scent-training scene: cute jars of cocoa powder and brown sugar with friendly faces, a blindfolded smiling coffee cup sniffing them, a sage-green hand grinder peeking curiously. Empty upper-left and upper-center for speech bubbles. No text anywhere in the image.",
      "image_alt": "手绘水彩：可可粉罐和红糖罐带着笑脸，蒙眼的咖啡杯在盲闻，旁边戴圆眼镜的绿色磨豆机探头偷看；左上留白给气泡。",
      "bubbles": [
        {
          "text": "香气好弱……\n鼻子是不是废了？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "先对照：\n可可？还是红糖？",
          "x": 4,
          "y": 32,
          "tail": "left"
        }
      ],
      "try_big": "5 分钟",
      "image": "images/2026-11-06.png",
      "tag": "",
      "gradient": {
        "label": "气味怎么进记忆",
        "steps": [
          {
            "label": "反复暴露",
            "color": "#9CAF94"
          },
          {
            "label": "对照参照物",
            "color": "#D9BE55"
          },
          {
            "label": "说出名字",
            "color": "#5B4636"
          }
        ]
      }
    },
    {
      "date": "2026-11-07",
      "code": "TA7",
      "branch": "品鉴与风味",
      "level": "进阶",
      "lesson_no": 34,
      "title": "风味轮进阶：从大类到具体描述",
      "summary": "风味轮要从中心往外用：内圈是大类，外圈才是具体词。Giant Steps 养豆第 52 天、深烘拼配，主要落在「烘焙」「坚果/可可」「甜」三块——先选大类，再往外推一步（可可→黑巧克力），比空想一个华丽形容词更准。",
      "body": "**风味轮不是海报，是决策树。** SCA 与 World Coffee Research 合作的 Coffee Taster’s Flavor Wheel，刻意让品鉴者从圆心往外走：中心是最笼统的大类，越往外越具体。你可以说停在任何一层，但走得越远，描述就越可核对。例：先感到「果香」→ 中圈选「柑橘」→ 外圈落到「柠檬」还是「葡萄柚」。走完一条，再回中心开下一条。\n\n**词从哪来、环怎么排。** 轮上的词来自 WCR Sensory Lexicon（约 110 个可校准属性，各有定义与参照物）。环与邻接关系不是委员会拍脑袋：UC Davis 用 72 人的自由多重分类，再做层级聚类与多维标度，才定下九大类与内外圈位置。所以「坚果/可可」挨着「甜」「烘焙」，是因为专业品鉴者经常把它们分在一起——深烘豆刚好落在这片棕色地带。\n\n**对你这袋 Giant Steps。** 养豆第 52 天的深烘拼配，挥发性果花香早就弱了；杯里更常出现的是烘焙、可可、焦糖甜。今天不改配方，只加命名练习：干粉、湿粉、入口各走一轮——先报内圈大类（烘焙 / 坚果可可 / 甜），再强迫自己往外推一个更具体的词。词对了，下次对照才有锚点。",
      "takeaways": [
        "用法是从中心往外：大类 → 亚类 → 具体描述；可随时停，但外圈更可核对（SCA）。",
        "词库来自 WCR Lexicon；环的结构来自 UC Davis 分类研究，不是装饰性排布。",
        "深烘豆常落在烘焙、坚果/可可、甜；Giant Steps day 52 先在这三块里细化，比硬找花果香更诚实。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. **风味轮命名练习**（干粉 / 湿粉 / 入口各一轮）：先报内圈大类——只在「烘焙」「坚果/可可」「甜」里选；再往外推一步（例：可可→黑巧克力；甜→焦糖；烘焙→烤坚果/烟熏）。说不出外圈就停在大类，诚实记下。\n3. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 把三轮「大类→具体词」连同总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Specialty Coffee Association · How to Use the Coffee Taster’s Flavor Wheel in Eight Steps",
          "url": "https://sca.coffee/sca-news/how-to-use-the-flavor-wheel-in-eight-steps-ab2hy",
          "reliability": "高 · SCA 官方用法说明；明确要求从中心往外走，内圈笼统、外圈具体"
        },
        {
          "label": "World Coffee Research · Sensory Lexicon",
          "url": "https://worldcoffeeresearch.org/resources/sensory-lexicon",
          "reliability": "高 · 风味轮词库来源；约 110 个属性，各有定义与强度参照；Lexicon 2.0（2017）"
        },
        {
          "label": "Emma Sage (SCAA) · A Science Primer on the SCAA/WCR Coffee Taster’s Flavor Wheel（Comunicaffe，转载 SCAA Chronicle）",
          "url": "https://www.comunicaffe.com/a-science-primer-on-the-scaawcr-coffee-tasters-flavor-wheel/",
          "reliability": "中高 · SCAA 科学经理原文；说明 UC Davis 72 人自由多重分类如何定九大类与环层（非同行评审论文正文）"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on cream paper #F4EEE1, 16:9. Cute coffee cup beside three concentric flavor-wheel rings with soft brown/cocoa wedges, NO text/letters/numbers. Friendly sage grinder peeks in. Empty upper-left/center for speech bubbles.",
      "image_alt": "手绘水彩：微笑咖啡杯旁是三圈同心风味轮色块（无文字），戴圆眼镜的绿色磨豆机探头偷看；左上留白给气泡。",
      "bubbles": [
        {
          "text": "只会说「咖啡味」……\n怎么说得更准？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "先选大类，\n再往外走一步。",
          "x": 4,
          "y": 32,
          "tail": "left"
        }
      ],
      "try_big": "内→外",
      "image": "images/2026-11-07.png",
      "tag": "",
      "gradient": {
        "label": "深烘常见落点",
        "steps": [
          {
            "label": "坚果/可可",
            "color": "#8B5E3C"
          },
          {
            "label": "甜",
            "color": "#D9BE55"
          },
          {
            "label": "烘焙",
            "color": "#5B4636"
          }
        ]
      }
    },
    {
      "date": "2026-11-08",
      "code": "RO1",
      "branch": "烘焙与养豆",
      "level": "入门",
      "lesson_no": 35,
      "title": "烘焙度如何改变香气",
      "summary": "浅烘更容易留下花、果、酸这类产地香；中烘靠美拉德反应和焦糖化，把糖和氨基酸变成坚果、焦糖、可可；再往深烘，愈创木酚一类的烟熏酚味上来，酸降低，一部分果甜香还会退场。Giant Steps 被标成深烘，官方风味是可可、烤棉花糖、全麦饼干——几乎都是烘焙香。这正对上你要的低酸、丝滑饱满。",
      "body": "**你闻到的「咖啡香」，大部分是烘焙烤出来的。** 生豆里主要是前体：糖、氨基酸、绿原酸。Barista Hustle 的说明：大约 140 °C 起，还原糖和氨基酸开始显著发生美拉德反应；超过 170 °C，焦糖化会消耗剩下的糖。终点产物之一是类黑精——它们让豆子变成棕色，带来烘焙、麦芽、面包、苦和焦的味道，也给杯子增加醇厚度。\n\n**浅、中、深，杯里换的是主角。** Laukaleja 与 Kruma 2019 年的综述汇总了多篇研究：浅烘或浅中烘更突出果香、酸和柑橘调；到了深烘，愉快的产地型香气减少，杯里转向咖啡本味、烘焙和焦香。综述的化合物表里，带花果香的苯乙醛、带煮苹果香的 (E)-β-突厥酮，都是浅烘浓度最高；中烘时丁二酮一类的黄油味会上来。\n\n**深烘不只是颜色更深。** Mayer、Czerny 与 Grosch 1999 年用稳定同位素稀释法测定了 28 种关键气味物。摘要写：从中烘加到深烘时，愈创木酚、4-乙基愈创木酚和 3-甲基-2-丁烯-1-硫醇明显增加（哥伦比亚、肯尼亚拼配和哥伦比亚 Tipica 都见到）；在 Tipica 上，羰基化合物、焦糖香的呋喃酮、甲硫基丙醛和 (E)-β-突厥酮反而下降。烟熏酚味加强，一部分果甜香退场。综述还提到：绿原酸随烘焙分解，酸感下降；烘得过深会生成苯基茚满，苦得更冲。\n\n**对你这袋 Giant Steps。** Blue Bottle 官方写它是深烘，为了带出厚重的巧克力感，风味是可可、烤棉花糖、全麦饼干——几乎全是烘焙香，不是花果产地香。养豆已经第 53 天，挥发性香气本来就弱。今天不改配方，只问一句：你闻到的更像烘焙给的，还是产地给的？",
      "takeaways": [
        "香气主要在烘焙中生成：约 140 °C 起美拉德反应，约 170 °C 起焦糖化；类黑精带来烘焙味，也增加醇厚度（Barista Hustle）。",
        "浅烘偏花果酸，深烘偏烘焙、可可、烟熏；从中烘到深烘，愈创木酚类增加，部分果甜香下降（Laukaleja 综述；Mayer 等 1999 摘要）。",
        "Giant Steps 的官方描述几乎全是烘焙香；今天用「产地 vs 烘焙」给它定性，比硬找花果更诚实。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. **产地香还是烘焙香**（干粉 / 湿粉 / 入口各判一次）：更像「烘焙来的」（可可、烤棉花糖、焦糖、烟熏）还是「产地来的」（花、果、明亮酸）？可以再补一个具体词（接昨天的风味轮：大类→外圈）。说不准就写「说不准」。\n3. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 把三次「产地 / 烘焙」判断连同总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Laukaleja & Kruma (2019) · Influence of the roasting process on bioactive compounds and aroma profile in specialty coffee（FoodBalt）",
          "url": "https://llufb.llu.lv/conference/foodbalt/2019/Laukaleja_Kruma_N080_FoodBalt2019.pdf",
          "reliability": "中高 · 会议综述，汇总多篇烘焙度与香气、绿原酸研究；我读了全文 PDF"
        },
        {
          "label": "Mayer, Czerny & Grosch (1999) · Influence of provenance and roast degree on the composition of potent odorants in Arabica coffees",
          "url": "https://link.springer.com/article/10.1007/s002170050487",
          "reliability": "高 · 用稳定同位素稀释法定量 28 种关键气味物；我读了 Springer 摘要，未打开全文"
        },
        {
          "label": "Barista Hustle · What Is the Maillard Reaction and Why Is It Important?",
          "url": "https://www.baristahustle.com/what-is-the-maillard-reaction-and-why-is-it-important/",
          "reliability": "中高 · 说明美拉德约 140 °C、焦糖化约 170 °C，以及类黑精对烘焙味和醇厚度的贡献"
        },
        {
          "label": "Blue Bottle Coffee · Giant Steps",
          "url": "https://bluebottlecoffee.com/us/eng/product/giant-steps",
          "reliability": "中 · 烘焙商对自己这袋豆的官方烘焙度与风味描述（可可、烤棉花糖、全麦饼干）"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green, cream, cocoa-brown and caramel watercolor on cream paper #F4EEE1, 16:9. Three smiling coffee beans in a light-to-dark roast gradient: light bean with blossom and lemon wedge, medium bean with toasted nuts, dark bean with cocoa and a wisp of smoke. Cute sage dripper at lower right. NO text/letters/numbers. Empty upper-left/center for speech bubbles.",
      "image_alt": "手绘水彩：三颗从浅到深微笑的咖啡豆，旁边分别是小花和柠檬、坚果、可可与一缕轻烟；右下角是微笑的绿色滤杯；左上留白给气泡。",
      "bubbles": [
        {
          "text": "产地的花果香\n去哪了？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "深烘把它们烤成\n可可和焦糖了。",
          "x": 4,
          "y": 32,
          "tail": "left"
        }
      ],
      "try_big": "焙 / 产",
      "image": "images/2026-11-08.png",
      "tag": "",
      "gradient": {
        "label": "烘焙度与香气主角",
        "steps": [
          {
            "label": "浅 · 花果酸",
            "color": "#D9BE55"
          },
          {
            "label": "中 · 焦糖坚果",
            "color": "#C4A574"
          },
          {
            "label": "深 · 可可烟熏",
            "color": "#5B4636"
          }
        ]
      }
    },
    {
      "date": "2026-11-09",
      "code": "RO4",
      "branch": "烘焙与养豆",
      "level": "进阶",
      "lesson_no": 36,
      "title": "深烘香气：焦糖、可可与烟熏",
      "summary": "深烘杯里的三种主角香气，来自三条不同的化学路径：焦糖香主要是糖降解生成的呋喃酮和麦芽酚；可可、坚果、烘烤感大多是美拉德反应生成的吡嗪；烟熏来自绿原酸和阿魏酸热分解出的愈创木酚一类酚。烘得越深，烟熏和焦苦越占上风；烘到极深，就从「可可焦糖」滑到「焦、闷、硫」。",
      "body": "**焦糖：糖烤出来的甜香。** Obando 与 Figueroa 2024 年按 SCA 色值把同一批豆烘成四档（RL85 极浅、RL75 浅、RL55 中、RL25 极深），用气相色谱-嗅闻（GC-O）让人逐个闻。带焦糖香的呋喃酮（4-羟基-2,5-二甲基-3(2H)-呋喃酮）在四档里强度都是 3；同样焦糖甜的麦芽酚在极深烘最强。中烘 RL55 的整体描述是：甜、烤榛子、焦糖。\n\n**可可与坚果：美拉德反应的吡嗪。** 吡嗪由还原糖和氨基酸在烘焙中反应生成。Yang 等 2016 年把烘焙多延长 2 分钟做成「过深」缺陷组，大多数吡嗪显著增加；文中给 2-甲基吡嗪的文献描述是坚果、烘烤、巧克力。\n\n**烟熏：绿原酸烧出来的酚。** Angeloni 等 2021 年的综述写：咖啡里的酚类来自绿原酸热分解，愈创木酚来自阿魏酸热分解，浓度随烘焙加深而升高；萃取温度越高，愈创木酚溶出越多。Yang 的过深组里，4-乙基愈创木酚、苯酚和吲哚都显著上升。\n\n**好喝区的边界。** Obando 的极深烘 RL25 主角变成焦、霉、硫味，带硫味的 2-甲基吡啶强度随烘焙升高。所以深烘好喝的地方在「焦糖 + 可可」，再往前一步就是「焦苦 + 烟灰」。\n\n**对你这袋 Giant Steps。** 它是深烘拼配，正好站在这条线附近。10/2 第 1 杯你写过「偶尔有过度烘焙的味道」，那可能就是烟熏、焦这一侧。今天配方不改，只把三种香分开闻，看哪一层最强。",
      "takeaways": [
        "焦糖香主要来自呋喃酮、麦芽酚（糖降解）；可可、坚果、烘烤来自美拉德反应的吡嗪（Obando 2024；Yang 2016）。",
        "烟熏来自绿原酸、阿魏酸热分解出的愈创木酚类，烘得越深越多，水越烫溶出越多（Angeloni 2021；Yang 2016）。",
        "极深烘会滑向焦、霉、硫味；深烘的好喝区是「焦糖 + 可可」压住「烟熏」（Obando 2024）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. **三层分开闻**（干粉 / 湿粉 / 入口各一次）：焦糖、可可、烟熏，各给 0–3 分，再说哪一层最强。说不准就写「说不准」。\n3. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. 如果入口烟熏或焦明显压过可可、焦糖，下次改：水温 93 → 91 °C（推测：烫水会多溶出愈创木酚类；代价是酸可能多一点，要用你这杯验证）。\n5. 把三层分数、总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Obando & Figueroa (2024) · Effect of Roasting Level on the Development of Key Aroma-Active Compounds in Coffee（Molecules 29:4723）",
          "url": "https://doi.org/10.3390/molecules29194723",
          "reliability": "高 · 同一批豆按 SCA 色值烘四档，用 GC-O 逐个嗅闻；我读了 Europe PMC 全文"
        },
        {
          "label": "Yang et al. (2016) · Determination of volatile marker compounds of common coffee roast defects（Food Chemistry）",
          "url": "https://doi.org/10.1016/j.foodchem.2016.04.124",
          "reliability": "高 · 控制变量做五种烘焙缺陷对照，含「过深」组；我读了 Europe PMC 全文"
        },
        {
          "label": "Angeloni et al. (2021) · Characterization of the Aroma Profile and Main Key Odorants of Espresso Coffee（Molecules 26:3856）",
          "url": "https://doi.org/10.3390/molecules26133856",
          "reliability": "中高 · 意式浓缩香气综述，酚类、吡嗪、硫醇来源讲得清楚；我读了相关段落"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, ink outlines with soft sage-green and cream watercolor on warm paper #F4EEE1, 16:9. A smiling sage pour-over dripper on a glass server of dark coffee; aroma wisps turn into a caramel ribbon, a square of dark chocolate, and a curl of grey smoke. A dark-roasted coffee bean character sniffs with eyes closed. NO text/letters/numbers. Empty upper-left/center for speech bubbles.",
      "image_alt": "手绘水彩：微笑的绿色滤杯坐在玻璃分享壶上，杯口飘出一缕焦糖、一块巧克力和一缕灰烟；右边一颗深烘咖啡豆闭眼闻香，左下有一颗柠檬；左侧留白给气泡。",
      "bubbles": [
        {
          "text": "深烘的香气\n不就一个「苦」？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "分三层闻：\n焦糖、可可、烟熏。",
          "x": 4,
          "y": 32,
          "tail": "left"
        }
      ],
      "try_big": "焦 / 可 / 烟",
      "image": "images/2026-11-09.png",
      "tag": "",
      "gradient": {
        "label": "深烘香气三层",
        "steps": [
          {
            "label": "焦糖 · 呋喃酮",
            "color": "#C4A574"
          },
          {
            "label": "可可 · 吡嗪",
            "color": "#8B5E3C"
          },
          {
            "label": "烟熏 · 愈创木酚",
            "color": "#5B4636"
          }
        ]
      }
    },
    {
      "date": "2026-11-10",
      "code": "VA3",
      "branch": "豆种",
      "level": "进阶",
      "lesson_no": 37,
      "title": "品种与香气：从波旁到埃塞原生种",
      "summary": "品种给的是香气的上限，不是固定的味道。World Coffee Research 的品种目录只给「高海拔杯品质潜力」打分：波旁、铁皮卡「很好」，卡杜拉、卡杜艾「好」，SL28 和埃塞原生种出身的瑰夏「出色」；具体香气词只给了瑰夏（花香、茉莉、桃）。同一个品种换个气温、换个烘焙度，香气就会变。Giant Steps 是深烘拼配，官方页没写产地和品种，品种的声音大多被烘焙盖住了。",
      "body": "**品种给的是上限，不是味道。** World Coffee Research（WCR）的品种目录给每个品种打「高海拔杯品质潜力」：波旁、铁皮卡是「很好」，卡杜拉、卡杜艾是「好」（目录原话：卡杜艾杯品质「好，但不算出色」），SL28 和瑰夏是「出色」。目录几乎不写香气词——我今天读的六页里，只有瑰夏写了：花香、茉莉、桃。WCR 把瑰夏的遗传背景归为「埃塞俄比亚原生种」：1930 年代从埃塞森林采来，后来经坦桑尼亚、哥斯达黎加的 CATIE 到了巴拿马。\n\n**同一个品种，换个地方就换个香。** Bertrand 等 2012 年在留尼汪岛选了 16 块地，种的是同一品种。结论是：种子发育期的平均气温对感官影响最大。凉爽地块的酸质、果香和整体风味更好，乙醛和丙酮是「凉爽」的标记；气温高、日照强的地块多出青味、土味，相关的醇、醛、酮在生豆里累积，作者推测烘焙后还会以异味出现。Seninde 与 Chambers 2020 年的综述还转述了一项秘鲁研究：四个品种里卡杜拉的香气、风味分最高，Catimor 的酸明显更低——但品种和海拔之间有显著交互。所以「某品种 = 某味道」只能当倾向，不能当定律。\n\n**产地和品种常常绑在一起。** 同一篇综述转述的 PTR-MS 研究里，埃塞俄比亚豆的单萜（柑橘样香气）更高。埃塞豆大多是原生种，这是品种和风土的合力，很难拆开。\n\n**对你这袋 Giant Steps。** Blue Bottle 官方页写它是有机、深烘、为了带出深巧克力感，风味是可可、烤棉花糖、全麦饼干；今天页面上没有列产地和品种。RO1 讲过，深烘会让产地型花果香退场。所以这袋豆里，品种的声音很小。今天配方不改，只做两件事：翻豆袋看有没有写品种；再分开给「品种 / 产地型」和「烘焙型」香气打分。",
      "takeaways": [
        "品种定的是潜力：WCR 评级里波旁、铁皮卡「很好」，卡杜拉、卡杜艾「好」，SL28、瑰夏「出色」；具体香气词只写了瑰夏（花香、茉莉、桃）。",
        "品种 × 环境：同一品种，种子发育期越凉爽，酸质、果香越好；越热越偏青、土味（Bertrand 2012）。秘鲁对比里品种差异也随海拔变化（Seninde 2020 综述）。",
        "深烘会压平品种差异：Giant Steps 官方页没写产地和品种，杯里的可可、烤棉花糖主要来自烘焙。想喝出品种，要选写明品种、烘得不那么深的单品豆。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. **翻豆袋**：有没有写产地、品种、海拔？有就拍照或念给我；没写就说「没写」（官网页今天没列）。\n3. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n4. **两栏打分**（干粉 / 湿粉 / 入口各一次）：「品种 / 产地型」（花香、柑橘、桃、浆果）0–3 分，「烘焙型」（可可、焦糖、烟熏）0–3 分。我的预期是烘焙型 ≥ 2、品种型 0–1；说不准就写「说不准」。\n5. 如果入口烟熏或焦明显压过可可、焦糖，下次改：水温 93 → 91 °C（推测，要用你这杯验证）。\n6. 把豆袋信息、两栏分数、总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "World Coffee Research · Coffee Varieties Catalog（Bourbon / Typica / Caturra / Catuai / SL28 页）",
          "url": "https://varieties.worldcoffeeresearch.org/",
          "reliability": "高 · 咖啡业非营利研究机构的品种目录，含多国品种试验；我今天打开读了这五页的杯品质评级和历史"
        },
        {
          "label": "World Coffee Research · Geisha (Panama)",
          "url": "https://varieties.worldcoffeeresearch.org/varieties/geisha-panama",
          "reliability": "高 · 同一目录；遗传背景标为埃塞俄比亚原生种，写明花香、茉莉、桃香"
        },
        {
          "label": "Bertrand et al. (2012) · Climatic factors directly impact the volatile organic compound fingerprint in green Arabica coffee bean as well as coffee beverage quality（Food Chemistry）",
          "url": "https://doi.org/10.1016/j.foodchem.2012.06.060",
          "reliability": "高 · 同一品种 16 块地对照，GC-MS + 感官分析；我读了 Europe PMC 摘要，未读全文"
        },
        {
          "label": "Seninde & Chambers (2020) · Coffee Flavor: A Review（Beverages 6:44）",
          "url": "https://doi.org/10.3390/beverages6030044",
          "reliability": "中高 · 同行评审综述，汇总品种、产地、烘焙对风味的研究；我读了全文，秘鲁品种对比和埃塞单萜结果是它转述的二手结论"
        },
        {
          "label": "Blue Bottle Coffee · Giant Steps",
          "url": "https://bluebottlecoffee.com/us/eng/product/giant-steps",
          "reliability": "中 · 烘焙商官方页：有机、深烘、可可 / 烤棉花糖 / 全麦饼干；今天页面未列产地与品种"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green, cream and berry-red watercolor on warm paper #F4EEE1, 16:9. A potted flowering coffee plant in the center with white blossoms and floating citrus slices; three smiling coffee-cherry characters (red, yellow, dark red) in front of it; at right a skeptical sage pour-over dripper on a glass server, a smiling gooseneck kettle, and a burlap bean sack with a magnifying glass. NO text/letters/numbers. Empty left/upper-left for speech bubbles.",
      "image_alt": "手绘水彩：中间一盆开白花的咖啡树，旁边飘着柠檬片；树前有红、黄、深红三颗微笑的咖啡果，脚边几颗黑色小浆果；右边是皱着眉的绿色滤杯坐在玻璃分享壶上，一把微笑的手冲壶和一个靠着放大镜的麻袋；左侧留白给气泡。",
      "bubbles": [
        {
          "text": "豆袋上写的品种，\n深烘后还喝得出来吗？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "先翻袋子看品种，\n再分开打分：\n**品种香 vs 烘焙香**",
          "x": 4,
          "y": 34,
          "tail": "left"
        }
      ],
      "try_big": "种 / 焙",
      "image": "images/2026-11-10.png",
      "tag": "",
      "gradient": {
        "label": "香气从哪来（由内到外）",
        "steps": [
          {
            "label": "品种 · 定上限",
            "color": "#9CAF94"
          },
          {
            "label": "气温 · 处理 · 定表达",
            "color": "#D9BE55"
          },
          {
            "label": "深烘 · 盖过品种",
            "color": "#5B4636"
          }
        ]
      }
    },
    {
      "date": "2026-11-11",
      "code": "OR3",
      "branch": "产区",
      "level": "进阶",
      "lesson_no": 38,
      "title": "产区风味：巴西、哥伦比亚、苏门答腊",
      "summary": "三个产区，三种「低酸 / 醇厚」的来路。巴西靠低海拔和干燥收获季，日晒后杯子圆、酸低，偏巧克力和坚果；哥伦比亚的传统是水洗，追求顺滑、平衡，但 2015 年放开出口限制后，日晒、厌氧也多了；苏门答腊靠湿刨法，酸低、醇厚度高，好的带烟草、热带水果，差的发霉闷。产区给的是倾向，真正拍板的常常是处理法。",
      "body": "**巴西：低海拔 + 干燥收获季 = 圆、酸低。** Coffee Review 2018 年测了近 60 支巴西豆。Kenneth Davids 写：巴西大部分产区海拔相对低，所以多数杯子「安静、有共鸣」，不是又亮又酸，对受不了高海拔柑橘酸的人很友好。传统巴西豆的卖点是巧克力、坚果、红糖、焦糖。收获季多数干燥晴朗，所以能把整颗果实直接晒干（日晒）。前 10 名里 7 支是日晒；作者说它们之间的差别主要来自处理法，不是品种。\n\n**哥伦比亚：传统是水洗，追求平衡。** Coffee Review 2021 年测了 63 支单一庄园哥伦比亚。作者把传统水洗哥伦比亚形容为「可预期的顺滑、平衡」。几十年里，哥伦比亚只允许出口符合「100% Colombian」标准的干净水洗豆；2015 年才放开。于是这批样品里约 45% 是水洗，约 30% 日晒，近 25% 是厌氧类实验。所以今天买哥伦比亚，豆袋上的处理法比国名更重要：水洗的例子写着焦糖、橙子、花香；厌氧的可能是果酱、乳酸感。\n\n**苏门答腊：湿刨法造出来的「土」。** 一般水洗豆是带着内果皮（羊皮纸）晒到约 12% 含水率再脱壳；湿刨法（giling basah）在豆子还很湿时就把羊皮纸剥掉——Coffearium 汇总的试验数据是含水率约 35–50%——然后让裸豆直接晒干。经典描述是：酸低、醇厚度高、带土味和香料感。Coffee Review 2016 年那篇写得更细：处理差的是霉味、闷；最好的是像腐殖土的甜烟草、热带水果，甚至花香。Coffearium 也提醒：这种风味有多少来自工艺本身、多少来自缺陷，目前没有定论。\n\n**对你的意义。** 你要的是低酸、丝滑饱满、柔和。按这三篇，最贴的方向是「巴西日晒」或「苏门答腊湿刨」，哥伦比亚要挑水洗、写着焦糖 / 巧克力的。Giant Steps 是深烘拼配，官方页没写产地。今天配方不改，只用三个产区当「参照系」，给它闻一闻、喝一喝。",
      "takeaways": [
        "巴西：海拔相对低、收获季干燥，多数日晒；杯子安静、酸低，偏巧克力、坚果、焦糖（Coffee Review 2018）。",
        "哥伦比亚：传统水洗、追求平衡；2015 年放开出口限制后，日晒和厌氧变多，买时先看处理法（Coffee Review 2021）。",
        "苏门答腊：湿刨法在含水率约 35–50% 时剥掉羊皮纸，典型是酸低、醇厚、土和香料感；好坏差距大（Coffearium；Coffee Review 2016）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **三产区参照打分**（干粉 / 湿粉 / 入口各一次）：「巴西型」（坚果、可可）0–3 分，「哥伦比亚型」（焦糖、平衡、一点橙子）0–3 分，「苏门答腊型」（土、草本、香料、烟草）0–3 分。我的预期：巴西型最高；说不准就写「说不准」。\n4. 再记一句：醇厚度够不够「丝滑饱满」？这决定下一袋往巴西日晒还是苏门答腊湿刨走。\n5. 如果入口烟熏或焦明显压过可可、焦糖，下次改：水温 93 → 91 °C（推测，要用你这杯验证）。\n6. 把三栏分数、总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Coffee Review · Coffees from Brazil: Chocolate, Simplicity and Some Surprises（Kenneth Davids, 2018）",
          "url": "https://www.coffeereview.com/coffees-from-brazil-chocolate-simplicity-and-some-surprises/",
          "reliability": "中高 · 专业杯测媒体，近 60 支样品盲测报告；属感官评论，不是对照实验"
        },
        {
          "label": "Coffee Review · Colombia Coffee 2021: Best of Both Worlds or Identity Crisis?（Davids / Westerman）",
          "url": "https://www.coffeereview.com/colombia-coffee-2021-best-of-both-worlds-or-identity-crisis/",
          "reliability": "中高 · 63 支单一庄园样品盲测，含处理法比例和出口政策背景"
        },
        {
          "label": "Coffee Review · Learning from Sumatras（Kim Westerman, 2016）",
          "url": "https://www.coffeereview.com/learning-from-sumatras/",
          "reliability": "中高 · 27 支苏门答腊杯测，详细描述湿刨法风味的好坏两端"
        },
        {
          "label": "Coffearium · Wet-hulled (giling basah)",
          "url": "https://coffearium.org/entries/wet-hulled/",
          "reliability": "中高 · 汇总 FAO 项目报告、Pelita Perkebunan 等试验；标明了争议点和未知数"
        }
      ],
      "illustration_prompt": "Hand-drawn sketchbook comic, black ink with soft sage-green and cream watercolor on warm paper #F4EEE1, 16:9. Three smiling burlap coffee sacks on a wooden counter: one with roasted nuts and a cocoa pod (Brazil), one with a caramel spoon and misty mountains (Colombia), one covered in moss, herbs and a tropical leaf (Sumatra). A cheerful sage pour-over dripper on a glass server at left. NO text/letters/numbers. Empty upper-left/upper-center for speech bubbles.",
      "image_alt": "手绘水彩：木台上三个微笑的麻袋——左边配烤坚果和可可果，中间配一勺焦糖、背后是雾山，右边长满青苔和香草、旁边一片热带叶子；最左边是一只微笑的绿色滤杯坐在玻璃分享壶上；上方留白给气泡。",
      "bubbles": [
        {
          "text": "想要低酸、饱满，\n该看哪个产区？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "先看处理法：\n**巴西日晒 · 苏门答腊湿刨**",
          "x": 36,
          "y": 5,
          "tail": "left"
        }
      ],
      "try_big": "巴 / 哥 / 苏",
      "image": "images/2026-11-11.png",
      "tag": "",
      "gradient": {
        "label": "三条低酸路线",
        "steps": [
          {
            "label": "巴西 · 低海拔 + 日晒",
            "color": "#8B5E3C"
          },
          {
            "label": "哥伦比亚 · 水洗平衡",
            "color": "#C4A574"
          },
          {
            "label": "苏门答腊 · 湿刨土香",
            "color": "#6B7B4F"
          }
        ]
      }
    },
    {
      "date": "2026-11-12",
      "code": "PR3",
      "branch": "处理法",
      "level": "进阶",
      "lesson_no": 39,
      "title": "处理法如何改变香气",
      "summary": "处理法改的不是豆子本身，而是「烘焙前豆子里存了哪些香气前体」。日晒让果肉里的糖喂酵母，酯类（水果、酒香）留在豆里；水洗把发酵产物和糖冲掉，杯子更干净，偏花香、坚果；蜜处理介于两者之间。发酵没控好，醋酸会盖过水果，变成醋味、酒精味。",
      "body": "**机制：微生物先「做菜」，烘焙再「加热」。** 采收后，果肉和果胶里有糖、氨基酸、有机酸。酵母把糖变成酒精，再酯化成乙酸乙酯、乙酸异戊酯这类「水果味」酯类；乳酸菌带来奶油感的双乙酰；醋酸菌则产生醋酸。2026 年 Molecules 的综述把这些物质当成各阶段的「生物标记」：酯类多，说明以酵母为主、发酵平衡；醋酸多，说明醋酸菌占上风、有过度发酵风险。综述还举了数据：日晒发酵 72–96 小时后，醋酸可到 4–6 mg/g，和醋味相关。\n\n**水洗：稀释 + 清洗。** 综述写，水洗相当于一次「稀释和选择性萃取」：冲掉残糖，后面的酵母就没粮了；已经生成的乙醇、乙酸乙酯也会溶进水里被带走。所以水洗豆通常更干净，过度发酵和醋味风险低。代价是一部分水果酯类也被洗掉。\n\n**日晒：慢干 = 把香气锁进豆里。** 整颗果实摊在晒床上晒好几天。综述指出，慢速晒干有利于乙酸异戊酯、2-苯乙醇这类水果 / 花香物质保留在豆子里；但暴晒太久或温度太高，酯类会挥发，游离脂肪酸增加，味道失衡。韩国 2020 年一项电子鼻研究用同一国家的 3 支水洗、3 支日晒对比：即使烘焙后，两组香气图谱仍能分开，有几种成分只在其中一组里出现。\n\n**对你的意义。** 你偏爱低酸、丝滑饱满、柔和。水果酯类本身不等于「酸」，但日晒和厌氧豆常伴着明亮的果酸和酒感；处理不好就是醋和酒精味。所以挑下一袋时，「巴西日晒」这类低海拔日晒或「苏门答腊湿刨」更合适，标着「厌氧 / 超长发酵」的要谨慎。Giant Steps 是深烘拼配，深烘会盖掉不少处理法痕迹。今天配方不改，只练用鼻子分辨处理法的方向。",
      "takeaways": [
        "发酵阶段：酵母产生水果酯类，醋酸菌产生醋酸；两者比例决定是「水果香」还是「醋味」（Molecules 2026 综述）。",
        "水洗冲掉残糖和部分发酵产物，杯子干净；日晒慢干把酯类锁进豆里，水果和酒香更明显（同上）。",
        "处理法的香气差异烘焙后仍测得出（Moon & Kim 2020 电子鼻研究）；但豆袋上写的发酵小时数，不能直接代表品质（PDG 2026）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **处理法方向打分**（干粉 / 湿粉 / 入口各一次）：「日晒型」（莓果、酒香、果干）0–3 分，「水洗型」（干净、花香、坚果）0–3 分，「湿刨型」（土、草本、香料）0–3 分。我的预期：深烘下三项都不高，湿刨型可能略高（拼配里有苏门答腊）；说不准就写「说不准」。\n4. 再闻一次放凉的杯子：有没有一点醋味或酒精味？有的话记下来，这是发酵偏了的信号，不是你冲错了。\n5. 如果入口烟熏或焦明显压过可可、焦糖，下次改：水温 93 → 91 °C（推测，要用你这杯验证）。\n6. 把三栏分数、总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Pajuelo-Muñoz et al. · Tracking Aromatic Volatile Biomarkers Through Coffee Bean Postharvest Stages（Molecules, 2026）",
          "url": "https://www.mdpi.com/1420-3049/31/5/853",
          "reliability": "高 · 同行评审综述，按采收、发酵、干燥、烘焙梳理香气物质，附具体浓度数据"
        },
        {
          "label": "Moon & Kim · Fragrance Characteristics of Washed vs Natural Processed Coffee Using GC-IMS（J Korean Soc Food Nutr, 2020）",
          "url": "https://www.e-jkfn.org/journal/view.html?uid=6777&vmd=Full",
          "reliability": "中高 · 同行评审，但样本小（各 3 支），只读了摘要"
        },
        {
          "label": "Perfect Daily Grind · 96 to 740 hours: The push for longer coffee fermentation（Elizabeth Sturges, 2026-11-11）",
          "url": "https://perfectdailygrind.com/2026/11/the-push-for-longer-coffee-fermentation/",
          "reliability": "中 · 行业媒体，引用 Cenicafé 2025 等研究和处理顾问观点；适合了解趋势"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in a sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. Three anthropomorphic coffee characters on a wooden table: a plump red whole cherry lounging on a raised drying bed with strawberry and blueberry aroma wisps (natural), a sticky honey-coated bean in the middle (honey), a clean pale bean stepping out of a water trough with a towel and a tiny floral wisp (washed). A smiling sage cup at lower right. NO text/letters/numbers. Empty upper-left/upper-center for speech bubbles.",
      "image_alt": "手绘水彩：木桌上三位咖啡角色——左边红色整颗咖啡果躺在晒床上，飘出草莓和蓝莓香气；中间一颗裹着蜂蜜般黏液的豆子；右边一颗干净的浅色豆子刚从水槽出来、搭着毛巾、飘着小花香；右下角一只微笑的绿色杯子；上方留白给气泡。",
      "bubbles": [
        {
          "text": "同一颗果子，\n为什么香气差这么多？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "看发酵和怎么干：\n**日晒留酯 · 水洗洗净**",
          "x": 36,
          "y": 5,
          "tail": "left"
        }
      ],
      "try_big": "晒 / 洗 / 刨",
      "image": "images/2026-11-12.png",
      "tag": "",
      "gradient": {
        "label": "从干净到果香",
        "steps": [
          {
            "label": "水洗 · 干净花香",
            "color": "#C4D3B5"
          },
          {
            "label": "蜜处理 · 甜感居中",
            "color": "#D9A441"
          },
          {
            "label": "日晒 · 果香酒感",
            "color": "#A23B3B"
          }
        ]
      }
    },
    {
      "date": "2026-11-13",
      "code": "IN2",
      "branch": "行业与文化",
      "level": "入门",
      "lesson_no": 40,
      "title": "怎么读豆袋",
      "summary": "豆袋上的每一行，都是烘焙商对「这杯会是什么味道」的压缩预告。先看烘焙日期（新鲜度），再看产地、海拔、处理法、品种（香气从哪来），最后看风味描述和烘焙度（烘焙商想让你尝到什么）。写得越具体，越能提前猜中杯子；什么都没写的拼配，就只能靠风味描述和自己的舌头。",
      "body": "**一行字背后是一个机制。** 前三课讲了产地、品种、处理法怎么改变香气；豆袋就是把这些机制压成几行字。读豆袋，其实是在读「这袋豆的香气是怎么来的、现在还剩多少」。\n\n**① 烘焙日期：剩多少香气。** 烘焙后，CO₂ 和挥发性香气一起慢慢跑掉。Arco 的指南给出手冲的最佳窗口大约是烘焙后 7–30 天；Mug Cult 写的是 4–21 天。只印「Best before（最佳赏味期）」、往往一年以后的日期，不是新鲜度，是保质期。Giant Steps 今天是养豆第 58 天，已经在窗口外：香气偏弱，不怪你的手法。\n\n**② 产地 + 海拔：酸从哪来。** 海拔越高，果实熟得越慢，豆子更密、糖和酸更复杂，杯子更明亮。Arco 举例：2,100 m 的埃塞俄比亚，通常比 900 m 的巴西酸更多、更复杂；巴西则更醇厚、更像巧克力。你偏爱低酸、丝滑饱满，看到 1,800 m 以上要知道「它会更亮」。\n\n**③ 处理法：果味有多少。** 水洗干净明亮；日晒果味、酒感重；蜜处理居中（上一课 PR3 讲过机制）。\n\n**④ 品种：基因给的上限。** 波旁、铁皮卡偏甜；Gesha 花香；SL28 / SL34 酸度强、像黑醋栗（VA3 讲过）。Arco 提醒：没写品种不代表差，很多合作社是混种。\n\n**⑤ 风味描述 + 烘焙度：烘焙商的预告。** Giant Steps 官网只写了三样：可可、烤棉花糖、全麦饼干（Graham Cracker），深烘、有机认证，推荐粉水比 1:13。没有产地、海拔、处理法、品种——这是拼配的常见写法，靠烘焙风格保证每批稳定。所以它的「香气来源」主要是烘焙，而不是产地。",
      "takeaways": [
        "先看烘焙日期，不看「Best before」。手冲最佳窗口约烘焙后 7–30 天（Arco）或 4–21 天（Mug Cult），各家说法不同，但都远早于保质期。",
        "海拔 → 酸，处理法 → 果味，品种 → 香气上限；三者都写了，你就能提前猜中杯子。偏低酸醇厚：找低海拔、巴西 / 苏门答腊、中深烘（Arco）。",
        "Giant Steps 官网只写风味（可可、烤棉花糖、全麦饼干）、深烘、1:13，没有产地等信息——拼配靠烘焙风格说话（Blue Bottle 官网）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **豆袋五问**：拿起 Giant Steps 的袋子，找这五样：烘焙日期、产地 / 海拔、处理法、品种、风味描述。有的打勾，没有的打叉，拍照发我。\n4. **对照风味描述**：喝的时候只找官网写的三样——可可、烤棉花糖、全麦饼干，各给 0–3 分。分数低不一定是你冲错了：养豆第 58 天，香气本来就弱。\n5. **为下一袋做准备**（只是参考，不催买）：袋子上找「烘焙日期在 2 周内」「海拔 1,500 m 以下或产地巴西 / 苏门答腊」「日晒或湿刨」「风味词有巧克力、坚果、焦糖」。\n6. 如果入口烟熏或焦明显压过可可，下次改：水温 93 → 91 °C（推测，要用你这杯验证）。把分数、总时间、评分 1–5 语音发我，我记进 Coffee Log。",
      "sources": [
        {
          "label": "Arco Coffee · How to Read a Specialty Coffee Label",
          "url": "https://arco.coffee/guides/sourcing/how-to-read-a-specialty-coffee-label",
          "reliability": "中 · 器具品牌的科普指南，结构清楚；海拔、新鲜度窗口属行业通识，未附研究引用"
        },
        {
          "label": "Mug Cult · How to Read a Coffee Bag Label",
          "url": "https://mugcult.com/guides/how-to-read-coffee-bag-label",
          "reliability": "中 · 科普站，只用来对照新鲜度窗口和 Best before 的说法"
        },
        {
          "label": "Blue Bottle Coffee · Giant Steps 官方商品页",
          "url": "https://bluebottlecoffee.com/us/eng/product/giant-steps",
          "reliability": "高 · 烘焙商官方页，用来核对 Giant Steps 标注了什么、没标注什么"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in a sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. A friendly anthropomorphic kraft coffee bag holds its own blank label; a coffee bean in round glasses inspects it with a magnifying glass; small wordless doodles float nearby (calendar, mountain, water drop, coffee cherry, plant sprig); a smiling sage cup at lower right. NO text/letters/numbers. Empty upper-left for speech bubbles.",
      "image_alt": "手绘水彩：木桌上一只有表情的牛皮纸咖啡袋，双手举着空白标签；一颗戴圆眼镜的咖啡豆拿放大镜仔细看；旁边飘着日历、山、水滴、咖啡果、小树枝的小图标；右下角一只微笑的绿色杯子；左上留白给气泡。",
      "bubbles": [
        {
          "text": "袋子上这么多字，\n先看哪个？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "先看**烘焙日期**，\n再看海拔和处理法",
          "x": 4,
          "y": 30,
          "tail": "left"
        }
      ],
      "try_big": "豆袋五问",
      "image": "images/2026-11-13.png",
      "tag": "",
      "gradient": {
        "label": "从新鲜度到风味预告",
        "steps": [
          {
            "label": "烘焙日期 · 还剩多少香气",
            "color": "#C4D3B5"
          },
          {
            "label": "海拔 / 处理法 / 品种 · 香气从哪来",
            "color": "#D9A441"
          },
          {
            "label": "风味描述 · 烘焙商的预告",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-14",
      "code": "OR4",
      "branch": "产区",
      "level": "入门",
      "lesson_no": 41,
      "title": "低酸醇厚的豆子怎么挑",
      "summary": "豆子里的酸，主要由三件事决定：种在多高（海拔）、果肉怎么去（处理法）、烤得多深（烘焙度）。想要低酸、丝滑饱满，就找低海拔或巴西 / 苏门答腊、日晒或湿刨、中深烘，风味词写巧克力、坚果、焦糖。但别买印着「low acid」的特制豆：Coffee Review 实测，它们平均只有 79 分。",
      "body": "**酸是从哪来的？** 生豆里本来就有有机酸（柠檬酸、苹果酸、绿原酸等）。种得越高、越冷，果实熟得越慢，积累的酸和糖越多，杯子越明亮。Blue Bottle 的说法很直接：低海拔的巴西通常更饱满、巧克力感、酸柔和；高海拔的肯尼亚更轻、酸像青柠和西柚。\n\n**处理法：给酸加一层「软垫」。** 水洗把果肉先去掉，杯子最干净、最亮；日晒和蜜处理是带着果肉或果胶干燥，酸感更柔、更甜、醇厚度更高；苏门答腊的湿刨更软、更厚（OR3、PR3 讲过）。\n\n**烘焙：最大的一个变量。** 烘焙时，绿原酸等酸会被热分解。烘得越深，酸越少，风味从柑橘、莓果转向巧克力、烤面包、坚果。Coffee Review 写得很明确：深烘，尤其非常深的烘焙，会「大幅」降低酸度。Blue Bottle 也说，Giant Steps 这类经典拼配就是靠更长的烘焙，换来厚重、糖浆般的口感和更低的酸。\n\n**别信「low acid」标签。** 2012 年 Coffee Review 测了 32 支豆子。12 支专门标「低酸」的，确实酸低（杯测 + pH 都对得上），但平均只有 79 分；另外 20 支普通豆平均 87 分。原因是：降酸处理（极慢烘焙、蒸生豆）会把香气一起压掉，很多还用了有瑕疵的生豆。真正好喝又低酸的，是一支深烘苏门答腊（88）、一支法式深烘（85），和一支中烘巴西（91）。\n\n**一个反直觉的结论。** Giant Steps 本来就是你要找的那一类：深烘、拼配、官方自己说「mellow, chocolaty」。可你前两杯还是觉得偏酸。这说明那股酸更可能来自冲煮（萃取不足、总时间偏短 / 没测准），而不是豆子选错了。尖锐、皱眉的酸，常是萃取不足的信号。所以挑下一袋之前，先把第 3 杯的总时间测准。",
      "takeaways": [
        "三个来源决定酸：海拔（越高越酸）、处理法（水洗最亮，日晒 / 湿刨更柔）、烘焙度（越深越少，是最大的变量）（Coffee Review、Blue Bottle）。",
        "挑袋子：巴西 / 苏门答腊或低海拔 + 日晒 / 湿刨 + 中深烘 + 风味词写巧克力、坚果、焦糖；避开柑橘、花香、莓果。但巴西、苏门答腊也不保证低酸，要看具体产区和处理（Coffee Review）。",
        "不要买标「low acid」的特制豆：实测平均 79 分，普通豆 87 分；降酸处理会连香气一起压掉（Coffee Review 2012）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **两个词**：喝完写下你最想再喝到的 2 个词（比如「巧克力」「丝滑」）。这就是下一袋豆子的筛选条件。\n4. **分清两种酸**：入口如果是皱眉、尖的酸，而且总时间短于 3:00，那是萃取不足，下次先调细，不是换豆。如果总时间在 3:00–3:15 还是酸，才说明这袋豆本身偏酸。\n5. **下一袋清单**（只是参考，不催买）：烘焙日期在 2 周内；产地巴西 / 苏门答腊或海拔 1,500 m 以下；日晒 / 湿刨；中深烘；风味词有巧克力、坚果、焦糖。不选标「low acid」的。\n6. 把总时间、两个词、评分 1–5 语音发我，我记进 Coffee Log。",
      "try_big": "两个词",
      "sources": [
        {
          "label": "Coffee Review · Low-Acid Coffees（Kenneth Davids，2012-01）",
          "url": "https://www.coffeereview.com/low-acid-coffees-2/",
          "reliability": "中高 · 专业杯测媒体，有 pH 实测和评分；但只有 32 支样本，而且是 2012 年的数据"
        },
        {
          "label": "Blue Bottle Coffee · What is acidity in coffee?",
          "url": "https://support.bluebottlecoffee.com/hc/en-us/articles/12899978013851-What-is-acidity-in-coffee",
          "reliability": "高（仅限 Giant Steps 定位）· 烘焙商官方页：经典拼配厚重、糖浆感、低酸，Giant Steps「mellow, chocolaty」"
        },
        {
          "label": "Regions Coffee Supply · Low Acid Coffee: What Makes Coffee Less Acidic（2026-10）",
          "url": "https://regionscoffeesupply.com/learn/low-acid-coffee/",
          "reliability": "中 · 烘焙商科普，有卖货动机；只用它的对照表和「尖酸常是萃取不足」的说法"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in a sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. Three anthropomorphic coffee bags on a counter: a pale jittery one near lemon/berry doodles and a mountain, two plump relaxed ones with chocolate, hazelnut, caramel doodles. A coffee bean in round glasses holds a sieve and smiles at the cozy bags; a smiling sage cup at lower right. NO text. Empty upper-left for speech bubbles.",
      "image_alt": "手绘水彩：木台上站着三个有表情的咖啡袋，左边浅色的一脸紧张，旁边有柠檬和山；右边两个圆滚滚、很放松，头顶飘着巧克力、榛子、焦糖滴；一颗戴圆眼镜的咖啡豆端着筛子笑着看它们；右下角一只微笑的绿色杯子；左侧留白给气泡。",
      "bubbles": [
        {
          "text": "想要低酸、丝滑，\n下一袋怎么挑？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "看**海拔、处理法、烘焙度**，\n别看「low acid」标签",
          "x": 4,
          "y": 30,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-14.png",
      "tag": "",
      "gradient": {
        "label": "酸从哪来：三道闸",
        "steps": [
          {
            "label": "海拔 · 越高越酸",
            "color": "#C4D3B5"
          },
          {
            "label": "处理法 · 日晒 / 湿刨更柔",
            "color": "#D9A441"
          },
          {
            "label": "烘焙度 · 越深越少",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-15",
      "code": "TA8",
      "branch": "品鉴与风味",
      "level": "进阶",
      "lesson_no": 42,
      "title": "气味对照练习：咖啡旁边放参照物",
      "summary": "闻出「可可」很难，不是鼻子不行，而是大脑一时叫不出名字。在咖啡旁边放一小杯可可粉、黑巧或红糖，来回闻，就把「回忆」变成「比对」。这正是 WCR 感官词典里专业品鉴员的做法：每个风味词都配一个实物参照，还给它打了强度分。",
      "body": "**为什么香气总是「说不出来」？** 1979 年耶鲁的 William Cain 在 Science 上总结：认出一种气味要同时满足三件事：（1）这东西你常接触；（2）这股味道和它的名字早就在你脑子里连在一起；（3）有东西帮你把名字想起来。缺任何一条，正确率都会大幅下降；三条都在，人能轻松认出几十种气味。喝咖啡时最缺的是第 3 条：闻到一股「暖暖的、棕色的」味道，名字就在嘴边，却说不出来。\n\n**参照物的作用：把回忆变成比对。** 旁边放一杯可可粉，问题就从「这是什么味？」变成「它像不像旁边这杯？」后者容易得多。World Coffee Research 的感官词典（Kansas State University 感官分析中心编制，110 个属性）就是这么设计的：每个词都配一个能买到的实物参照，还有 0–15 的强度分。品鉴员先闻参照，再闻咖啡，比对后打分。\n\n**和 Giant Steps 有关的几个参照**（都摘自词典）：\n- **可可**：Hershey's 天然无糖可可粉，¼ 茶匙兑 100 ml 水，香气强度 7.5。\n- **黑巧**：Lindt 90% 黑巧，切碎 1 茶匙，香气强度 6.0。\n- **红糖**：1 茶匙红糖放进杯里，香气强度 6.0。\n- **烟熏**：烟熏杏仁 5 颗，香气强度 6.0。\n\n**强度分怎么用？** 词典举的例子：榛子有两个参照，强度 3.5 和 6.0。如果咖啡里的榛子味明显比第一个强、又略弱于第二个，就记 5.5。所以参照物不仅帮你「认出来」，还能帮你说「有多少」。\n\n**两个细节。** 第一，参照物要盖着放（词典建议用带盖的闻香杯），不然几种味道在桌上混在一起。第二，闻的方式：词典里品鉴员是举起杯子，短促地闻 3–4 下，而不是一口长吸。\n\n**和你的关系。** 你前几杯写的是「香气弱、像普通热美式」。很可能不是没有香气，而是缺一个「名字钩子」。今天先不改配方，只给鼻子配一个对照组。",
      "takeaways": [
        "认出气味靠三件事：常接触、气味和名字早有连接、有东西帮你想起名字；缺一条就大幅变难（Cain 1979, Science）。",
        "参照物把「这是什么味？」变成「像不像旁边这杯？」。WCR 感官词典给每个风味词都配了实物参照和 0–15 强度分（WCR Sensory Lexicon 2.0）。",
        "Giant Steps 的对照组：可可粉（7.5）、90% 黑巧（6.0）、红糖（6.0）；盖着放，短促闻 3–4 下，来回比（WCR）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **冲之前摆好 3 个参照物**（家里有什么用什么，不用特地买）：一小撮无糖可可粉、一小块黑巧（越黑越好）、一茶匙红糖。分别放进小杯，用碟子或保鲜膜盖上。\n4. **对照闻**：揭开一个参照，短促闻 3–4 下，马上闻咖啡（干粉、闷蒸时的湿粉、杯里各一次），再回到参照。三个都过一遍。\n5. **选一个最像的**，再给它一个比较：比参照「弱 / 差不多 / 强」。\n6. 把总时间、最像的参照、强弱、评分 1–5 语音发我，我记进 Coffee Log。",
      "try_big": "3 个参照",
      "sources": [
        {
          "label": "World Coffee Research · Sensory Lexicon 2.0（2017，Kansas State University 感官分析中心）",
          "url": "https://worldcoffeeresearch.org/resources/sensory-lexicon",
          "reliability": "高 · 行业标准感官词典，参照物与强度分经专业小组共识确定；部分参照是美国品牌，国内外替代品强度会不同"
        },
        {
          "label": "Cain, W. S. (1979). To Know with the Nose: Keys to Odor Identification. Science 203:467–470（PubMed 摘要）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/760202/",
          "reliability": "高 · Science 经典论文；本课只用了摘要里的三条结论，未读全文"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in a sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. Three smiling glass snifters on a wooden counter holding cocoa powder, roasted almonds and brown sugar; a cheerful anthropomorphic nose runs between them and a big smiling sage coffee mug; notebook and pencil at lower right. NO text. Empty upper-left and upper-center for speech bubbles.",
      "image_alt": "手绘水彩：木台上三只带笑脸的闻香杯，分别装着可可粉、烤杏仁和红糖；一只有手有脚的小鼻子在杯子和一只微笑的绿色大咖啡杯之间跑来跑去；右下角一本笔记本和铅笔；上方留白给气泡。",
      "bubbles": [
        {
          "text": "香气在嘴边，\n就是叫不出名字…",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "旁边放一杯**可可粉**，\n来回闻，比一比",
          "x": 36,
          "y": 6,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-15.png",
      "tag": "",
      "gradient": {
        "label": "从模糊到认出",
        "steps": [
          {
            "label": "闻咖啡 · 说不出来",
            "color": "#C4D3B5"
          },
          {
            "label": "闻参照 · 给个名字",
            "color": "#D9A441"
          },
          {
            "label": "来回比 · 像不像、强不强",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-16",
      "code": "TA9",
      "branch": "品鉴与风味",
      "level": "深入",
      "lesson_no": 43,
      "title": "盲闻 Giant Steps：给它写一张香气卡",
      "summary": "这两周的工具（参照物、两栏打分、风味轮）今天合成一张卡：干香、湿香、入口、放凉、尾韵，五格各写一句。先盲写，最后才对照 Blue Bottle 写在豆袋上的「可可、烤棉花糖、全麦饼干」。这是你的第一张个人风味档案。",
      "body": "**为什么要先盲写？** 先看了答案「可可」，大脑就会顺着这个词去找，找到的往往是自己的期待。先写下自己闻到的，再翻答案，对上的才算真认出来，没对上的也同样是数据。\n\n**五格从哪来？** SCA 的风味轮使用说明讲得很清楚：要在不同阶段留心咖啡——刚磨完的干香（fragrance）、热水碰到粉那一刻冒出的湿香（aroma）、喝进嘴里充满口腔的风味（flavor）。SCA 还特别说明：风味 = 味觉 + 嗅觉，从只有舌头能尝到的基本味，到只能闻到的纯香气，是一条连续的光谱。所以「入口」那格，要在咽下后用鼻子慢慢呼气，让香气从口腔后面走到鼻腔（鼻后嗅）。再加上你自己踩过的两个坑：第 2 杯放凉后苦味才浮出来，所以要有「放凉」格；你写过「尾韵偏醇厚」，所以要有「尾韵」格。\n\n**每格怎么写一句？** 用风味轮的方法：先从中心的大类选（比如坚果/可可、甜、烘焙），再往外一层收窄，随时可以停。SCA 还给了一个说不出来时的办法：先说颜色。「某种棕色的味道」，就去风味轮左边的棕色区找香料、谷物那一带。相邻格子连在一起，说明专业品鉴员认为它们很接近；中间有缝，说明关系远一点。最后补一个强弱：弱 / 中 / 强（昨天的参照物正好当尺子）。\n\n**答案卷是什么？** Blue Bottle 官方页写 Giant Steps：可可、烤棉花糖、全麦饼干（Graham Cracker），深烘，「像一把深沉悠扬的大提琴」，推荐法压加奶。这三个词全在风味轮的「甜」和「坚果/可可」区，没有一个水果词。这说明它本来就是低酸、靠烘焙风味取胜的豆子，正合你的口味方向。\n\n**一个现实提醒。** 今天是养豆第 61 天，挥发性香气已经散了不少。如果五格里有几格写的是「弱」，那是真实记录，不是你鼻子不行。这张卡最大的用处，是下一袋新豆到手时拿来对比。",
      "takeaways": [
        "先盲写再对答案：先看豆袋上的词，大脑会顺着它去找；对上的才算真认出来。",
        "SCA：留心干香（刚磨完）、湿香（热水碰粉）、风味（入口）三个阶段；风味 = 味觉 + 嗅觉，入口后要用鼻子呼气。",
        "每格一句：从风味轮中心的大类往外收窄，说不出就先说颜色，最后补「弱 / 中 / 强」。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器读数（开始时刻），从按下 Timer 开始累计：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. **冲之前先别看豆袋。** 准备一张纸，写好五格：干香 / 湿香 / 入口 / 放凉 / 尾韵。\n4. **干香**：磨完马上闻粉。**湿香**：闷蒸时凑近滤杯闻。**入口**：小口喝，咽下后用鼻子慢慢呼气。**放凉**：放 10 分钟后再喝一口。**尾韵**：咽下后等 5 秒，嘴里还剩什么。\n5. 每格一句：大类 → 往外一层 → 弱 / 中 / 强。例：「坚果/可可 → 可可，中」。说不出就先写颜色。可以把昨天的可可粉、黑巧、红糖摆在旁边当尺子。\n6. 五格写完，再看豆袋上的「可可、烤棉花糖、全麦饼干」，逐个标：对上 / 没闻到 / 我多闻到了什么。\n7. 把五句话、总时间、评分 1–5 语音发我，我整理成 Giant Steps 香气卡，记进 Coffee Log。",
      "try_big": "5 格",
      "sources": [
        {
          "label": "Specialty Coffee Association · How to Use the Coffee Taster's Flavor Wheel in Eight Steps",
          "url": "https://sca.coffee/sca-news/how-to-use-the-flavor-wheel-in-eight-steps-ab2hy",
          "reliability": "高 · SCA 官方的风味轮使用说明（风味轮由 SCA 与 World Coffee Research 合作制作）；是使用指南，不是研究论文"
        },
        {
          "label": "Blue Bottle Coffee · Giant Steps 官方产品页",
          "url": "https://bluebottlecoffee.com/us/eng/product/giant-steps",
          "reliability": "中高 · 烘焙商官方的风味描述和冲煮指南；风味词带营销色彩，但代表烘焙商自己的杯测结论"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. A cheerful anthropomorphic sage-green mug wearing a cloth blindfold sniffs a small bowl of ground coffee on a wooden counter; beside it a blank index card with five empty lines and a pencil, a small colored wheel disc with no words, a steaming carafe, and a kraft coffee bag with a cello doodle. NO text. Empty upper-left and upper-center for speech bubbles.",
      "image_alt": "手绘水彩：木台上一只蒙着布条的绿色笑脸咖啡杯，正抱着一小碗咖啡粉闻；旁边是一张画着五条空行的卡片和铅笔、一个彩色小风味轮、冒热气的分享壶，后面立着一袋画着大提琴手的咖啡豆；左上方留白给气泡。",
      "bubbles": [
        {
          "text": "先别看豆袋！\n闻到什么写什么",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "干香、湿香、入口、\n放凉、尾韵——**各写一句**",
          "x": 36,
          "y": 6,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-16.png",
      "tag": "",
      "gradient": {
        "label": "从闻到到写下",
        "steps": [
          {
            "label": "盲闻 · 五格各一句",
            "color": "#C4D3B5"
          },
          {
            "label": "对照豆袋 · 对上没对上",
            "color": "#D9A441"
          },
          {
            "label": "存档 · 下一袋来比",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-17",
      "code": "REV2",
      "branch": "复盘",
      "level": "入门",
      "lesson_no": 44,
      "title": "第二阶段复盘：气味与豆子",
      "summary": "两周 13 课收成一条线：杯里的香气 = 烘焙生成的分子 × 豆子带来的潜力（品种、产区、处理法）× 你的鼻子（训练与词汇）。深烘时烘焙那一环声音最大，酸也被压得最低；所以对你的口味，选豆真正要看的是第二环：产区和处理法给的醇厚和甜的底子。",
      "body": "**这两周学了什么。** 第二阶段从 11/4 的 TA4「鼻前嗅与鼻后嗅」到昨天的 TA9「香气卡」，一共 13 课。拆开看是品鉴、品种、产区、处理法、读豆袋几条线；合起来是一个乘法：**杯里的香气 = 烘焙生成的分子 × 豆子带来的潜力 × 你的鼻子能认出多少**。任何一项是 0，杯子就是平的。\n\n**第一环：烘焙，分子从这里来。** 生豆几乎没有咖啡香，香气分子大多是烘焙时生成的。烘得越深，烘焙风味（可可、焦糖、烟熏）声音越大，酸越低。Coffee Review 2012 年测了 32 支豆子，结论很直接：深烘，尤其是很深的烘焙，会大幅降低酸度。这就是 Giant Steps 的底色：豆袋上写的可可、烤棉花糖、全麦饼干，全是烘焙那一环的词。\n\n**第二环：豆子，决定潜力和底子。** 品种给上限（VA3），处理法决定烘焙前豆子里存了多少香气前体（PR3），产区和海拔决定酸的起点（OR3、OR4）。Coffee Review 的说法：海拔越低酸越不强烈；整果日晒、蜜处理可能降酸；天然低酸的头号嫌疑是巴西，其次是苏门答腊。但它也提醒，巴西、苏门答腊也常有偏酸的，要看具体种在哪、怎么处理。\n\n**第三环：你的鼻子。** SCA 说风味 = 味觉 + 嗅觉，所以入口后要用鼻子呼气（TA4）。认不出时，用参照物把「回忆」变成「比对」（TA8，SCA 风味轮第 5 步也这么建议；标明只闻的参照物不要入口）；还说不出，就先说颜色，「棕色的味道」去风味轮左边找香料、谷物（TA9）。\n\n**对你的意思。** 你要低酸、丝滑饱满、柔和，第一环已经替你选好了：中深烘。真正的选择在第二环。想要更醇厚，选中深烘的巴西或苏门答腊；想低酸又多点香气，Coffee Review 那期的「惊喜」就是一支中烘巴西（Water Avenue Brazil Esperanza，91 分），杯测和 pH 都确认低酸。别买专门标「low acid」的豆子：那 12 支平均只有 79 分，未标注的 20 支平均 87 分。\n\n**诚实的一句。** 两周的课都在讲鼻子，但 Coffee Log 里最新一条在家手冲还是 10/3 的第 2 杯。今天是养豆第 62 天，这袋的香气所剩不多；把今天这杯的总时间和香气卡记下来，它就是下一袋的对照组。",
      "takeaways": [
        "三环相乘：烘焙生成香气分子，豆子（品种、产区、处理法）给潜力，鼻子决定你能认出多少；任何一环是 0，杯子就平。",
        "Coffee Review 2012：深烘会大幅降低酸度；海拔低、日晒或蜜处理也可能降酸；天然低酸首选巴西，其次苏门答腊，但要看具体产地和处理。",
        "下一袋：要更醇厚选中深烘巴西 / 苏门答腊，要低酸又多点香气试中烘巴西；不买标「low acid」的特制豆（实测平均 79 分 vs 87 分）。"
      ],
      "try_today": "1. 早上冲，下午不喝。配方不变：S3 刻度 6.6 / 粉重 30 g / 水量 350 g / 93 °C，目标总时间 **3:00–3:15**。\n2. 先按秤上的 Timer 键再注水。下面的时间都是计时器上的累计时间段，从按下 Timer 开始算；每段开头先注到目标重量，其余时间等滴滤：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 150 g，然后等。\n   - 1:10–1:40 第 3 段：注到 250 g，然后等。\n   - 1:40 起第 4 段：注到 350 g，然后等滴滤结束，记下总时间。\n3. 拿出 TA9 的香气卡（还没写就今天写：干香 / 湿香 / 入口 / 放凉 / 尾韵，各一句）。\n4. **给每格贴一个来源标签**：「烘焙」（可可、焦糖、烤面包、烟熏）、「豆子」（水果、花、酒香、香料）或「说不清」。旁边摆一小撮可可粉当参照。\n5. 数一数：如果几乎全是「烘焙」，说明这袋深烘拼配的声音主要来自烘焙，正符合今天的结论。\n6. 想一想下一袋要哪种：「更低酸、更醇厚」（中深烘巴西 / 苏门答腊），还是「低酸但香气多一点」（中烘巴西，日晒或蜜处理）。\n7. 把总时间、评分 1–5、五格标签语音发我；11/16 那杯冰冲的粉重、水量、冰量和口感也一起说，我记进 Coffee Log。",
      "try_big": "3 环",
      "sources": [
        {
          "label": "Coffee Review · Low-Acid Coffees（Kenneth Davids，2012-01）",
          "url": "https://www.coffeereview.com/low-acid-coffees-2/",
          "reliability": "中高 · 专业杯测媒体的实测（32 支样品，杯测加 pH），结论清楚；但年份较早，样品量有限"
        },
        {
          "label": "Specialty Coffee Association · How to Use the Coffee Taster's Flavor Wheel in Eight Steps",
          "url": "https://sca.coffee/sca-news/how-to-use-the-flavor-wheel-in-eight-steps-ab2hy",
          "reliability": "高 · SCA 官方的风味轮使用说明（风味轮由 SCA 与 World Coffee Research 合作制作）；是使用指南，不是研究论文"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9. On a wooden counter three anthropomorphic friends hold hands along a dotted path: a roasted coffee bean in a tiny apron with a wisp of aroma, a kraft coffee bag with a doodled mountain and sun, and a sage-green mug with a big curious nose sniffing steam. Beside them an open blank sketchbook, pencil, a bowl of cocoa powder and dark chocolate. NO text. Empty upper-left and upper-center for speech bubbles.",
      "image_alt": "手绘水彩：木台上三个手拉手的小伙伴沿着一条虚线站成一排——系着围裙、冒着一缕香气的咖啡豆，画着小山和太阳的牛皮纸豆袋，还有一只伸长鼻子闻热气的绿色咖啡杯；右下角是摊开的空白本子、铅笔、一碗可可粉和一块黑巧；左上方留白给气泡。",
      "bubbles": [
        {
          "text": "两周 13 课，\n到底学了啥？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "烘焙 × 豆子 × 鼻子\n**三环一条线**",
          "x": 36,
          "y": 6,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-17.png",
      "tag": "",
      "gradient": {
        "label": "香气从哪来",
        "steps": [
          {
            "label": "烘焙 · 生成分子",
            "color": "#7A4A2E"
          },
          {
            "label": "豆子 · 给潜力",
            "color": "#D9A441"
          },
          {
            "label": "鼻子 · 认出来",
            "color": "#C4D3B5"
          }
        ]
      }
    },
    {
      "date": "2026-11-18",
      "code": "EX5",
      "branch": "萃取原理",
      "level": "入门",
      "lesson_no": 45,
      "title": "冰手冲为什么要磨细",
      "summary": "冰冲时一部分水换成了冰，冰不流过粉层，真正参与萃取的只有热水。水少了、滴滤更早结束，同样的刻度就会萃取不足（偏酸、单薄）；磨细一点，用更大的表面积和更慢的流速把萃取补回来。",
      "body": "**冰不参与萃取。** 你的冰冲基准是 30 g 粉、210 g 热水、140 g 冰，加起来还是 350 g，粉水比 1:11.7，和热冲一样。但只有 210 g 热水流过粉层；140 g 冰待在壶底，只负责降温和稀释。把咖啡物质溶出来的是流过粉的热水：它少了 40%，滴滤也更早结束，刻度不变就会萃取不足。\n\n**磨细把萃取补回来。** 磨细有两个效果：颗粒变小，总表面积变大，物质溶出更快；粉层更密，水流得更慢，接触时间更长。Blue Bottle 的 Hot Over Ice 指南和 Perfect Daily Grind 采访的咖啡师给的是同一个答案：比平常手冲**稍细一点**（medium-fine），因为用的水更少。\n\n**冰最好别超过四成。** 前英国 Brewers Cup 冠军 Lisa-Laura Verhoest 的经验是：冰占总水量 30–40%，热水才够萃取，剩下的差距靠更细的研磨补。你的基准 140/350 = 40%，正好在上限；昨天那版 160 g 冰 + 190 g 热水，冰约占 46%，已经超了（明天 RT3 细讲比例）。\n\n**对你的意思。** 萃取不足的味道就是偏酸、单薄，正是你最不想要的。所以冰冲往细走：S3 从 6.3 调细到 6.1（调细 2 格），热水和冰回到 210/140。深烘豆可溶物多、容易出苦，所以一次只动 2 格，苦了就退回 6.3。另外 Blue Bottle 写明这种冲法最适合浅烘、风味外放的豆；Giant Steps 是深烘拼配，冰冲后酸本来就不突出，正合你的口味。",
      "takeaways": [
        "冰只稀释、不萃取：冰冲里真正流过粉层的只有热水（你的配方是 210 g），水少了，刻度不变就会萃取不足。",
        "磨细同时加大表面积、放慢流速，把萃取补回来；Blue Bottle 和 PDG 的建议都是比平常手冲稍细。",
        "冰占总水量 30–40% 为宜（Verhoest 的经验）；你的基准 140/350 = 40% 在上限，再多冰就该更细或换配方。"
      ],
      "try_today": "1. 早上冲，下午不喝。今天只改一个变量：S3 从 6.3 **调细到 6.1**（2 格）。其余照基准：粉重 30 g / 杯里 140 g 冰 / 93 °C 热水共 210 g，目标总时间 **2:30–2:50**。\n2. 冰放进分享壶，滤杯架上去，倒粉铺平，一起放上秤，按 TARE 归零。这样秤上读数只算热水。\n3. 先按秤上的 Timer 键再注水。下面是计时器上的累计时间段，每段开头先注到目标重量，其余时间等滴滤：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10：注到 120 g，然后等。\n   - 1:10–1:40：注到 170 g，然后等。\n   - 1:40 起：注到 210 g，等滴滤结束，记下总时间。\n4. 晃匀，让冰化一会儿再喝。对比 6.3 那杯：是更饱满、酸更少，还是开始发苦？\n5. 把总时间、评分 1–5、口感一句语音发我；昨天 6.1 / 190 g / 160 g 冰那版要是冲了，也一起说，我记进 Coffee Log。",
      "try_big": "6.1",
      "sources": [
        {
          "label": "Blue Bottle Coffee · Hot Over Ice Brew Guide",
          "url": "https://bluebottlecoffee.com/us/eng/brew-guides/hot-over-ice",
          "reliability": "中高 · 烘焙商官方冲煮指南，参数具体（medium-fine、20–27 g 粉、200 g 水、约 75 g 冰、1:45–2:15）；但只是一家的配方，且写明更适合浅烘豆"
        },
        {
          "label": "Perfect Daily Grind · What is flash brew coffee?（2022-03）",
          "url": "https://perfectdailygrind.com/2022/03/what-is-flash-brew-coffee/",
          "reliability": "中 · 行业媒体采访咖啡师；冰占 30–40%、要更细研磨是前英国 Brewers Cup 冠军的经验建议，不是对照实验"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper color #F4EEE1, 16:9 landscape. On a wooden counter a cone pour-over dripper with a paper filter sits on a glass server half full of ice cubes; a gooseneck kettle pours a thin stream of hot water. In front, a cheerful anthropomorphic hand coffee grinder with a smiling face turns its own handle and sprinkles fine coffee grounds, while a little round ice cube character with a worried face sits beside a tiny pile of coarse grounds. Small cozy details: a digital scale, a few coffee beans. Gentle humor. Absolutely NO text, letters or numbers anywhere. Leave the upper-left and upper-center area empty pale paper for speech bubbles.",
      "image_alt": "手绘水彩两格：左边绿色滤杯架在装满冰块的玻璃分享壶上，手冲壶细细地注水；右边一台笑眯眯的绿色手摇磨豆机正往下撒细粉，旁边一块冰块小人愁眉苦脸地坐在一小堆粗粉旁；右下角是电子秤和几颗咖啡豆；左上和中上方留白给气泡。",
      "bubbles": [
        {
          "text": "冰冲还用老刻度？\n怎么又酸又薄…",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "冰不帮忙萃取\n**磨细 2 格**补回来",
          "x": 54,
          "y": 6,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-18.png",
      "tag": "",
      "gradient": {
        "label": "冰冲的萃取账",
        "steps": [
          {
            "label": "冰 · 只稀释",
            "color": "#C4D3B5"
          },
          {
            "label": "热水 · 少了四成",
            "color": "#D9A441"
          },
          {
            "label": "磨细 · 补回萃取",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-19",
      "code": "RT3",
      "branch": "比例与温度",
      "level": "入门",
      "lesson_no": 46,
      "title": "热水与冰的比例：稀释和浓度",
      "summary": "冰冲里，热水负责萃取，冰负责降温和稀释。冰在壶里全部化掉，杯里的浓度就由配方定死；冰太多，热水不够萃取，冰又化不完。热水约六成、冰约四成，是萃取和降温之间的平衡点。",
      "body": "**两笔账分开算。** 你的配方是 30 g 粉、210 g 热水、140 g 冰，总水量 350 g。萃取只看热水：210 g 热水流过粉层，滴下来的是一壶约 1:7 的浓咖啡。浓度看总水量：冰化开后，整壶被稀释到 1:11.7，和热冲 30 g : 350 g 一样浓。所以冰不是“额外加的”，它是配方里的水，只是换了个形态、晚一点进杯。\n\n**冰为什么会全部化掉。**（下面是按比热和熔化热的粗算，不是实测。）从冷冻室拿出的冰约 −18 °C，把 140 g 冰升到 0 °C 再全部化掉，大约要吸收 52 kJ 热量。210 g 热水落进壶里时约 85 °C，降到 0 °C 能放出约 75 kJ。热水放的热比冰吸的多，所以 140 g 冰会全部化完，壶里剩下的是一壶凉的、而不是冰的咖啡。这正是我们要的：冰全化了，稀释量就是确定的 140 g，每次浓度都一样。\n\n**冰多了会怎样。** James Hoffmann 做过一组对照：冰越多，咖啡越冷，但过了某个点再加冰也冷不了多少，热水却少到萃取不好。他的判断标准很简单：**冲完壶里还剩冰块，就是冰放多了**，下次少放冰、多放热水。他用的是热水六成、冰四成。你的 140/350 = 40%，正好在这个点上。\n\n**最后那一下稀释。** 壶里的冰化完后，咖啡还是凉而不冰，所以倒进装了新冰块的杯子里喝。这些杯中冰会再稀释一点，所以冰冲的粉水比可以比热冲略浓（Hoffmann 每升多放 5 g 粉）。你的 1:11.7 本来就偏浓，正好留出这点余量，喝到最后也不会变成水。\n\n**对你的意思。** 想要更凉、更清爽，别往壶里加冰，在杯里加；想要更饱满，别减冰，减的是热水，冰占比一高，萃取不足，就偏酸、单薄。",
      "takeaways": [
        "热水管萃取，冰管降温和稀释；冰化完以后，浓度由总水量（热水 + 冰）决定。",
        "冲完壶里还剩冰块 = 冰放多了（Hoffmann 的判断法）；热水约六成、冰约四成是平衡点。",
        "要更冰就在杯里加新冰，不要在壶里加冰；杯中冰会再稀释一点，所以冰冲配方可以略浓。"
      ],
      "try_today": "1. 今天换上新豆 Devoción House Blend Honey（烘焙日期 11/12，养豆第 7 天）。冰和热水的比例不动：杯里 140 g 冰 / 95 °C 热水共 210 g / 粉重 30 g / S3 5.9，目标总时间 **2:40–3:00**。\n2. 冰放进分享壶，滤杯架上去，倒粉铺平，一起放上秤，按 TARE 归零。这样秤上读数只算热水。\n3. 先按秤上的 Timer 键再注水。下面是计时器上的累计时间段，每段开头先注到目标重量，其余时间等滴滤：\n   - 0:00–0:45 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:45–1:15：注到 120 g，然后等。\n   - 1:15–1:45：注到 170 g，然后等。\n   - 1:45 起：注到 210 g，等滴滤结束，记下总时间。\n4. 拿下滤杯，**先看壶里还有没有冰块**。全化了 = 比例对；还剩冰 = 冰多了。\n5. 晃匀，先尝一口壶里的（凉的），再倒进装了新冰的杯子尝一口。对比：杯中冰加进去后，是更清爽，还是开始变淡？\n6. 把总时间、壶里剩没剩冰、评分 1–5、口感一句语音发我，我记进 Coffee Log。",
      "try_big": "60 : 40",
      "sources": [
        {
          "label": "James Hoffmann · Better than cold brew: How to make iced filter coffee（YouTube）",
          "url": "https://www.youtube.com/watch?v=PApBycDrPo0",
          "reliability": "中高 · 前世界咖啡师冠军的实验型讲解，给了 60/40 比例、闷蒸 ≥ 45 秒和“剩冰 = 冰多了”的判断法；但实验数据没有公开发表"
        },
        {
          "label": "Blue Bottle Coffee · Hot Over Ice Brew Guide",
          "url": "https://bluebottlecoffee.com/us/eng/brew-guides/hot-over-ice",
          "reliability": "中高 · 烘焙商官方冲煮指南：200 g 热水配约 75 g 冰，冲完冰应基本化开，再倒进加冰的杯子；只是一家的配方"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper color #F4EEE1, 16:9 landscape. On a wooden counter sits an old-fashioned balance scale. On the left pan, a cheerful anthropomorphic gooseneck kettle with a smiling face steams gently; on the right pan, a small heap of cute round ice cube characters, one of them sweating and melting into a tiny puddle. Beside it, a glass server under a cone pour-over dripper holds amber coffee with a single half-melted ice cube floating. Small cozy details: a few coffee beans, a little thermometer. Gentle humor. Absolutely NO text, letters or numbers anywhere. Leave the upper-left and upper-center area as empty pale paper for speech bubbles.",
      "image_alt": "手绘水彩：木台上一架老式天平，左盘是一把笑眯眯的绿色手冲壶在冒热气，右盘是三块笑脸冰块小人，身上挂着水珠；右边滤杯架在玻璃分享壶上，壶里是琥珀色咖啡和一块快化完的冰；台面上有一个小温度计和几颗咖啡豆；左上和中上方留白给气泡。",
      "bubbles": [
        {
          "text": "冰多放点，\n不是更冰吗？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "热水六、冰四\n**壶里剩冰 = 冰多了**",
          "x": 40,
          "y": 6,
          "tail": "left"
        }
      ],
      "image": "images/2026-11-19.png",
      "tag": "",
      "gradient": {
        "label": "冰冲的两笔账",
        "steps": [
          {
            "label": "热水 · 管萃取",
            "color": "#D9A441"
          },
          {
            "label": "冰 · 管稀释",
            "color": "#C4D3B5"
          },
          {
            "label": "总水量 · 定浓度",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-20",
      "code": "TA10",
      "branch": "品鉴与风味",
      "level": "进阶",
      "lesson_no": 47,
      "title": "低温怎样改变香气和酸感",
      "summary": "同一杯咖啡，越冷，甜味信号退得最清楚，香气也跑出来得越少；酸不走同一条通路，苦的变化更小也不整齐，于是冰咖啡容易显得更尖、更薄。想冰着喝也柔和，要靠萃取时多留一点甜，再控制杯里那块新冰。",
      "body": "**先接你昨天的问题。** 你说得对：最稳的做法是先把萃取出来的咖啡液浓度控制住，再用冰稀释到好入口。壶里的冰在配方里，冰化完浓度就定了；杯里那块新冰是额外的，它做两件事：再稀释一点，以及让咖啡更冷。今天讲“更冷”这一半：同一杯咖啡，温度一变，你尝到的就不一样。\n\n**先把对照放在前面：热的区间里，温度影响其实不大。** UC Davis 的 Ristenpart 团队分析了 3000 多次消费者试喝，温度只覆盖 56–71 °C，全在“热”的区间里。在这个范围里，温度几乎不影响大家对风味强度、酸感和口感是否合适的判断。所以这项研究只能当对照：热咖啡里温度上下浮动，影响不大。它没测冰，不能用来证明“大变化发生在从热到冰”。从热到冰到底变了什么，要另外讲。\n\n**从热到冰，第一处变化：香气出不来。** 咖啡的香气分子要先从液体跑进空气，再进鼻腔；喝的时候主要走口腔后面往上的那条路（鼻后通路）。温度越低，挥发量越少（这是一般物理规律，不是今天来源里测到的数据）。Adhikari 等人 2019 年用训练过的品鉴小组测了 36 项风味：大多数风味只在 70 °C 时明显更强，50 °C 和 60 °C 之间差别不大；“咖啡感”随温度升高而增强。冰咖啡远低于 50 °C，这组数据覆盖不到，但方向一致：越冷，焦糖、花果这类香气越弱，杯子显得更“平”，像只剩基本味道。\n\n**第二处变化：甜、鲜、苦都走 TRPM5，但测到的温度效应并不一样。** 甜、鲜、苦在味蕾的同一类细胞（II 型细胞）里，信号最后都汇到一个叫 TRPM5 的离子通道。Talavera 等人 2005 年在 Nature 上发表：这个通道遇热才更活跃，在 15–35 °C 之间，向内的电流随温度陡增。同一篇论文里，他们给小鼠做了鼓索神经记录：温度从 15 °C 升到 35 °C 时，野生型小鼠对甜味物质的神经反应增强约 3–10 倍，敲掉 TRPM5 的小鼠没有这个变化；但苦（奎宁）、鲜（味精）、酸（盐酸）、咸（食盐）都没有随温度增强。也就是说：通道本身对温度敏感，而且甜、鲜、苦共用它；可就他们测到的神经反应而言，只有甜明显跟着温度走。为什么苦走同一条通道，却没有同步变化，机制还没有定论（可能苦还有不完全依赖 TRPM5 的旁路，也可能通路里别的步骤占了上风）。所以不能根据这篇论文说，降温时苦的神经信号也一起变弱。\n\n**酸不走这条路。** 酸在另一类细胞（III 型细胞）里，是氢离子经质子通道 OTOP1 直接进入细胞（Teng 等人 2019 年，Current Biology；Zhang 等人 2019 年在 Cell 上也得到一致的结论）。路线完全不同，所以酸本来就不在 TRPM5 这条线上，不会因为这条通道遇冷而变弱。\n\n**人尝到的结果，要分开说。** 人体试喝里，甜度随温度变化很明显：同样的糖，舌头冷下来时尝着更淡。Green 和 Frankmann 1987 年把舌头从 36 °C 降到 28 °C 或 20 °C，蔗糖的甜和咖啡因的苦都减弱；柠檬酸的酸和食盐的咸没有受影响。苦并不整齐：同一项研究里咖啡因的苦也降了；后来 Green 和 Andrew 2016 年发现，温度对苦的影响取决于是哪一种苦味物质——奎宁的初始苦感随温度有显著变化，咖啡因则不一定显著。所以不能笼统说“苦不受温度影响”，也不能说所有苦都和甜降得一样多。针对咖啡本身，目前没有可靠的降幅数字，不编。\n\n**合在一起看比例。** 冷下来以后，不是谁都不被削，也不是大家削得一样：甜削得最清楚；苦有时也会削，但更不整齐、常常更小；酸不走 TRPM5，在 1987 年那项试喝里也没有随降温变弱。甜一退，酸和苦就相对更显，杯子显得更尖、更偏向苦。所以冷咖啡要喝得平衡，得在萃取时多留一点甜。另一条路是别喝得太冰：杯里少放新冰，或者倒出来放几分钟再喝，让甜回来一点。这也是后来把配方改成 120 g 冰 + 230 g 热水的原因。\n\n**对你的意思。** 你要低酸、饱满、柔和。冰冲天生会让甜变弱、酸和苦相对露出来，所以冰冲比热冲更需要萃取足，这也是新豆起步调细、加温的原因。",
      "takeaways": [
        "UC Davis 的 3000 多次试喝只覆盖 56–71 °C，只能说明热区间里温度浮动影响小，不能证明从热到冰的变化。",
        "TRPM5 越热越活跃（Talavera 2005）；小鼠神经记录里，只有甜明显随温度增强，苦（奎宁）没有同步变化。酸走 III 型细胞的 OTOP1，不经过 TRPM5。",
        "人尝到的是：甜随降温退得最清楚，苦更不整齐，酸相对更显。想冰着喝也柔和，要在萃取时多留甜，再少放杯中新冰。"
      ],
      "try_today": "1. 昨天没冲，今天照 11/19 的新豆配方冲 Devoción 第 1 杯，**不改变量**：S3 5.9 / 粉重 30 g / 壶里 140 g 冰 / 95 °C 热水共 210 g，目标总时间 **2:40–3:00**。\n2. 冰放进分享壶，滤杯架上去，倒粉铺平，一起放上秤，按 TARE 归零。这样秤上读数只算热水。\n3. 先按秤上的 Timer 键再注水。下面是计时器上的累计时间段，每段开头先注到目标重量，其余时间等滴滤：\n   - 0:00–0:45 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:45–1:15：注到 120 g，然后等。\n   - 1:15–1:45：注到 170 g，然后等。\n   - 1:45 起：注到 210 g，等滴滤结束，记下总时间。\n4. 拿下滤杯，先看壶里还剩不剩冰，再晃匀。\n5. 倒两小杯：A 杯放两三块新冰，B 杯不放冰。马上各喝一口，过 5 分钟再各喝一口。\n6. 每口只记三个词：甜（强 / 弱）、酸（尖 / 圆 / 几乎没有）、香气（强 / 弱）。看哪一项最怕冷。\n7. 把总时间、壶里剩没剩冰、评分 1–5、口感一句语音发我，我记进 Coffee Log。",
      "try_big": "冷 → 甜↓",
      "sources": [
        {
          "label": "Talavera et al. · Heat activation of TRPM5 underlies thermal sensitivity of sweet taste（Nature, 2005）",
          "url": "https://www.nature.com/articles/nature04248",
          "reliability": "高 · 同行评审。通道在 15–35 °C 间电流陡增；小鼠鼓索神经里，甜味反应增强约 3–10 倍，奎宁等苦味没有随温度增强。细胞和小鼠实验，用到人喝冰咖啡仍是推断"
        },
        {
          "label": "Teng et al. · Cellular and Neural Responses to Sour Stimuli Require the Proton Channel Otop1（Current Biology, 2019 · PMC 全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7299528/",
          "reliability": "高 · 同行评审。酸在 III 型味觉细胞，经质子通道 OTOP1 进入；敲除后小鼠对酸的细胞和神经反应严重减弱。动物实验"
        },
        {
          "label": "Zhang et al. · Sour Sensing from the Tongue to the Brain（Cell, 2019）",
          "url": "https://www.cell.com/cell/fulltext/S0092-8674(19)30950-X",
          "reliability": "高 · 同行评审。同样认定 OTOP1 是哺乳动物酸味受体；本次核对了期刊页面上的摘要与要点，未打开全文 PDF"
        },
        {
          "label": "Green & Frankmann · The effect of cooling the tongue on the perceived intensity of taste（Chemical Senses, 1987）",
          "url": "https://doi.org/10.1093/chemse/12.4.609",
          "reliability": "高 · 同行评审的人体试喝。舌头从 36 °C 降到 28 或 20 °C，蔗糖的甜和咖啡因的苦减弱，柠檬酸的酸和食盐的咸不受影响。本次核对了摘要"
        },
        {
          "label": "Green & Andrew · Stimulus-Dependent Effects of Temperature on Bitter Taste in Humans（Chemical Senses, 2016 · PMC 全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5390503/",
          "reliability": "高 · 同行评审。温度对苦的影响取决于苦味物质：奎宁的初始苦感随温度显著变化，咖啡因则不一定显著。只测了舌尖，不是整杯咖啡"
        },
        {
          "label": "Adhikari, Chambers, Koppel · Impact of consumption temperature on sensory properties of hot brewed coffee（Food Research International, 2019 · PubMed）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/30599987",
          "reliability": "高 · 训练过的品鉴小组做 36 项风味的描述性分析；只测了 50 / 60 / 70 °C 的热咖啡，没测冰咖啡"
        },
        {
          "label": "Ristenpart, Cotter, Guinard · Impact of beverage temperature on consumer preferences for black coffee（UC Davis · PMC 全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9712614/",
          "reliability": "高 · UC Davis 团队，3000 多次消费者试喝；温度只覆盖 56–71 °C，只能当作热区间里的对照，不能证明从热到冰的变化"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic illustration on sketchbook paper (warm cream paper color close to #F4EEE1), ink linework with soft sage-green and cream watercolor washes, gentle humor. Left: a shivering pour-over dripper and glass carafe full of iced coffee wearing a knitted scarf, surrounded by cold blue ice cubes. Right: a cheerful cartoon tongue character holding a thermometer, sipping a warm cup of coffee under a sunbeam, with glowing sugar cubes. Empty paper space in the upper-left and upper-center for speech bubbles. Absolutely no text, letters or numbers. 16:9 landscape.",
      "image_alt": "手绘水彩：左边一套手冲滤杯和玻璃分享壶装满冰咖啡，围着围巾、冷得发抖，周围是泛蓝的冰块；右边一个舌头小人举着温度计，在阳光下喝一杯温热的咖啡，身边的方糖在发光；中上方留白给气泡。",
      "bubbles": [
        {
          "text": "冰着喝，\n怎么更酸了？",
          "x": 30,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "酸没变多，\n**是甜被冻住了**",
          "x": 56,
          "y": 5,
          "tail": "right"
        }
      ],
      "image": "images/2026-11-20.png",
      "tag": "",
      "gradient": {
        "label": "温度怎样改写味道",
        "steps": [
          {
            "label": "热 · 甜和香都在",
            "color": "#D9A441"
          },
          {
            "label": "凉 · 甜先退",
            "color": "#C4D3B5"
          },
          {
            "label": "冰 · 酸显出来",
            "color": "#7A4A2E"
          }
        ]
      }
    },
    {
      "date": "2026-11-21",
      "code": "EX6",
      "branch": "萃取原理",
      "level": "入门",
      "lesson_no": 48,
      "title": "冷萃的萃取动力学：时间、温度、研磨、比例",
      "summary": "冷萃没有热量帮忙，只能靠时间：前 3 小时（180 分钟）先溶出颗粒表面的物质，之后变慢，室温下约 400 分钟（约 6.7 小时）接近平衡。温度不只管速度，也影响一部分物质能溶出多少；粉水比定的是这一壶水能装下的上限；研磨反而没你想的那么重要。",
      "body": "**先分清两件事。** 你现在喝的冰冲，是 95 °C 热水在 2:40–3:00 里把咖啡萃完，再落到冰上降温、稀释。冷萃从头到尾不用热水：粉泡在冷水或室温水里几个小时。热量没了，就只能拿时间去换。今天把“换”的过程拆开讲。\n\n**第一层：两段速度。** Fuller 和 Rao 2017 年在 21–25 °C 室温下，用 35 g 粉泡 350 mL 水（约 1:10），一直取样到 24 小时，测咖啡因和绿原酸（3-CGA）。两者都是前 180 分钟（也就是 3 小时）涨得快，之后变慢，大约 400 分钟（约 6.7 小时）到平衡；400 分钟和 1400 分钟（约 23 小时）的浓度在误差范围内几乎一样。论文的解释：开头快，是颗粒表面和表层的物质先溶出来；后面慢，是物质要从颗粒内部的细孔一点点扩散到水里。所以是前 3 小时快，3 到约 6.7 小时变慢，约 6.7 小时以后基本到头。再泡下去，想喝的东西几乎不会多出来。\n\n**第二层：越接近终点越慢。** 这种曲线叫一级动力学：萃取速度和“离平衡还差多少”成正比，差得越少走得越慢。所以过了平衡点，多泡几个小时，杯里几乎不再多出东西。Stumptown 的首席冲煮师说法一致：接近平衡时萃取自然放慢，多泡几小时毁不了，但别超过 20–24 小时，容易出苦味、木头味；想更浓就少兑水，而不是泡更久。泡过头为什么会苦？Fuller 和 Rao 只给了推测：一类溶出很慢、带刺苦的物质（4-乙烯基儿茶酚低聚物）**可能**被慢慢泡出来。\n\n**第三层：研磨没你想的那么重要。** Fuller 和 Rao 的中研磨和粗研磨，最终咖啡因和绿原酸浓度没有显著差别，说明限制速度的不是表面积。Cordoba 等人 2019 年（20 °C，60 g 粉 : 700 g 水，约 1:11.7）甚至发现：粗研磨（701–900 µm）的浓度（TDS）和萃取率（EY）比中研磨（501–700 µm）还高；他们看到中研磨的滤袋结块更严重。也就是说，浸泡几个小时，粉堆得密不密、水进不进得去，比单颗粉的粗细更关键。这和你冰冲“调细补萃取”正好相反：冰冲只有三分钟，表面积说了算；冷萃泡几个小时，颗粒内部的扩散和结块说了算。\n\n**第四层：温度不只管速度，粉水比定的是这壶水的浓度上限。** Kwok 等人 2020 年的综述说：温度越低萃得越慢。粉水比的作用可以这样理解（推理）：浸泡时粉和水一直待在一起，水里溶出的东西越多，再往外溶的推力越小；粉多水少，这个平衡点的浓度就高。他们推荐的经验做法是 15 °C、每升水 80 g 粉、泡 2 小时，只萃出可溶物的约 70%；作者自己承认，这个 70% 还没有科学依据，是经验值。\n\n但“温度只管速度”说得太干净了。粉水比定的是“这壶水最多能装下多少”，每种物质在冷水里能溶多少本来就不一样。Kwok 等人指出：咖啡因这类极易溶于水的物质，冷萃和热冲里的浓度通常差不多；可是油脂结合的那一类香气（草本、香料、坚果）会被冷水压住。Rao、Fuller 和 Grim 2020 年直接对比了热冲和冷萃：冷萃的酸度更低、褐变产物更少、总溶解固体（TDS）也更低，说明冷水对一部分物质就是萃得更少；他们的结论是，润湿、孔隙里的扩散和溶解度都随水温变。所以温度管两件事：速度，以及一部分物质的上限——油脂、部分香气物质，冷水本身就溶得少，泡多久都追不上热水。\n\n那“较冷泡 24 小时”和“更冷泡 48 小时”会差在哪？后者走得更慢，48 小时未必走到前者 24 小时的位置。而且泡得越久，氧化变陈、微生物的风险越大：冷萃没有杀菌温度，pH 又多在 4.9–6.0，压不住微生物生长，Kwok 等人因此强调要尽量新鲜。实务上常见的浸泡时间是十几个小时到一天（Blue Bottle 建议 8 小时，Stumptown 建议别超过 20–24 小时）。这两种做法口味差多少，目前没有直接对比的研究，不编。\n\n**第五层：浓缩液和按饮用比例直接泡。** 浓缩液（约 1:5）水更少，平衡时萃取率天然比约 1:12 的直接泡更低，萃出来的更偏那些容易溶的成分。兑水以后浓度可以对齐，组成却可能不一样；味道差多少，还没有研究验证过（Kwok 2020 写明：浓度怎样影响风味，目前没有研究）。实务上的差别更清楚：浓缩液占地方小、能放更久、兑多少水自己定；直接泡的，每杯都一样，省事。两种做法萃出的组成可能差在哪，RT4 里按分配关系做了更细的推论。\n\n**对你的意思。** 你要低酸、柔和：Cordoba 测到所有冷萃样品的可滴定酸都低于热冲对照，为什么会这样，明天 EX7 细讲。还有一点：Cordoba 的 3 位品鉴员更喜欢泡 14 小时的，不是 22 小时的（人数少，只当参考）。今天先记住：冷萃好不好喝，靠的是“泡够、别泡过头”，不是磨细。",
      "takeaways": [
        "冷萃有两段速度：前 3 小时（180 分钟）表面物质快速溶出，之后靠颗粒内部扩散慢慢来；室温下咖啡因和绿原酸约 400 分钟（约 6.7 小时）到平衡（Fuller & Rao 2017）。",
        "浸泡式冷萃里研磨不是主角：中、粗研磨最终浓度差别不大，偏细反而容易结块挡水（Cordoba 2019 粗研磨的 TDS、萃取率更高）。",
        "温度既定速度，也影响一部分物质的上限；粉水比定这壶水的浓度上限。想更浓就少兑水，别泡更久。浓缩液兑水和按比例直接泡，组成可能不同，口味差别尚无研究（Kwok 2020）。"
      ],
      "try_today": "1. 主推不变：冰冲 Devoción 第 1 杯，S3 5.9 / 30 g 粉 / 壶里 140 g 冰 / 95 °C 热水共 210 g，注水表见“冲煮日记”。\n2. 可选小试（周末正好）：用快喝完的 Giant Steps 做一小罐冷萃，把 Devoción 留给冰冲。照 Blue Bottle Hario 冷萃瓶的比例减半：约 28 g 粉 + 350 g 冷的过滤水（原版 55 g : 700 mL）。研磨用中粗，明显比 5.9 粗，接近法压壶；S3 具体刻度今天没查到可靠对照，先目测。\n3. 盖好静置。Blue Bottle 原文泡 8 小时；放冰箱会比室温慢一点，所以 6 小时、8 小时各尝一小口，对照“6–7 小时到平衡”，看能不能尝出变化。\n4. 用滤纸过滤一遍，冰箱保存，Stumptown 建议 7–10 天内喝完。喝时先 1:1 兑水试。\n5. 语音发冰冲评分 1–5 和总时间。",
      "sources": [
        {
          "label": "Fuller & Rao (2017) The Effect of Time, Roasting Temperature, and Grind Size on Caffeine and Chlorogenic Acid Concentrations in Cold Brew Coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-017-18247-4",
          "reliability": "高 · 同行评审开放论文，测了 24 小时萃取曲线；但只测咖啡因和 3-CGA，单一产地、室温浸泡"
        },
        {
          "label": "Cordoba et al. (2019) Effect of grinding, extraction time and type of coffee on the physicochemical and flavour characteristics of cold brew coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-019-44886-w",
          "reliability": "高 · 同行评审，因子设计测 TDS / 萃取率 / 酸度；感官只有 3 位品鉴员，口味结论要打折"
        },
        {
          "label": "Kwok et al. (2020) Current Challenges of Cold Brew Coffee · Challenges (MDPI)",
          "url": "https://www.mdpi.com/2078-1547/11/2/26",
          "reliability": "中高 · 综述加 Coffee Consulate 实务经验；70% 萃取目标作者自认尚无科学依据；写明浓度对风味尚无研究；油脂结合香气会被冷水压住；并讨论冷萃的微生物风险"
        },
        {
          "label": "Rao, Fuller & Grim (2020) Physiochemical Characteristics of Hot and Cold Brew Coffee Chemistry · Foods（PMC 全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7404565/",
          "reliability": "高 · 同行评审。冷萃酸度、褐变产物和 TDS 都低于热冲，说明冷水对一部分物质萃得更少；溶解度随水温变。只用哥伦比亚阿拉比卡、三个烘焙度"
        },
        {
          "label": "Stumptown · Homemade Cold Brew FAQs With Our Head Brewer (2026-04-27)",
          "url": "https://www.stumptowncoffee.com/blogs/news/cold-brewing-faqs",
          "reliability": "中 · 烘焙商官方经验建议，不是测量数据"
        },
        {
          "label": "Blue Bottle · Hario Cold Brew Bottle Brew Guide",
          "url": "https://bluebottlecoffee.com/us/eng/brew-guides/cold-brew-bottle",
          "reliability": "中 · 烘焙商官方配方，适合做家用起点"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9. A sleepy glass jar of cold brew with a cute drowsy face sits inside an open fridge shelf, coffee grounds in a cloth bag floating inside; a round wall clock character beside it with hands pointing to about 7 o'clock, looking satisfied; a small pour-over kettle peeks in from the right, curious. Gentle humor, objects with expressions. Leave top-left and top-center empty for speech bubbles. No text, no letters, no numbers in the image.",
      "image_alt": "手绘水彩漫画：冰箱里一罐睡眼惺忪的冷萃，旁边的挂钟指着约 7 点，一把手冲壶从右边探头看。",
      "bubbles": [
        {
          "text": "泡 24 小时，\n不是更浓吗？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "**6–7 小时**就到顶，\n想浓就少兑水",
          "x": 50,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "冷萃的萃取曲线（室温，大致）",
        "steps": [
          {
            "label": "头 3 小时 · 表面快溶",
            "color": "#D9A441"
          },
          {
            "label": "3–7 小时 · 内部慢渗",
            "color": "#C4D3B5"
          },
          {
            "label": "泡过头 · 可能出苦",
            "color": "#7A4A2E"
          }
        ]
      },
      "try_big": "6–7 h",
      "image": "images/2026-11-21.png",
      "tag": ""
    },
    {
      "date": "2026-11-22",
      "code": "EX7",
      "branch": "萃取原理",
      "level": "进阶",
      "lesson_no": 49,
      "title": "冷萃为什么喝起来更低酸",
      "summary": "冷萃的 pH 和热冲差不多，真正少的是“总酸量”（可滴定酸）。咖啡里的酸大多是弱酸，pH 只量已经放出来的那一小部分；舌头尝到的酸，更跟着总酸量走。冷水没有热量帮忙，把酸从颗粒里带出来的少，所以喝起来柔。",
      "body": "**先拆一个误会：低酸不等于 pH 高。** pH 量的是水里已经游离出来的氢离子。咖啡里的酸（柠檬酸、苹果酸、醋酸、绿原酸等）大多是弱酸，放进水里只有一小部分会放出氢离子，其余还“攥在手里”。可滴定酸（TA）是另一种量法：往咖啡里一点点加碱，看要加多少才能把它中和到设定的 pH，等于把攥着的那部分也算进去，量的是总酸量。\n\n**第一层：舌头更信总酸量。** UC Davis 团队（Batali 等，SCA 新闻转述）冲了 744 杯滴滤咖啡，每杯都测 pH 和 TA，再让品鉴小组打分。结果：TA 和尝到的酸强相关；pH 和酸感在温度实验里没有关系，在烘焙实验里只是弱相关。pH 几乎不随萃取变化，主要随烘焙度变；TA 则跟浓度（TDS）成直线上升。SCA 文章的说法是：弱酸虽然不完全放出氢离子，照样会触发舌头上的酸味受体。\n\n**第二层：冷萃少的正是总酸量。** Rao 和 Fuller 2018 年用 6 个产地的浅烘豆，同样 35 g 粉配 350 mL 水，做两种咖啡：冷萃是 21–25 °C 室温泡 7 小时；热冲是沸水法压泡 6 分钟。两种的 pH 差不多，全部落在 4.85–5.13 之间；可是**每一个**冷萃样品的 TA 都比它的热冲对照低。Cordoba 等人 2019 年用两支哥伦比亚精品豆再测一次，结论一样：所有冷萃的 TA 都低于热冲。\n\n**第三层：为什么冷水带出的酸少。** Rao 和 Fuller 的解释是：热水会多萃出一批“还没放出氢离子”的酸，热冲的化学成分也更复杂。至于这些酸怎样从颗粒里脱出来、穿过细孔扩散到冷水里，论文明说**还不清楚**。可以接上 EX6 的思路理解（推理）：冷萃靠时间慢慢扩散，热量少了，一部分东西就是出不来，或出来得少。\n\n**第四层：冷萃里也有能调的地方。** Cordoba 测到：同是冷萃，粗研磨 + 泡 22 小时的 TA 最高，中研磨 + 14 小时最低；豆子不同（Nariño 比 Huila）TA 也不同。也就是说，泡得越久、萃得越多，酸也跟着上来；豆子本身的底子同样算数。再加上 SCA 那条“TA 跟着浓度走”：冷萃浓缩液兑水后，总酸量也按比例降（推理）。\n\n**对你的意思。** 你的冰冲是 95 °C 热水萃的，总酸量更接近热冲，只是喝的时候冷（TA10 讲过低温本身会改变酸感）。想从源头把酸压低，冷萃是更直接的路。要注意两点：一，Rao 和 Fuller 只测了浅烘豆，没测深烘；二，“对胃更友好”他们没有测，作者说还要更多研究。",
      "takeaways": [
        "酸感跟总酸量（可滴定酸 TA）走得更紧，跟 pH 关系弱；咖啡的酸多是弱酸，pH 只量放出来的那一部分（UC Davis / SCA，744 杯）。",
        "冷萃和热冲 pH 差不多（4.85–5.13），但每个冷萃样品的 TA 都更低；冷水带出的酸少，为什么少还没完全弄清（Rao & Fuller 2018；Cordoba 2019）。",
        "冷萃里泡越久、萃越多，酸也越多；兑水会按比例降低总酸量。你的冰冲靠热水萃取，总酸量更接近热冲。"
      ],
      "try_today": "1. 主推不变：冰冲 Devoción 第 1 杯，S3 5.9 / 30 g 粉 / 壶里 140 g 冰 / 95 °C 热水共 210 g，注水表见“冲煮日记”。\n2. 如果昨天泡了 Giant Steps 小罐冷萃：倒两小杯，一杯冷萃先 1:1 兑水，一杯冰冲，用同样大小的杯子、同样的温度并排喝。\n3. 只看一件事：咽下后舌头两侧的酸，哪杯更少？再看甜和醇厚度有没有跟着变薄。\n4. 没泡冷萃也没关系，今天照常冰冲，把“酸在哪一口出现”记一句就行。\n5. 语音发冰冲评分 1–5 和总时间。",
      "sources": [
        {
          "label": "Rao & Fuller (2018) Acidity and Antioxidant Activity of Cold Brew Coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-018-34392-w",
          "reliability": "高 · 同行评审开放论文，6 个产地冷热对照；只用浅烘豆，冷萃 7 小时、热冲沸水法压 6 分钟，冲法不完全对等"
        },
        {
          "label": "Cordoba et al. (2019) Effect of grinding, extraction time and type of coffee on the physicochemical and flavour characteristics of cold brew coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-019-44886-w",
          "reliability": "高 · 同行评审，测了冷萃不同研磨 / 时间下的 pH 和 TA；只有两支哥伦比亚豆"
        },
        {
          "label": "SCA News 25-15 · Manipulating and Measuring a Key Attribute in Drip Brew Coffee（UC Davis 团队 pH / TA / 酸感研究）",
          "url": "https://sca.coffee/sca-news/25/issue-15/manipulating-and-measuring-a-key-attribute-in-drip-brew-coffee-zwlhz",
          "reliability": "中高 · SCA 官方刊物，研究者自述 744 杯数据；是热滴滤咖啡的结论，移到冷萃属于推理"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. Two coffee characters side by side on a kitchen counter: on the left a steaming hot pour-over cup with lively little lemon-slice friends bouncing around it, looking energetic and a bit tart; on the right a calm glass jar of cold brew with ice, relaxed sleepy smile, only one small shy lemon slice peeking from behind it. A tiny old-fashioned glass dropper and a small beaker sit in the foreground like lab tools, with a curious expression. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：左边一杯热手冲，柠檬片在它头顶蹦跳；右边一罐加冰的冷萃神情放松，只有一片柠檬靠在杯口；前面一支滴管和一个小量杯好奇地看着。",
      "bubbles": [
        {
          "text": "pH 差不多，\n为什么它不酸？",
          "x": 3,
          "y": 8,
          "tail": "left"
        },
        {
          "text": "少的是**总酸量**，\n不是 pH",
          "x": 3,
          "y": 40,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "同一支豆，总酸量（TA）大致排序",
        "steps": [
          {
            "label": "热冲 · 总酸量高",
            "color": "#7A4A2E"
          },
          {
            "label": "冷萃泡久 · 中间",
            "color": "#D9A441"
          },
          {
            "label": "冷萃兑水 · 最柔",
            "color": "#C4D3B5"
          }
        ]
      },
      "try_big": "TA ↓",
      "image": "images/2026-11-22.png",
      "tag": ""
    },
    {
      "date": "2026-11-23",
      "code": "RT4",
      "branch": "比例与温度",
      "level": "入门",
      "lesson_no": 50,
      "title": "冷萃浓缩液和稀释",
      "summary": "冷萃里有两个比：浸泡时的萃取比，决定萃出了什么；兑水后的饮用比，决定杯里有多浓。兑水只把浓度（TDS）拉低，不改变已经在水里的酸、苦、甜之间的比例。浓缩液兑水和按比例直接泡，主体成分可能接近，差别更可能在难溶的那部分——这是推论，尚未实测。",
      "body": "**先看三份配方落到杯里是多少。** Stumptown 的家用浓缩液：12 oz 豆（约 340 g）配 64 oz 水（约 1,890 g），萃取比约 1:5.6，泡 16 小时，喝前按 1:1 兑水或兑奶，杯里大约 1:11。Blue Bottle 的 Hario 冷萃瓶：55 g 配 700 mL，约 1:12.7，泡 8 小时，不兑水，直接倒在冰上喝。你今天的冰冲：30 g 粉、230 g 热水、120 g 冰，合起来 1:11.7。三条路，杯里的总粉水比落在差不多的地方。浓缩液不是“更浓的咖啡”，只是把同样的咖啡分两步做完。\n\n**第一层：两个比，各管一件事。** 萃取比管的是萃取过程：水少粉多，水里很快变浓。饮用比管的是浓度：杯里溶解物的总量 ÷ 整杯重量。兑水时溶解物一样没少，只是被摊薄，酸、苦、甜按同一个比例一起降。所以兑水能把“太冲”变成“刚好”，但不能把“又干又苦”变成“甜”。平衡要回到萃取那一步去改。\n\n**第二层：两种做法萃出来的组成一不一样？（推论，未实测）** 上面那句只说了兑水这一步：已经在水里的东西，被摊薄时比例不变。它没回答你真正要问的：先按约 1:5 泡成浓缩液再兑到约 1:12，和一开始就按约 1:12 泡，萃进水里的东西是不是一样。\n\n下面是推论，不是测出来的。泡到平衡时，每种物质会在粉里和水里各分一部分。水越多，水这边能装下的就越多，被拉进水里的比例越高。\n- **好溶的物质**（咖啡因、绿原酸、多数有机酸和糖）：水溶性强，在约 1:5 的水量里通常也离饱和还很远（推论），所以浓缩液和 1:12 都能拉出大部分，兑水以后杯里的量会很接近。\n- **难溶、慢溶的物质**（部分苦味物、油脂类、一些香气物质）：这些本来就溶得少，水少时更早到顶，浓缩液里拉出来的比例会更低。兑水只是把已经出来的一起冲淡，补不回来。\n\n所以推出来的结论是：浓缩液兑水后，主体成分（酸、咖啡因、苦的主力）和直接按比例泡的可能差不多；差别主要在难溶的那部分——浓缩液会更少一些，可能更“干净”，也可能更薄、少一点醇厚和香气。差多少，没有数据能给。Kwok 等人 2020 年也写明：浓度怎样影响风味，**目前没有研究**。\n\n接 EX5 的浓度梯度，也可以帮这个推论找一个机制：萃取比越浓，水里溶解物越多，颗粒里外的浓度差越小，扩散就越早变慢；粉越多，粉渣吸走、留在里面的液体也越多，萃取率天然更低。Cordoba 等人 2019 年的数据只能说明另一件事：在同样的粉水比下，冷萃泡得够久，萃出的东西并不少（粗研磨、泡 22 小时的冷萃，TDS 和萃取率都高过他们的热冲对照）。它没有直接对比浓缩液和饮用比例。\n\n**第三层：为什么要分开管。** Stumptown 的建议很直接：想喝浓一点，就少兑水，不要泡更久。原因是浸泡到后段，咖啡和水接近平衡，萃取自己会慢下来；超过 20–24 小时，多出来的多是苦和木头味。时间管萃取（平衡），稀释管浓度，一次只动一个变量。\n\n**第四层：冰也是一种稀释。** Kwok 等人提醒：冰会降温，也会冲淡香气；温度低了，舌头对味道的感知也被压住。冷萃倒在冰上，冰一边化，杯子一边变淡。你的冰冲把这一步提前做完了：壶里的冰就是兑进去的水，一冲完就定量。今天把冰从 140 g 减到 120 g、热水从 210 g 加到 230 g，总量还是 350 g，杯里浓度差不多；变的是更多的水真正参与了萃取，萃取比从 1:7 放宽到约 1:7.7，目标是多萃一点甜和醇厚度。这正是今天课里“萃取比”和“饮用比”的分工。",
      "takeaways": [
        "冷萃有两个比：萃取比决定萃出了什么（平衡），饮用比决定杯里有多浓（浓度 TDS）。兑水只摊薄已经在水里的东西，不改酸、苦、甜的比例。",
        "想要浓一点，就少兑水，不要泡更久；浸泡后段接近平衡，泡过 20–24 小时多出来的是苦和木头味（Stumptown）。",
        "浓缩液兑水和按约 1:12 直接泡，主体成分可能接近，差别更可能在难溶部分（更干净，也可能更薄）——这是推论，尚未实测（Kwok 2020 也说明口味差别没有研究）。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯，换昨天定好的比例：S3 5.9 / 30 g 粉 / 壶里 120 g 冰 / 95 °C 热水共 230 g，注水表见“冲煮日记”。刷牙后至少等 30 分钟再喝。\n2. 小实验（1 分钟）：冲好晃匀后，倒两小杯各约 40 g。一杯不动，另一杯加 10 g 冷水。并排各喝一口：加水那杯，是酸、苦、甜一起变淡，还是某一种先消失？\n3. 只记一句：干苦有没有比 11/21 那杯少，咽下后有没有回甘。\n4. 不用今天泡冷萃。11/28 的对照实验前一晚再泡，参数到时候写。\n5. 语音发评分 1–5 和总时间。",
      "sources": [
        {
          "label": "Stumptown · Homemade Cold Brew FAQs With Our Head Brewer (2026-04-27)",
          "url": "https://www.stumptowncoffee.com/blogs/news/cold-brewing-faqs",
          "reliability": "中 · 烘焙商官方经验建议（340 g : 64 oz、16 小时、1:1 兑水、“少兑水别多泡”），不是测量数据"
        },
        {
          "label": "Blue Bottle · Hario Cold Brew Bottle Brew Guide",
          "url": "https://bluebottlecoffee.com/us/eng/brew-guides/cold-brew-bottle",
          "reliability": "中 · 烘焙商官方配方（55 g : 700 mL、8 小时、不兑水），只是一家的起点"
        },
        {
          "label": "Kwok et al. (2020) Current Challenges of Cold Brew Coffee · Challenges (MDPI)",
          "url": "https://www.mdpi.com/2078-1547/11/2/26",
          "reliability": "中高 · 综述加实务经验；明说浓度对风味的影响尚无研究，冰会冲淡香气"
        },
        {
          "label": "Cordoba et al. (2019) Effect of grinding, extraction time and type of coffee on the physicochemical and flavour characteristics of cold brew coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-019-44886-w",
          "reliability": "高 · 同行评审；同粉水比下冷萃（粗研磨 22 小时）TDS 和萃取率高于热冲对照；只有两支哥伦比亚豆"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. On a kitchen counter: a short, chubby glass jar of very dark cold brew concentrate with a proud, slightly too-intense expression (furrowed brows, puffed cheeks), next to a friendly glass water carafe character gently pouring water into a tall glass with ice. The tall glass in the middle holds a lighter amber coffee and looks relaxed and happy. A small wooden measuring spoon and a mason jar with coarse coffee grounds sit nearby, a little sleepy. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：左边一罐深色冷萃浓缩液皱着眉、一脸太冲；中间一杯加冰的琥珀色咖啡笑得很放松，一只玻璃水壶正往里倒水；右边一罐粗咖啡粉和一把木量勺有点犯困。",
      "bubbles": [
        {
          "text": "我是不是\n太冲了？",
          "x": 3,
          "y": 8,
          "tail": "left"
        },
        {
          "text": "浓淡靠**兑水**，\n平衡靠**萃取**",
          "x": 30,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "冷萃浓缩液：从泡到喝",
        "steps": [
          {
            "label": "浸泡 · 约 1:5.6",
            "color": "#3B2417"
          },
          {
            "label": "1:1 兑水",
            "color": "#7A4A2E"
          },
          {
            "label": "杯里 · 约 1:11",
            "color": "#D9A441"
          }
        ]
      },
      "try_big": "1:1",
      "image": "images/2026-11-23.png",
      "tag": ""
    },
    {
      "date": "2026-11-24",
      "code": "PO3",
      "branch": "注水",
      "level": "进阶",
      "lesson_no": 51,
      "title": "冷滴：不浸泡，让冷水慢慢过",
      "summary": "冷滴是一滴一滴的冷水穿过粉层，几小时滴完。它和冷萃一样用冷水，萃取方式却和你的手冲一样是“过滤式”：新鲜的水不断替换掉已经变浓的水。所以同样的温度下，冷滴萃得比浸泡式冷萃更多，杯子也更偏苦、偏焙烤。",
      "body": "**先把三种冷咖啡摆在一起。** 冰冲：热水穿过粉层，几分钟。冷萃（浸泡）：粉泡在冷水里，十几小时。冷滴（Kyoto 式）：上面一球冷水，靠阀门控制每秒 1–1.5 滴，穿过中间的粉，3–5 小时滴完（Hario 说明书，经 JayArr 整理）。冷滴和冷萃共用“冷”，和你的冰冲共用“过滤”。这两个维度分开看，就能看懂冷滴的味道。\n\n**第一层：浸泡会自己刹车，过滤不会。** 接 EX5 的浓度梯度：浸泡时，粉周围的水越来越浓，颗粒里外的浓度差越来越小，扩散越来越慢，最后接近平衡。过滤时，每一滴新水都是“干净”的，流过粉层再带着溶解物离开，粉周围的浓度差一直保持得比较大。所以 Córdoba 等人 2021 年的结论是：同样 19 °C 的水，滴滤式的萃取速度高于浸泡式。\n\n**第二层：多萃出来的是什么。** 同一研究里，冷滴的浓度（TDS）、萃取率、咖啡因、葫芦巴碱和 4-/5-咖啡酰奎宁酸（绿原酸的一类）都最高；感官上冷滴更苦、更焙烤，而冷萃浸泡和热冲更甜，有坚果、焦糖、麦芽味。甜感和咖啡因、绿原酸、TDS 呈负相关。Wang 等人 2025 年的对照（40 g 粉、100 g 冰 + 300 g 水、2 秒一滴、6 小时）也看到冷滴的绿原酸和咖啡因最高；三种冷咖啡的 pH 没有显著差别，冷滴还多出芳樟醇带来的花香、果香。\n\n**第三层：滴速就是冷滴的“研磨粗细”。** 冷滴的水量是固定的，滴得越慢，水在粉层里停留越久，接触时间越长，萃得越多。Hario 建议开始时略快，因为上面的水变少、压力变小，滴速会自己慢下来。粉层没有均匀湿透，水会走捷径，就是 EX4 讲的通道效应；所以要先把粉均匀润湿，再铺一张湿滤纸把水滴分散开。\n\n**第四层：和你有什么关系（推理）。** 你要低酸、丝滑、柔和。冷滴的酸确实低，但它的方向是“更苦、更焙烤、更花香”，不是“更甜、更圆”。按你的口味，浸泡式冷萃更对路，所以 11/28 的对照实验还是做冷萃，不需要买冷滴塔。冷滴对你的用处是帮你理解冰冲：冰冲也是过滤式，粉周围一直有新水，所以末段容易把苦和干一起带出来。11/21 那杯“收尾干苦”，除了刷牙的干扰，也和这个机制一致；今天多出来的 20 g 热水，就是想在甜还没萃够之前，不让苦先跑出来。",
      "takeaways": [
        "冷滴 = 冷水 + 过滤式：新水不断替换变浓的水，浓度差保持得大，同温度下比浸泡式冷萃萃得更多（Córdoba 2021）。",
        "多萃出来的主要是咖啡因、绿原酸和 TDS，杯子更苦、更焙烤；浸泡式冷萃更甜，有坚果、焦糖味。pH 三种冷咖啡差不多（Wang 2025）。",
        "滴速就是冷滴的“研磨粗细”：Hario 建议 1–1.5 滴/秒、3–5 小时，开头略快。按你的口味，浸泡式冷萃更对路，不用买冷滴塔。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯，配方和昨天定的一样（昨天没冲）：S3 5.9 / 30 g 粉 / 壶里 120 g 冰 / 95 °C 热水共 230 g，注水表见“冲煮日记”。刷牙后至少等 30 分钟再喝。\n2. 小观察（30 秒）：第 4 段注完后，盯着滤杯下面看最后 20 秒。水流从细线变成一滴一滴时，就是最接近冷滴的样子。记下这时计时器上的读数。\n3. 尝的时候只回答一个问题：苦是在入口、中段，还是咽下之后出现？\n4. 语音发评分 1–5 和总时间。",
      "try_big": "1 滴/秒",
      "sources": [
        {
          "label": "Córdoba et al. (2021) Chemical and sensory evaluation of cold brew coffees using different roasting profiles and brewing methods · Food Research International（PubMed 摘要）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/33642008/",
          "reliability": "高 · 同行评审；同为 19 °C 时滴滤式萃取速度高于浸泡式，冷滴更苦、更焙烤；只读了摘要"
        },
        {
          "label": "Wang et al. (2025) Comparative Decoding of Physicochemical and Flavor Profiles of Coffee Prepared by High-Pressure Carbon Dioxide, Ice Drip, and Traditional Cold Brew · PMC12385513",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12385513/",
          "reliability": "中高 · 同行评审全文；冷滴绿原酸、咖啡因最高，pH 无显著差别；只用一种豆、一台国产冷滴塔"
        },
        {
          "label": "JayArr Coffee · Japanese Iced Coffee vs Cold Brew vs Kyoto Slow Drip（整理 Hario Water Dripper 说明书）",
          "url": "https://jayarr.coffee/blog/japanese-iced-coffee-vs-cold-brew/",
          "reliability": "中 · 二手整理；Hario 配方（12 g/杯、约 1:11.7、1–1.5 滴/秒、3–5 小时、冷藏约 3 天）出自说明书，原说明书本次没能打开到配方页"
        },
        {
          "label": "Angeloni et al. (2019) Characterization and comparison of cold brew and cold drip coffee extraction methods · J Sci Food Agric（PubMed 摘要）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/29888474/",
          "reliability": "中高 · 同行评审；两种方法的理化和感官差异取决于温度和接触时间；只读了摘要，没有引用具体数字"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. On a kitchen counter stands a tall Kyoto-style slow-drip cold coffee tower with a wooden frame: a glass water globe on top, a slim glass coffee chamber with dark grounds in the middle, a coiled glass spiral and a small carafe at the bottom. The tower has a calm, patient, sleepy face, and single water drops fall one by one with tiny motion lines. Beside it, a chubby mason jar of immersion cold brew lies back relaxed like it is soaking in a bath, and a small pocket watch character looks impatient tapping its foot. A few ice cubes and a small cup sit nearby. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：中间一座木框冷滴塔，顶上的水球一脸困倦，一滴一滴往下滴；左边一罐浸泡冷萃歪着躺着，很放松；右边一只怀表小人抱着手臂，一脸等不及。",
      "bubbles": [
        {
          "text": "一滴一秒……\n要滴到下午吗？",
          "x": 3,
          "y": 8,
          "tail": "left"
        },
        {
          "text": "新水一直换，\n所以**萃得更多**",
          "x": 30,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "三种冷咖啡：从泡到滴",
        "steps": [
          {
            "label": "浸泡 · 冷萃",
            "color": "#7A4A2E"
          },
          {
            "label": "过滤 · 冰冲",
            "color": "#D9A441"
          },
          {
            "label": "慢滴 · 冷滴",
            "color": "#3B2417"
          }
        ]
      },
      "image": "images/2026-11-24.png",
      "tag": ""
    },
    {
      "date": "2026-11-25",
      "code": "IN3",
      "branch": "行业与文化",
      "level": "入门",
      "lesson_no": 52,
      "title": "氮气冷萃：气泡怎样让口感变滑",
      "summary": "氮气冷萃就是把冷萃液在压力下充入氮气，再从一个很窄的出口打出来，杯里翻起一层细密的泡沫。氮气几乎不溶于水，也不变成酸，所以它只改口感（更滑、更像奶油），不改萃取。你想要的「丝滑饱满」，在店里可以靠气泡借来；在家里，还得靠萃取和粉水比。",
      "body": "**先说它是什么。** 氮气冷萃（nitro cold brew）= 先做好的冷萃液 + 高压氮气。冷萃液装进桶里，充上氮气，再从一个特殊的龙头打出来。倒出来时杯里像生啤一样「翻滚」，上面盖一层细沫。咖啡本身没有被重新萃取，变化全在气泡上。\n\n**第一层：氮气几乎不溶，所以气泡小。** Lee 和 Devereux 的综述说，氮气在水里的溶解度大约只有二氧化碳的 1/50。溶进去的气体少，气泡长大时能「喂」它的气体就少，所以泡沫很细。细泡沫贴着舌头，就是那种像奶油一样的滑；也正因为溶得少，泡沫比汽水那层沫撑得久得多。\n\n**第二层：它不会自己起泡，必须「逼」出来。** 同一篇综述说，含氮饮料不会像汽水那样一倒就起泡。生啤是靠高压把酒液挤过一个很窄的孔，罐装靠 widget（罐里的小气球）喷出一股湍流，打出上亿个气泡核。氮气冷萃的龙头用的是同一个原理。所以家里用奶油枪或摇一摇，做不出同样的泡沫结构。\n\n**第三层：为什么喝起来「更甜、更不苦」。** 二氧化碳溶在水里会变成碳酸，带来刺刺的酸感；氮气不会（Angeloni 等 2020；Lee 和 Devereux）。所以氮气不给杯子加酸。SCA 网站上一篇合作方文章说得更直白：氮气冷萃的「甜和奶油感更多是一种感觉，而不是味道」，来自舌头上成千上万的细小气泡；氮气纯度不够、混进氧气，气泡会变大，这种感觉就没了。注意：这篇是设备厂商写的，只当参考。\n\n**第四层：泡沫也有代价。** Angeloni 等 2020 年比较了六种气体做的咖啡泡沫：氮气做出的泡沫最持久、最紧实，但这层泡沫也像一个盖子，会挡住一部分香气物质往外跑。再看 Claassen 等 2021 年的消费者排序：约 60 个普通人，冷萃和氮气冷萃的平均排名一样，都是 2.7，统计上没有差别。也就是说，气泡改的是口感和视觉，不是让咖啡「变好喝」的魔法。\n\n**落到你的杯子上。** 你一直追的「丝滑饱满」，在手冲里来自萃取出来的溶解物和浓度；氮气冷萃是在杯外加一层「质感外挂」。这两件事分开看：家里继续用研磨、水温和冰水比去调醇厚度；在店里看到 nitro，就当一次口感对照实验。",
      "takeaways": [
        "氮气在水里的溶解度约为二氧化碳的 1/50：溶得少，气泡就细，细泡沫贴着舌头就是「奶油感」，而且撑得久（Lee & Devereux）。",
        "氮气不变成碳酸，不给杯子加酸；「更甜、更柔」主要是舌头上微小气泡带来的感觉，不是多萃出了糖（Angeloni 2020；SCA 合作方文章）。",
        "代价和边界：泡沫会挡住一部分香气；普通消费者盲排时，冷萃和氮气冷萃没有差别（Angeloni 2020；Claassen 2021）。在家调醇厚度，还是靠萃取。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯，配方和前两天定的一样（还没冲）：S3 5.9 / 30 g 粉 / 壶里 120 g 冰 / 95 °C 热水共 230 g，注水表见“冲煮日记”。早上喝，刷牙后至少等 30 分钟。\n2. 小观察（1 分钟）：晃匀倒进杯子时，看表面那层沫多久散掉。对照今天的课：氮气冷萃那层细沫能撑很久，原因就是氮气溶得少、泡细。\n3. 尝的时候只想一件事：醇厚度。把它当作「没有气泡的冷杯子」，打分 1–5：1 像水，5 像全脂奶。\n4. 以后在店里看到 nitro / 氮气冷萃，点一杯不加奶的：先喝一口泡沫，再喝一口下面的咖啡，比较滑度和酸感。\n5. 语音发评分 1–5 和总时间。",
      "try_big": "1/50",
      "sources": [
        {
          "label": "Lee & Devereux (2011) Foaming in stout beers · arXiv:1105.2263（全文）",
          "url": "https://arxiv.org/abs/1105.2263",
          "reliability": "中高 · 物理学综述，讲的是氮气啤酒；溶解度约 1/50、细泡沫、需要窄孔或 widget 起泡、氮气不成酸，这些原理同样适用于氮气冷萃"
        },
        {
          "label": "Angeloni et al. (2020) Physical and Chemical Effects of Different Working Gases in Coffee Brewing · Foods 9(12):1825（全文）",
          "url": "https://www.mdpi.com/2304-8158/9/12/1825",
          "reliability": "高 · 同行评审；六种气体做咖啡泡沫，氮气泡沫最持久、最紧实，但会挡住部分香气物质；研究对象是高压气体萃取的意式（Caffè Firenze），只有一种豆"
        },
        {
          "label": "Claassen et al. (2021) Cold Brew Coffee—Pilot Studies · Foods 10(4):865（全文）",
          "url": "https://www.mdpi.com/2304-8158/10/4/865",
          "reliability": "中高 · 同行评审，但是预实验；约 60 名普通消费者排序，冷萃与氮气冷萃平均都是 2.7，无显著差别"
        },
        {
          "label": "SCA News · The Importance of Food-Grade Nitrogen In Delivering A Perfect Pour（合作方稿件）",
          "url": "https://sca.coffee/sca-news/news-from-our-partners/the-importance-of-food-grade-nitrogen-in-delivering-a-perfect-pour-dblf6",
          "reliability": "中 · 作者是氮气设备公司的市场总监，有商业立场；只用它对「感觉而非味道」和纯度影响气泡大小的描述"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. On a cafe counter stands a small chrome nitro coffee tap with a cheerful face, pouring dark cold brew into a tall clear glass; inside the glass a cascade of tiny bubbles swirls downward along the sides like a gentle waterfall, settling into a thick creamy tan foam head. The glass has a delighted, proud face. Beside it, a regular glass of sparkling soda with big coarse bubbles looks fizzy and jittery, and a small gray nitrogen cylinder with a calm, sleepy face leans nearby. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：吧台上一只笑眯眯的不锈钢氮气龙头，往高玻璃杯里倒冷萃，杯里细小的气泡往下翻滚，顶上一层奶油色细沫，杯子一脸得意；旁边一杯汽水冒着大气泡，也在笑；右边一只灰色氮气瓶眯着眼，很淡定。",
      "bubbles": [
        {
          "text": "同样是冷萃，\n为什么它更滑？",
          "x": 3,
          "y": 8,
          "tail": "left"
        },
        {
          "text": "氮气几乎不溶，\n只剩**细小的泡**",
          "x": 30,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "气泡越细，口感越滑",
        "steps": [
          {
            "label": "大泡 · 汽水（CO₂）",
            "color": "#D9A441"
          },
          {
            "label": "无泡 · 冰冲",
            "color": "#7A4A2E"
          },
          {
            "label": "细泡 · 氮气冷萃",
            "color": "#C9B28A"
          }
        ]
      },
      "image": "images/2026-11-25.png",
      "tag": ""
    },
    {
      "date": "2026-11-26",
      "code": "MA3",
      "branch": "器具维护",
      "level": "入门",
      "lesson_no": 53,
      "title": "冷萃怎么存才安全",
      "summary": "冷萃整个过程不经过热水，没有「烫一遍」这道杀菌步骤，所以它安全靠的是三样东西：冷、咖啡液本身不适合细菌长，以及干净的容器。在 4 °C 冰箱里，实验室冷萃 42 天都没长出细菌，先坏掉的是味道；真正危险的组合是「密封 + 放在室温」。",
      "body": "**先说为什么冷萃要单独讲存放。** 热手冲的水是 93–95 °C，粉一碰到水，表面的大部分微生物就被烫掉了。冷萃没有这一步：BioFoodTech（加拿大爱德华王子岛的食品技术中心）的冷萃说明页直接说，冷萃因为没有加热步骤、又常在冰箱里放很久，风险比热咖啡高。\n\n**第一层：咖啡液本身是一道「栅栏」。** Clemson 大学 Lopane 等人（2024）在 4 °C 下做冷萃，装瓶后放 4 °C 冷藏，第 0、7、14、21、28、42 天取样：所有样品的总菌数和嗜冷菌数都低于 25 CFU/mL，也就是一直没测出细菌生长。作者给的解释是多重栅栏一起起作用：营养很少、pH 偏低（4.27–5.92）、再加上绿原酸、咖啡酸、咖啡因这些本身有抑菌作用的成分。冷，是最后也是最关键的一道。\n\n**第二层：为什么「密封 + 室温」最危险。** 美国 FDA 的法规（21 CFR 113.3）把 pH 高于 4.6、水分活度高于 0.85 的食品叫「低酸食品」。上面那项研究里冷萃 pH 的上限 5.92 明显高于 4.6，所以很多冷萃按法规就落在低酸这一类。BioFoodTech 说，装进密封瓶罐的冷萃要冷藏，原因就是它算低酸罐装食品，有肉毒梭菌的风险；而这个风险针对的正是「密封 + pH > 4.6 + 水分活度 > 0.85」的食品。控制办法只有三种：冷藏（< 4 °C）、冷冻，或者像罐头那样做商业灭菌。把 pH 调低当然也行，但咖啡会变酸、不好喝。所以对你来说，最该避免的是：冷萃装进拧紧的瓶子，在台面上放着。\n\n**第三层：在冰箱里，先坏的是味道，不是安全。** Lopane 等人的结论是：冷藏咖啡的保质期被限制住的是风味变差，而不是微生物。存放期间绿原酸（5-CQA）明显下降，作者推测它在低温下慢慢水解成奎宁酸和咖啡酸；奎宁酸在别的研究里和陈咖啡「越放越酸」有关（这一条作者自己也说没有证实）。好消息是：冷萃的风味比热萃稳定，第 42 天时「酸、发酵、酒味、过熟」这类缺陷分明显更低。这和你的口味正好有关：放久的冷萃会往「偏酸、发酵」那边走。\n\n**第四层：商业产品的数字怎么看。** Stumptown 的冷萃瓶罐冷藏保质期写的是 180 天，但那是工厂条件下装瓶的；一旦开封，即饮瓶建议 2–3 天喝完，浓缩液瓶和店里灌的大瓶建议 10–14 天。\n\n**落到你家里（以下是推论，不是实验结论）。** 实验室样品是干净器具、全程 4 °C；你家里的瓶子、手和冰箱门一开一关都不一样，所以别把「42 天」当成家里的标准。实用的做法是：在冰箱里泡，不在台面泡；用洗净、烫过的玻璃瓶；奶和糖喝的时候按杯加，不要加进整瓶（BioFoodTech 提到没有巴氏杀菌时还有细菌、酵母、霉菌的风险，多加营养只会让它们更好过）；为了味道，一周内喝完最稳妥。",
      "takeaways": [
        "冷萃没有热水「烫一遍」，安全靠多重栅栏：营养少、pH 偏低、咖啡里自带的抑菌成分，再加上冷。4 °C 下实验室冷萃 42 天没测出细菌生长（Lopane 2024）。",
        "pH > 4.6、水分活度 > 0.85 就是法规上的「低酸食品」（21 CFR 113.3）；密封瓶罐里的低酸冷萃有肉毒梭菌风险，控制办法是冷藏 < 4 °C、冷冻或商业灭菌（BioFoodTech）。所以最危险的是「拧紧的瓶子放室温」。",
        "在冰箱里，先坏的是味道：绿原酸下降，风味往偏酸、发酵走（Lopane 2024）。家里按杯加奶加糖，一周内喝完最稳妥（推论）。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯，配方还是 11/22 定的那套（还没冲）：S3 5.9 / 30 g 粉 / 壶里 120 g 冰 / 95 °C 热水共 230 g，注水表见“冲煮日记”。刷牙后至少等 30 分钟再喝。\n2. 预告：11/28 的课是 Giant Steps「冰冲 vs 冷萃」对照实验。冷萃要提前泡上 12–24 小时，所以最晚 11/27 晚上就要开泡。明天的推送会附上冷萃配方。\n3. 现在先准备一个能拧紧的玻璃瓶：洗干净，用开水烫一遍，晾干。泡的时候直接放冰箱，不放台面。\n4. 冷萃泡好后，瓶身贴一张小纸写上日期；奶和糖喝的时候按杯加。\n5. 语音发 Devoción 第 2 杯的评分 1–5 和总时间。",
      "try_big": "4 °C",
      "sources": [
        {
          "label": "Lopane, McGregor & Rieck (2024) An investigation of the shelf life of cold brew coffee… · Food Science & Nutrition（PMC10867521，全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10867521/",
          "reliability": "高 · 同行评审；4 °C 冷萃装瓶冷藏 42 天，菌数始终 < 25 CFU/mL，保质期受风味变差限制；实验室条件，只用了一种豆和一种做法"
        },
        {
          "label": "eCFR · 21 CFR 113.3 Definitions（低酸食品、商业灭菌的定义）",
          "url": "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-113/subpart-A/section-113.3",
          "reliability": "高 · 美国联邦法规原文；只用它的定义：pH > 4.6 且水分活度 > 0.85 为低酸食品"
        },
        {
          "label": "BioFoodTech · Cold Brew Coffee Fact Sheet（PDF）",
          "url": "https://biofoodtechpei.ca/wp-content/uploads/2024/04/Cold-Brew-Coffee-Fact-Sheet.pdf",
          "reliability": "中高 · 加拿大食品技术中心写给加工商的说明页；讲肉毒梭菌风险和三种控制办法，面向商业装瓶，不是家庭实验"
        },
        {
          "label": "Stumptown Support · How long does pre-packaged Cold Brew stay fresh?",
          "url": "https://support.stumptowncoffee.com/hc/en-us/articles/5712505399821-How-long-does-pre-packaged-Cold-Brew-stay-fresh",
          "reliability": "中 · 烘焙商官方客服页，针对它自己工厂装瓶的产品；只用开封后建议天数"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. Inside an open refrigerator glowing with cool light, a clean glass jar of dark cold brew coffee with a calm, content face sits on a shelf, a small round thermometer friend beside it smiling. Outside the fridge on a warm kitchen counter, a tightly sealed mason jar of cold brew looks nervous and sweaty, with tiny cartoon germ creatures peeking curiously around it, and a little milk carton looking guilty. A calendar page leans on the fridge door. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：左边打开的冰箱里，一瓶冷萃玻璃瓶一脸安心，旁边一只圆圆的温度计在笑，冰箱门上挂着一页日历；右边暖色的台面上，一只拧紧的密封罐冷萃紧张得冒汗，几只小细菌围过来探头，旁边一盒牛奶一脸心虚。",
      "bubbles": [
        {
          "text": "冷萃没被烫过，\n放哪儿才安全？",
          "x": 3,
          "y": 8,
          "tail": "left"
        },
        {
          "text": "放冰箱 **4 °C**，\n别拧紧放台面",
          "x": 30,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "越冷越干净，越安全",
        "steps": [
          {
            "label": "冰箱 4 °C · 干净瓶",
            "color": "#7A8F5C"
          },
          {
            "label": "冰箱里放太久 · 风味先坏",
            "color": "#C9B28A"
          },
          {
            "label": "拧紧放室温 · 风险最高",
            "color": "#8C3B2A"
          }
        ]
      },
      "image": "images/2026-11-26.png",
      "tag": ""
    },
    {
      "date": "2026-11-27",
      "code": "OR5",
      "branch": "产区",
      "level": "进阶",
      "lesson_no": 54,
      "title": "什么豆子适合冰冲和冷萃",
      "summary": "想要低酸，先挑烘焙度，再挑冲法。同一支哥伦比亚豆，从浅烘到深烘，冷萃的可滴定酸从 4.66 降到 1.53；而同样是深烘，热冲换成冷萃只从 2.06 降到 1.53（Rao 2020）。所以深烘的 Giant Steps 适合拿去冷萃做对照，花香、焦糖调的 Devoción 更适合冰冲，用热水把香气和甜先萃出来再急冷。",
      "body": "**先分清两种「冷」。** 冰冲是热水萃取、马上冰镇：萃出来的东西和热手冲基本一样，只是喝的时候是冷的。冷萃是全程冷水、泡十几个小时：冷水本身就少萃一部分东西。所以选豆的问题其实是两个：这支豆的酸和香气从哪来；这种冲法会把哪些留下、哪些丢掉。\n\n**第一层：烘焙度管酸的大头。** Rao、Fuller 和 Grim（2020，Foods）用同一支哥伦比亚阿拉比卡，烘成浅、中、深三档，各做热冲和冷萃。冷萃的总可滴定酸（TTA）从浅烘 4.66 降到中烘 3.15，再降到深烘 1.53；pH 从 5.00 升到 5.75。同样是深烘，热冲和冷萃的 TTA 是 2.06 对 1.53。作者的结论是：烘焙对最终酸度的影响，比水温更大。原因在豆子里：柠檬酸、苹果酸这些生豆里的酸，在烘焙中会分解，烘得越深剩得越少。\n\n**第二层：冷萃确实更「少酸」，但少的是哪种酸。** Rao 和 Fuller（2018，Scientific Reports）用六个产地的浅烘豆做对照：冷萃和热冲的 pH 差不多（4.85–5.13），但热冲的可滴定酸更高。也就是说，冷萃少的主要不是「氢离子浓度」，而是热水能多萃出来的那部分没电离的酸。这和 EX7 讲的一致：舌头尝到的酸，跟可滴定酸更相关。\n\n**第三层：冷萃也会少萃「烘焙味」。** 同一篇 2020 年的研究里，代表褐色化合物的 420 nm 吸光度，冷萃明显低于热冲，而且烘得越深差距越大：深烘热冲 0.777，冷萃只有 0.422。焦糖化、美拉德反应带来的颜色和一部分烘焙风味，冷水萃得少。**推论（未经实验证实）：** 10/2 那杯 Giant Steps 偶尔有「过度烘焙的味道」，冷萃可能把这一面压下去，只留下醇厚度和巧克力感。明天的对照实验就是来验证这一条。\n\n**第四层：烘焙商怎么配。** Stumptown 的冷萃负责人给的建议是：喜欢果味、黑着喝，用非洲豆；喜欢柔和的巧克力调、要加奶加糖，用中美洲的柔和豆；平衡的拼配两种喝法都行。这是烘焙商的经验，不是实验，但和上面的化学方向一致：冷萃会把豆子往「更圆、更暗」推，本来就亮的豆子留得住果味，本来就暗的豆子会更柔。\n\n**落到你的两袋豆。** Giant Steps 是深烘拼配，酸本来就少，冷萃会再压一点酸和烘焙味：适合做冷萃，也是明天对照实验的主角。Devoción House Blend Honey 是水洗哥伦比亚，海拔 1,600–1,900 m，风味词是蜂蜜、橙花、焦糖：它的好处在香气和甜，冷水萃得少，所以先用冰冲；11/21 那杯「清新的酸」，一部分是这支豆本身的酸质，不全是萃取问题。",
      "takeaways": [
        "想低酸，先挑烘焙度：同一支豆，冷萃的可滴定酸浅烘 4.66 → 深烘 1.53；同为深烘，热冲换冷萃只是 2.06 → 1.53。烘焙比水温管得多（Rao 2020）。",
        "冷萃 pH 和热冲差不多，少的是热水才萃得出来的可滴定酸（Rao 2018）；它也少萃褐色化合物，深烘时差距最大（420 nm：0.777 对 0.422）。",
        "你的配法：深烘 Giant Steps → 冷萃（明天验证能不能压掉烘焙味）；花香焦糖调的 Devoción → 冰冲，用热水把香气和甜先萃出来。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯，配方不变（11/22 定的，还没冲）：S3 5.9 / 30 g 粉 / 壶里 120 g 冰 / 95 °C 热水共 230 g，注水表见“冲煮日记”。刷牙后至少等 30 分钟再喝。\n2. 喝的时候只答一个问题：这杯的酸，是像橙子那种圆的酸质，还是皱眉的偏酸？前者是豆子本身，后者才是萃取不足。\n3. **今天 16:00–18:00 开泡 Giant Steps 冷萃**（给明天的 EX8 对照实验）：50 g 粉 + 265 g 冷的过滤水（粉水比 1:5.3，照 Stumptown 浓缩液比例缩小）。研磨要明显比 5.9 粗，接近法压壶、像粗海盐；S3 没有可靠的刻度对照，先目测，记下你最后用的刻度。\n4. 粉倒进烫过、晾干的玻璃瓶，加水，轻轻摇匀让粉全湿，盖好**直接放冰箱**。\n5. 明早泡满约 16 小时（Stumptown 建议 14–18 小时，别超过 20–24 小时）后用 Blue Bottle 滤纸过滤。喝时 1:1 兑水。\n6. 明天对照还要一杯 Giant Steps 冰冲 30 g，所以今天先看袋里够不够 80 g。",
      "try_big": "1:5.3",
      "sources": [
        {
          "label": "Rao, Fuller & Grim (2020) Physiochemical Characteristics of Hot and Cold Brew Coffee Chemistry: The Effects of Roast Level and Brewing Temperature on Compound Extraction · Foods（PMC7404565，全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7404565/",
          "reliability": "高 · 同行评审；同一支哥伦比亚豆三档烘焙 × 热冲 / 冷萃，给出 pH、TTA、420 nm 吸光度；只有一个产地"
        },
        {
          "label": "Rao & Fuller (2018) Acidity and Antioxidant Activity of Cold Brew Coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-018-34392-w",
          "reliability": "高 · 同行评审；六个产地浅烘豆，冷萃与热冲 pH 相近、热冲可滴定酸更高；只测了浅烘"
        },
        {
          "label": "Stumptown · Homemade Cold Brew FAQs With Our Head Brewer (2026-04-27)",
          "url": "https://www.stumptowncoffee.com/blogs/news/cold-brewing-faqs",
          "reliability": "中 · 烘焙商官方经验：选豆建议、12 oz : 64 oz 浓缩液比例、14–18 小时、1:1 兑水；不是实验数据"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. A friendly comparison scene on a wooden kitchen table: on the left, a dark-roast coffee bag with a sleepy, relaxed smile next to a tall glass jar of cold brew steeping with coarse grounds, a tiny moon and stars floating above it to suggest overnight steeping; on the right, a lighter coffee bag decorated with little orange blossoms and a honey dipper, beside a pour-over dripper dripping hot coffee onto a carafe full of ice cubes, the ice cubes cheerful. Between them a small set of balance scales with a coffee bean on each pan, gently tilting. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌左边，一袋深烘豆一脸慵懒地笑，旁边的玻璃罐里泡着冷萃，上方飘着月亮和星星表示过夜；右边，一袋印着橙花的浅色豆子笑眯眯的，旁边滤杯正往装满冰块的分享壶里滴热咖啡，冰块也在笑，脚边一根蜂蜜棒；中间一架小天平两边各放一颗咖啡豆。",
      "bubbles": [
        {
          "text": "冰冲和冷萃，\n该用哪袋豆？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "先看烘焙度：\n深烘 → **冷萃**",
          "x": 36,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "同一支豆，冷萃的可滴定酸（Rao 2020）",
        "steps": [
          {
            "label": "浅烘 4.66",
            "color": "#D9BE55"
          },
          {
            "label": "中烘 3.15",
            "color": "#9CAF94"
          },
          {
            "label": "深烘 1.53",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-11-27.png",
      "tag": ""
    },
    {
      "date": "2026-11-28",
      "code": "EX8",
      "branch": "萃取原理",
      "level": "深入",
      "lesson_no": 55,
      "title": "Giant Steps：冰冲 vs 冷萃对照实验",
      "summary": "同一袋 Giant Steps，一杯冰冲、一杯冷萃，并排喝。要让差别只来自「热水还是冷水萃」，得先把另外两件事拉平：喝的温度和浓度（TDS）。UC Davis 就是这样做的：浓度统一到 2%、都冰着喝，结果热萃更苦、更酸、更有橡胶味，冷萃更有花香，但差别比烘焙度和产地带来的小。",
      "body": "**先想清楚在比什么。** 「冷萃更甜、更低酸」是常见说法，但日常的比较几乎都混了别的变量。UC Davis 的 Batali 团队（2022，Foods）点出两个：一是水温改变萃取速度，冷萃和热萃的浓度往往不一样；二是喝的温度本身就改变味觉。Steen 等（2017，Food Chemistry）发现，31–44 °C 喝时「酸」「甜」更突出，50–62 °C 时「苦」「烘焙味」和整体强度更高。所以一杯冰的、一杯热的去比，比的主要是温度，不是冲法。\n\n**UC Davis 怎么拉平。** 三支生豆 × 浅中深三档烘焙 × 4 °C、22 °C、92 °C 三种水温，全部浸泡到浓度不再上升（4 °C 要 36 小时），再统一兑到 TDS 2%，全部冰到 4 °C 喝，14 位受训品鉴员每杯评三次。结论：热萃更苦、更酸、更有橡胶味；冷萃更有花香；4 °C 和 22 °C 冷萃尝不出差别。深烘时冷萃还多一点「木质」味。但作者自己强调，这些差别**明显小于**烘焙度和产地造成的差别。\n\n**为什么浓度一定要对齐。** 同一团队 2020 年在 Scientific Reports 的研究里，把滴滤的浓度和萃取率固定住，87、90、93 °C 三种水温喝起来几乎没区别；真正左右风味的是浓度和萃取率。换句话说，如果你的冷萃兑得太淡，「更柔和、更不酸」很可能只是「更淡」。\n\n**落到你今天的两杯（估算，未测 TDS）。** 冰冲 30 g 粉、210 g 热水、140 g 冰，按萃取率约 20% 算，成品浓度约 2.0%。冷萃 50 g 粉泡 265 g 水，按萃取率 15–19% 算，原液约 2.8–3.5%（UC Davis 同样 1:5 泡满 36 小时是 3.76%，可作上限参照）。照昨天说的 1:1 兑水，只剩约 1.4–1.75%，比冰冲淡。所以今天主杯改成 **1:0.5**（100 g 原液 + 50 g 水），估算约 2.0%，和冰冲对齐；想看看「淡」本身的影响，再加一杯 1:1 作第三杯。\n\n**事先写下预测，再去喝。** 按文献：冷萃那杯应该少一点苦和偏酸，多一点花香；深烘可能带点木质感；Rao 2020 测到深烘冷萃的褐色化合物只有热冲的约一半，所以 10/2 那种「过度烘焙味」应该更少。但也要准备好另一种结果：两杯几乎分不出来。那同样是答案，说明对这袋深烘拼配，冲法没有烘焙度重要。",
      "takeaways": [
        "公平对比要拉平两件事：喝的温度（都冰着、同样的冰）和浓度。不拉平，比出来的是温度和浓淡，不是冲法（Batali 2022；Steen 2017）。",
        "拉平之后，热萃更苦、更酸、有橡胶味，冷萃更有花香；深烘冷萃多一点木质味。但差别小于烘焙度和产地（Batali 2022）。",
        "冷萃原液按估算约 2.8–3.5%，1:1 兑水会比冰冲淡。今天主杯兑 1:0.5，先盲测「分不分得出」，再问「喜欢哪杯」。"
      ],
      "try_today": "1. 先确认昨晚开泡了没有。泡了：泡满约 16 小时（最多 20–24 小时）就用 Blue Bottle 滤纸过滤，原液放回冰箱。没泡：今天早上照 OR5 的配方开泡（50 g 粉 + 265 g 冷的过滤水，冰箱），对照实验挪到明早。\n2. 冲一杯 Giant Steps 冰冲当对照，配方完全不改：S3 6.3 / 30 g 粉 / 壶里 140 g 冰 / 93 °C 热水共 210 g，注水表见“冲煮日记”。\n3. 兑冷萃：100 g 原液 + 50 g 冷水（1:0.5）。想多看一个变量，再兑一杯 1:1 作第三杯。\n4. 两个一样的杯子，各放同样数量的冰块，倒入约同样的量，等 3 分钟让温度一致。杯底贴纸写 A / B，闭眼把杯子换几次位置。\n5. 先盲喝：每杯小口，中间喝口水。先答「分得出吗」，再写酸感、醇厚度、苦、香气（可用 TA9 五格），最后评分 1–5。看完杯底再揭晓。\n6. 刷牙后至少等 30 分钟再喝。结果语音发我，我记进 Coffee Log。",
      "try_big": "1:0.5",
      "sources": [
        {
          "label": "Batali et al. (2022) Sensory Analysis of Full Immersion Coffee: Cold Brew Is More Floral, and Less Bitter, Sour, and Rubbery Than Hot Brew · Foods 11(16):2440",
          "url": "https://www.mdpi.com/2304-8158/11/16/2440",
          "reliability": "高 · 同行评审；3×3×3 析因设计，统一 TDS 2%、统一 4 °C 饮用，14 位受训品鉴员；全浸泡，不是滴滤冰冲"
        },
        {
          "label": "SCA News · Cold vs. Iced: Using Sensory Analysis to Test the Claim that Cold Brew is Sweeter and Less Acidic（Batali 撰文）",
          "url": "https://sca.coffee/sca-news/cold-vs-iced-using-sensory-analysis-to-test-the-claim-that-cold-brew-is-sweeter-and-less-acidic-73yf5",
          "reliability": "中高 · 第一作者给协会写的解读，有平衡 TDS、萃取率、深烘「木质」等细节；非同行评审"
        },
        {
          "label": "Batali et al. (2020) Brew temperature, at fixed brew strength and extraction, has little impact on the sensory profile of drip brew coffee · Scientific Reports",
          "url": "https://www.nature.com/articles/s41598-020-73341-4",
          "reliability": "高 · 同行评审；滴滤 87/90/93 °C，固定 TDS 和萃取率后水温几乎无感官影响；温度范围窄，不含冷萃"
        },
        {
          "label": "Steen et al. (2017) Influence of serving temperature on flavour perception and release of Bourbon Caturra coffee · Food Chemistry 219:61–68（摘要页）",
          "url": "https://researchprofiles.ku.dk/en/publications/influence-of-serving-temperature-on-flavour-perception-and-releas",
          "reliability": "中高 · 同行评审，但今天只读到摘要；单一豆种，31–62 °C，不含冰饮温度"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style, ink linework, soft sage green and cream washes, paper texture close to #F4EEE1, 16:9 landscape. A playful home taste-test scene on a wooden kitchen table: two identical clear glasses of iced coffee with the same amount of ice cubes stand side by side, each sitting on a small folded paper card turned face-down to hide which is which. Behind the left glass, a pour-over dripper and a gooseneck kettle with a cheerful steaming face; behind the right glass, a tall glass jar of cold brew with a sleepy face and a tiny moon above it. In front, a cute coffee bean character wearing a little blindfold, holding a spoon and a pencil, with a small notebook open beside it. A thermometer and a small measuring cup of water stand nearby, looking attentive. Gentle humor, objects with expressions. Leave top-left and top-center empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌上两只一模一样的冰咖啡杯并排放着，杯下各压一张翻面的小卡片；左杯后面是滤杯和冒着热气、笑眯眯的手冲壶，右杯后面是一罐冷萃，罐子一脸困倦，头顶一弯小月亮；前面一颗咖啡豆缠着布条、拿着小勺，脚边摊开一本笔记本；旁边温度计和一小杯水认真地看着。",
      "bubbles": [
        {
          "text": "这两杯，\n哪杯是冷萃？",
          "x": 3,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "先拉平温度和浓度，\n再**盲喝**",
          "x": 30,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "冷萃兑水比例与估算浓度（未测 TDS）",
        "steps": [
          {
            "label": "原液 ≈2.8–3.5%",
            "color": "#5B4636"
          },
          {
            "label": "1:0.5 ≈2.0%",
            "color": "#9CAF94"
          },
          {
            "label": "1:1 ≈1.4–1.75%",
            "color": "#D9BE55"
          }
        ]
      },
      "image": "images/2026-11-28.png",
      "tag": ""
    },
    {
      "date": "2026-11-29",
      "code": "REV3",
      "branch": "复盘",
      "level": "入门",
      "lesson_no": 56,
      "title": "第三阶段复盘：冰咖啡和冷萃",
      "summary": "11 课收成一条线：冷杯子的味道由三层决定——烘焙度定酸的大头，萃取方式（热萃急冷还是冷水久泡）定萃出什么，稀释和饮用温度定你尝到多少。对低酸、丝滑饱满、柔和的口味，先选深一点的烘焙，再选冲法，最后把浓度调对。",
      "body": "**这一阶段学了什么。** 从 11/18 的 EX5「冰手冲为什么要磨细」到昨天的 EX8「冰冲 vs 冷萃对照实验」，一共 11 课。拆开看是冰冲、冷萃、冷滴、氮气、保存、选豆几条线；合起来是三层：**烘焙度 → 萃取方式 → 稀释与温度**。前一层定后一层的范围。\n\n**第一层：烘焙度，管酸的大头。** 生豆里的柠檬酸、苹果酸在烘焙中分解，烘得越深剩得越少。Rao、Fuller 和 Grim（2020）用同一支哥伦比亚豆做了对照：冷萃的可滴定酸从浅烘 4.66 降到深烘 1.53；而同样是深烘，热冲换冷萃只是 2.06 → 1.53（OR5）。所以对你的口味，第一步选豆比选冲法更重要。Giant Steps 是深烘拼配，这一层已经替你压低了酸。\n\n**第二层：萃取方式，决定萃出什么。**\n- 冰冲：热水萃取，冰只稀释、不萃取。流过粉层的只有热水（你的配方 210 g），所以要比热冲磨细（EX5）。热水约六成、冰约四成；冲完壶里还剩冰，就是冰放多了（RT3）。\n- 冷萃：冷水慢泡。前约 3 小时表面物质快速溶出，之后靠颗粒内部扩散（EX6）。冷水少萃可滴定酸和褐色化合物，所以「低酸」主要是少了热水才萃得出来的那部分酸，pH 其实差不多（EX7）。\n- 冷滴：新水不断替换变浓的水，萃得比浸泡多，更苦、更焙烤（PO3）。按你的口味，浸泡式冷萃更对路。\n\n**第三层：稀释和温度，决定你尝到多少。** 兑水只摊薄已经萃出来的东西，不改酸、苦、甜的比例（RT4）。降温时甜退得最清楚，酸相对更显（TA10）。所以「冷萃更柔」常常混着两件事：更淡、更冰。Batali 等（2022）把浓度统一到 2%、都冰到 4 °C 再喝：热萃确实更苦、更酸、更有橡胶味，冷萃更有花香，但效果和产地、烘焙度有很强的交互（EX8）。氮气的「丝滑」来自细小气泡，不是多萃出了糖（IN3）。\n\n**一条安全线。** 冷萃没有热水「烫一遍」，靠冷藏 4 °C 守住；拧紧的瓶子放室温最危险。在冰箱里，先变差的是味道（MA3）。\n\n**对你的意思。** 想要冷的、低酸、丝滑饱满、柔和：先选中深到深烘；要香气和甜，用冰冲（热水先把它们萃出来）；要更圆、更暗、更少烘焙刺激，用浸泡式冷萃，再把兑水调到和冰冲差不多浓。Giant Steps 的对照实验结果还没记进 Coffee Log：喝过的话发我结果，就是这一阶段的答案。",
      "takeaways": [
        "三层顺序：烘焙度管酸的大头（同为深烘，热冲换冷萃只是 2.06 → 1.53），萃取方式管萃出什么，稀释和温度管你尝到多少（Rao 2020）。",
        "冰冲 = 热萃 + 急冷：冰只稀释，所以磨细、热水约六成；冷萃 = 冷水慢泡：少萃可滴定酸和褐色化合物，pH 差不多。",
        "比较冷杯子前先拉平浓度和温度：拉平后热萃更苦、更酸，冷萃更有花香，但效果随产地和烘焙度变化（Batali 2022）。"
      ],
      "try_today": "1. 早上冲或喝，下午不喝。对照实验还没做的话，今天做（冷萃泡满约 16 小时就过滤，主杯 100 g 原液 + 50 g 冷水）。剩下的冷萃密封冷藏，一周内喝完。\n2. 冰冲用基准配方：S3 刻度 6.3 / 粉重 30 g / 分享壶里 140 g 冰 / 93 °C 热水共 210 g。先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 120 g，然后等。\n   - 1:10–1:40 第 3 段：注到 170 g，然后等。\n   - 1:40 起第 4 段：注到 210 g，等滴滤结束，记下总时间，摇匀。\n3. 用三句话收束：冰手冲的本质、冷萃的本质、这袋 Giant Steps 更适合哪一种。\n4. 语音发我：评分 1–5、对照实验结果（分不分得出、喜欢哪杯），以及你还想再学的一个问题。",
      "try_big": "3 层",
      "sources": [
        {
          "label": "Rao, Fuller & Grim (2020) Physiochemical Characteristics of Hot and Cold Brew Coffee Chemistry · Foods（PMC7404565，全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7404565/",
          "reliability": "高 · 同行评审；今天复核了可滴定酸 4.66 / 1.53 / 2.06 和 420 nm 吸光度 0.777 / 0.422；只有一个产地"
        },
        {
          "label": "Batali et al. (2022) Sensory Analysis of Full Immersion Coffee: Cold Brew Is More Floral, and Less Bitter, Sour, and Rubbery Than Hot Brew · Foods 11(16):2440",
          "url": "https://www.mdpi.com/2304-8158/11/16/2440",
          "reliability": "高 · 同行评审；今天复核了摘要：统一 TDS 2%、4 °C 饮用，3 产地 × 3 烘焙 × 3 水温；全浸泡，不是滴滤冰冲"
        },
        {
          "label": "本阶段各课（EX5–EX8、RT3、RT4、TA10、PO3、IN3、MA3、OR5）",
          "url": "",
          "reliability": "复盘 · 各条结论的原始来源见对应课程卡片，今天没有新增引用"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper #F4EEE1, 16:9 landscape. On a wooden kitchen table, a small cheerful coffee bean character wearing a tiny backpack walks along a dotted winding path past three little stations, looking back proudly at a trail of small footprints: first station, a small coffee roaster drum with a few dark beans tumbling out; second station, side by side, a pour-over dripper dripping hot coffee onto a carafe full of smiling ice cubes and a tall glass jar of cold brew steeping with a tiny moon and stars above it; third station, two identical glasses of iced coffee on coasters with a little blindfold draped between them and a small pitcher of water for dilution. Gentle humor, objects with friendly expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌上一颗背着小背包的咖啡豆沿着虚线小路往前走，身后留下一串脚印；路边依次是一台冒出咖啡豆的小烘焙机、一个往装满冰块的分享壶里滴咖啡的滤杯、一只头顶飘着月亮和星星的冷萃玻璃罐，最后是两杯系着眼罩的冰咖啡；左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "11 课冷咖啡，\n到底学了啥？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "烘焙 → 萃取 → 稀释\n**三层一条线**",
          "x": 36,
          "y": 5,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "冷杯子的味道由谁决定",
        "steps": [
          {
            "label": "烘焙度 · 酸的大头",
            "color": "#5B4636"
          },
          {
            "label": "萃取方式 · 萃出什么",
            "color": "#9CAF94"
          },
          {
            "label": "稀释与温度 · 尝到多少",
            "color": "#C4D3B5"
          }
        ]
      },
      "image": "images/2026-11-29.png",
      "tag": ""
    },
    {
      "date": "2026-11-30",
      "code": "FD2",
      "branch": "滤杯与滤纸",
      "level": "进阶",
      "lesson_no": 57,
      "title": "醇厚度从哪来：滤纸挡住了什么",
      "summary": "醇厚度是嘴里的触觉，分两层：厚不厚（重量）和滑不滑（质地）。它来自溶解物的浓度、多糖和蛋白质这类大分子、油脂和悬浮的细粉。手冲的滤纸把油脂和细粉挡在外面，所以在你这套 Blue Bottle 滤杯上，「丝滑饱满」主要靠浓度和不涩，不靠油。",
      "body": "**醇厚度不是味道，是触觉。** 舌头和口腔里有感受压力、振动的感受器，再加上舌头、下巴移动时用的力，大脑据此判断这口液体有多黏、多滑。Barista Hustle 把醇厚度拆成两件事：**重量**（厚不厚）和**质地**（滑还是粗、涩）；研究也发现，专业品鉴者是分开打这两项的（Alstrup 2018，BH 转引）。口腔很敏感：黏度差 1 mPa·s、颗粒小到 5 µm 都能察觉（Tyle 1993，BH 转引）。\n\n**第一层：溶解物的浓度，管「厚不厚」。** Gloess 等（2013）比较了 9 种冲法，仪器数据和感官对照后发现：总固形物越多，质地 / 醇厚度评分越高。BH 也转引了 Frost 2020、Batali 2020：浓度（TDS）和萃取率更高的咖啡，被评为更厚、更黏。黏度本身主要和多糖、蛋白质这类大分子有关。所以对滴滤来说，最直接的醇厚度变量是浓度：粉水比和萃取。\n\n**第二层：油脂和细粉，管「滑不滑」——滤纸在这里设卡。** 油脂会包住口腔、起润滑作用，带来奶油感（Mela 1988，BH 转引）。但油脂走到杯里要过两道关：\n- **第一道是热水本身。** 一项 2017 年的研究追踪了咖啡油脂里的 cafestol：滤纸留下 12.41%，粉渣留下 87.45%，进到咖啡里只有 0.15%。作者的结论是：大部分留在粉里，因为热水本来就萃不出多少脂质。\n- **第二道是滤纸。** Gloess（2013）里，滤纸滴滤的脂肪酸含量是 9 种冲法里最低的，法压壶最高、杯壁能看到一层油膜。他们转引的 Ratnayake 数据更直观：意式约 2,260 mg/L，金属网过滤约 335 mg/L，纸滤约 13 mg/L。另一项研究比较了 6 个国家的滤纸：带微孔的滤纸放过的 cafestol 更多，滤纸孔隙和研磨粗细是决定因素。\n\n**第三层：一些小分子，管「涩」和「包裹感」。** 俄亥俄州立大学的团队把咖啡逐级分离、让品鉴组逐段尝：类黑素（烘焙中美拉德反应产生的褐色物质）和涩感有关，绿原酸反而和「包裹口腔」的感觉有关。这项研究在 BH 报道时还没正式发表，只当方向，不当结论。\n\n**对你的意思。** 你用的是纸滤，油脂这条路基本被关掉了，所以想要丝滑饱满，能动的是两件事：**浓度**（粉水比更浓、萃取别不足）和**别萃出涩**（研磨别太细、别萃取过度）。11/21 那杯 Devoción 冰冲「收尾干苦」，那个「干」是质地问题，不是不够厚。今天的配方多给 20 g 热水、少放 20 g 冰：流过粉层的水更多，萃取多一点，杯里总量不变、浓度略高。**推论（没测 TDS）：** 这一步应该让杯子更厚；如果「干」更明显，说明涩比薄更是问题，下次就调粗。",
      "takeaways": [
        "醇厚度 = 重量（厚不厚）+ 质地（滑不滑、涩不涩），两项分开感受、分开调（BH；Alstrup 2018 转引）。",
        "滴滤里，最可靠的醇厚度变量是浓度：总固形物越多，醇厚度评分越高（Gloess 2013）。",
        "油脂大部分本来就留在粉里（87%），滤纸再挡一道：纸滤约 13 mg/L，金属网约 335 mg/L（Ratnayake，Gloess 2013 转引）。纸滤杯的「滑」要靠不涩，不靠油。"
      ],
      "try_today": "1. 冰冲 Devoción 第 2 杯（11/22 定的唯一改动：冰 140 → 120 g，热水 210 → 230 g）：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n2. 刷牙后至少等 30 分钟再喝。\n3. 醇厚度两步尝：先含一口，用舌头把咖啡压在上颚上，感受「厚不厚」；咽下后舌头在上颚来回蹭一下，感受「滑还是干、涩」。两项各给 1–5。\n4. 想喝热的：沿用昨天的热冲配方（S3 6.2 / 20 g / 93 °C / 320 g），同样做第 3 步。\n5. 语音发我：总时间、评分 1–5、厚度分、质地分。",
      "try_big": "2 层触觉",
      "sources": [
        {
          "label": "Barista Hustle · Molecular Targets for Coffee Body（2021-09-18）",
          "url": "https://www.baristahustle.com/molecular-targets-for-coffee-body/",
          "reliability": "中高 · 行业教育机构，引用文献清楚；俄亥俄州立大学小分子研究报道时未发表，只当方向"
        },
        {
          "label": "Gloess et al. (2013) Comparison of nine common coffee extraction methods: instrumental and sensory analysis · Eur Food Res Technol",
          "url": "https://link.springer.com/article/10.1007/s00217-013-1917-x",
          "reliability": "高 · 同行评审全文；今天核对了「总固形物 ↔ 醇厚度」相关、纸滤脂肪酸最低，以及转引的 Ratnayake 2,260 / 335 / 13 mg/L"
        },
        {
          "label": "Is cafestol retained on the paper filter in the preparation of filter coffee?（2017，PubMed 28873752）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28873752/",
          "reliability": "高 · 同行评审；只读了摘要：滤纸 12.41% / 粉渣 87.45% / 咖啡 0.15%"
        },
        {
          "label": "Physical characteristics of the paper filter and low cafestol content filter coffee brews（2018，PubMed 29735059）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/29735059/",
          "reliability": "高 · 同行评审；只读了摘要：6 国滤纸，微孔滤纸放过更多 cafestol；孔隙和研磨粗细是决定因素"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On a wooden kitchen counter, a pour-over dripper with a white paper filter acts like a friendly but strict doorman, its paper filter wrapped like an apron, gently holding back tiny round golden oil droplets with little worried faces and a few tiny dusty coffee fines specks, while clear amber coffee drips happily into a glass carafe below. Beside it, a small metal mesh filter character lounges with a relaxed grin, letting oil droplets and fines slide through into a cup that looks thick and cozy. A bag of coffee beans peeks from the side with a curious expression. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木台面上，一只系着围裙的绿色滤杯像门卫一样，手里托着一排带表情的金色小油滴，不让它们下去，下面的玻璃壶里清澈的咖啡正在滴落；旁边一个金属滤网角色躺在咖啡杯里，笑着让油和细粉流进杯子；右边一袋咖啡豆探头偷看。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "油和细粉呢？\n怎么没下来？",
          "x": 4,
          "y": 5,
          "tail": "left"
        },
        {
          "text": "纸滤只放行溶解物：\n**厚靠浓度，滑靠不涩**",
          "x": 40,
          "y": 4,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "醇厚度从哪来",
        "steps": [
          {
            "label": "溶解物浓度 · 厚不厚",
            "color": "#5B4636"
          },
          {
            "label": "油脂与细粉 · 滑不滑（滤纸设卡）",
            "color": "#9CAF94"
          },
          {
            "label": "小分子 · 涩与包裹感",
            "color": "#C4D3B5"
          }
        ]
      },
      "image": "images/2026-11-30.png",
      "tag": ""
    },
    {
      "date": "2026-12-01",
      "code": "FD3",
      "branch": "滤杯与滤纸",
      "level": "进阶",
      "lesson_no": 58,
      "title": "滤纸要不要预湿：纸味、贴壁和冰冲的坑",
      "summary": "预湿滤纸有三个目的：冲掉纸味、让滤纸贴住滤杯、预热器具。Coffee ad Astra 的测量里，白色漂白滤纸不预湿也几乎不往水里放东西（0 ppm），原色未漂白滤纸放 5 ppm，冲两三次水就基本洗掉。所以对你的冰冲，预湿真正的价值是贴壁和预热，前提是预湿水别落进装冰的分享壶。",
      "body": "**纸味到底有多少。** Coffee ad Astra 的作者 Jonathan Gagné 用蒸馏水做了个直接的测量：干滤纸放进 Hario Switch，倒 200 g 热的蒸馏水，盖上泡 3 分钟，放出来用电导率仪测溶解物（TDS）。结果：Hario 漂白滤纸（有耳、无耳）都是 0 ppm，Cafec 1 ppm，Hario 原色未漂白滤纸 5 ppm。漂白这一步本来就是为了洗掉纸里的可溶物，它做到了。\n\n**冲几次能洗干净。** 他再拿最「脏」的未漂白滤纸，每次约 50 g 水连冲四次：第 1 次 5 ppm，第 2 次 3 ppm，第 3 次 1 ppm，第 4 次（热水）还是 1 ppm。也就是说，**前两三次水就带走了大部分纸里的东西**，之后剩下的 1 ppm 他自己也怀疑人能不能尝出来。Trade Coffee 的编辑用白色（氧漂）滤纸做过品尝对比，干纸和预湿过的纸过出来的水、冲出来的咖啡，都尝不出明显差别。\n\n**那为什么还要预湿。** Gagné 写得很清楚：纸味不是唯一理由，**让滤纸贴住滤杯、预热器具**同样重要，所以他不建议你停掉漂白纸的预湿。贴壁影响流速：滤纸贴得越好，空气越难从侧面往上逃，水只能穿过粉层和纸。他测过几种滤纸的清水流速，从 Cafec 的 5.79 mL/s 到 Hario 未漂白的 15.3 mL/s，差将近 3 倍。**推论**：换一个牌子的滤纸，就等于改了一个变量，总时间会跟着变。\n\n**对你的意思。** 你的冰冲有个特殊的坑：分享壶里先放了 120 g 冰。如果直接在分享壶上预湿，热水会化掉一部分冰、多出一份没计算的水，杯子变淡、变「水」。之前的做法是干脆不预湿。今天改成：滤杯先架在马克杯上，用热水冲透滤纸，倒掉，再移到冰壶上。这样贴壁和预热都有了，冰一点不动。",
      "takeaways": [
        "漂白白纸不预湿也几乎没有纸味：200 g 热水泡 3 分钟后 0 ppm；未漂白原色纸 5 ppm，冲两三次约 50 g 的水就基本洗掉（Coffee ad Astra 2019）。",
        "预湿的另外两个目的是贴壁和预热；贴壁影响流速，不同滤纸的清水流速能差近 3 倍，所以换滤纸 = 换变量。",
        "冰冲时预湿水不能进装冰的分享壶：在马克杯上预湿、倒掉，再移到冰壶上。"
      ],
      "try_today": "1. 30 秒小实验：干滤纸放进滤杯、架在马克杯上，注约 50 g 热水。先尝这口水，再尝手冲壶里的原水。尝不出差别，说明你这款滤纸不用担心纸味；尝出纸板味，以后预湿多冲一点。\n2. 冰冲 Devoción：配方和第 2 杯一样（昨天的结果我还没收到，配方先不动）：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n3. 唯一的新做法：滤杯先架在马克杯上，用约 100 g 热水冲透滤纸，倒掉这杯水，再把滤杯移到装好冰的分享壶上，倒粉、TARE。\n4. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n5. 醇厚度两步尝（厚度 1–5、质地滑 / 干 / 涩），语音发我：总时间、评分 1–5、厚度分、质地分。",
      "try_big": "0 ppm",
      "sources": [
        {
          "label": "Coffee ad Astra · An In-Depth Analysis of Coffee Filters（Jonathan Gagné，2019-08-04）",
          "url": "https://coffeeadastra.com/2019/08/04/an-in-depth-analysis-of-coffee-filters-2/",
          "reliability": "中高 · 物理学家的个人实验，方法和数据公开透明；样本小、非同行评审。今天核对了 0 / 1 / 5 ppm、四次冲洗 5 / 3 / 1 / 1 ppm 和清水流速数据"
        },
        {
          "label": "Trade Coffee · The Counter：Should You Wet Paper Coffee Filters",
          "url": "https://www.drinktrade.com/blogs/education/is-rinsing-paper-filters-necessary",
          "reliability": "中 · 编辑个人品尝对比，不是规范盲测；只当旁证"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On a wooden kitchen counter, a flat-bottom ceramic pour-over dripper with a fresh white paper filter sits over a plain mug, and a gooseneck kettle with a cheerful face gently pours a thin stream of hot water to rinse the filter; steam curls up and the filter hugs the dripper walls snugly. A small wisp of faint brown 'papery' smell character with a tiny grumpy face drifts away out of the mug. To the right, a glass carafe filled with ice cubes that have sleepy, relieved faces waits untouched, staying cold. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木台面上，绿色手冲壶笑着往架在马克杯上的滤杯里注热水预湿滤纸，滤杯和马克杯一脸不情愿；右边玻璃分享壶里装满冰块，冰块眯着眼一脸安心，没被热水碰到。上方中间和右侧留白给气泡。",
      "bubbles": [
        {
          "text": "预湿是为了\n去纸味吗？",
          "x": 36,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "白纸几乎没纸味：\n**预湿为贴壁和预热，水别进冰壶**",
          "x": 58,
          "y": 6,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "预湿滤纸的三个目的",
        "steps": [
          {
            "label": "去纸味 · 漂白纸几乎为 0",
            "color": "#5B4636"
          },
          {
            "label": "贴壁 · 流速更稳",
            "color": "#9CAF94"
          },
          {
            "label": "预热 · 别进冰壶",
            "color": "#C4D3B5"
          }
        ]
      },
      "image": "images/2026-12-01.png",
      "tag": ""
    },
    {
      "date": "2026-12-02",
      "code": "WA3",
      "branch": "水",
      "level": "进阶",
      "lesson_no": 59,
      "title": "碱度怎样吃掉酸：冰冲的「缓冲账」",
      "summary": "杯里尝到的酸，大致等于萃出来的酸，减去水里碱度（碳酸氢根）能中和的那部分。Wellinger 还指出第二个变量：粉水比。同一种水，粉越多，每克粉分到的缓冲越少。你的冰冲是 30 g 粉配 350 g 水（230 g 热水 + 120 g 冰），按纽约平均碱度算，每克粉分到的缓冲比热冲基准少约 27%：这是冰冲更容易显酸的一条机制。",
      "body": "**酸的账怎么算。** ZHAW 的咖啡化学研究者 Marco Wellinger 在 SCA《25》杂志第 9 期里说得很直：一杯咖啡感觉到的酸，对应的是「从咖啡里萃出来的酸」减去「水的碱度」。舌头尝到的酸和可滴定酸直接相关，不是看 pH 读数。他打了个比方：pH 像温度计读数，碱度像石凳里存着的热，它决定水能扛住多少酸。在 pH 6–8、碱度高于 20 ppm 的区间里，碱度对最终酸感的影响比 pH 大几百倍。\n\n**碱度在干什么。** Coffee ad Astra 的 Jonathan Gagné 解释：碱度主要就是碳酸氢根（HCO₃⁻）的量。它会抓住咖啡酸放出的氢离子，所以叫缓冲。碱度越高，酸越被「吃掉」；但吃过头，会连芳香的酸一起盖住，杯子发平、发闷。所以 SCA 把碱度目标收得很窄，约 40 ppm as CaCO₃。\n\n**第二个变量：粉水比。** Wellinger 的重点在后半段：浓缩（粉水比约 1:2）只有手冲（约 1:15）十分之一的水去面对同样多的粉，也就只有十分之一的碱度去中和同样多的酸。同一种水，冲得越浓，缓冲越不够分。\n\n**算你的账（推论）。** 按 WA2 学过的纽约 DEP 年报平均碱度 25 mg/L as CaCO₃ 算（你家龙头的实际值没测过）：热冲基准 20 g 粉 / 320 g 水，每克粉配 16 g 水，约 0.40 mg 缓冲；冰冲 30 g 粉 / 230 g 热水 + 120 g 冰 = 350 g 水，每克粉配 11.7 g 水，约 0.29 mg。**少了约 27%。** 前提是冰块也用同样的自来水：冰化开后，里面的碳酸氢根照样进杯，算在账里。如果冰是蒸馏水或 RO 水冻的，这 120 g 就不带碳酸氢根，缓冲账还要再少一截。\n\n**对你那杯的意思。** 11/21 那杯「比较清新的酸」，可能是几件事叠在一起：水洗哥伦比亚本身的酸质（OR5 讲过），冰冲粉水比更浓、缓冲变少（今天这条），再加上当时的冰水比和刚刷完牙。今天不改水、不加任何东西，一次只改一个变量。先弄清冰块和热水是不是同一种水；不是的话，下一杯先把冰换成同源的水。Wellinger 也提到，偏高的碱度可以用来柔化某支咖啡的酸，这条路留到以后再试。",
      "takeaways": [
        "感觉到的酸 ≈ 萃出来的酸 − 水的碱度（碳酸氢根）；看碱度，不看 pH（Wellinger，SCA《25》第 9 期）。",
        "同一种水，粉水比越浓，每克粉分到的缓冲越少：你的冰冲 1:11.7 比热冲 1:16 少约 27%（推论，按纽约平均碱度 25 计）。",
        "冰也是水：冰块和热水用同一种水，缓冲账才算得清；蒸馏水 / RO 水冻的冰不带碳酸氢根。"
      ],
      "try_today": "1. 先答一个问题：你的冰块用什么水冻的（自来水、滤壶水还是瓶装水）？手冲壶里烧的又是哪种？两者不同就告诉我。\n2. 冰冲 Devoción：配方不变（第 2 杯的结果我还没收到）：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。滤纸先在马克杯上预湿、倒掉，再移到冰壶上。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 喝的时候只分辨一件事：酸是圆的酸质（像橙子），还是让人皱眉的偏酸？\n5. 语音发我：总时间、评分 1–5、冰块用的水。",
      "try_big": "−27%",
      "sources": [
        {
          "label": "SCA《25》Magazine Issue 9 · Water and Coffee Acidity: How to Adapt Your Water for Different Extraction Methods（Marco Wellinger，ZHAW）",
          "url": "https://sca.coffee/sca-news/25/issue-9/english/water-and-coffee-acidity-how-to-adapt-your-water-for-different-extraction-methods-25-magazine-issue-9-pxjby",
          "reliability": "高 · SCA 官方刊物，作者是 ZHAW 咖啡化学与感官研究者；今天核对了「酸感 = 萃出的酸 − 碱度」、浓缩与手冲粉水比差约 10 倍、pH 6–8 且碱度 > 20 ppm 时碱度影响大几百倍"
        },
        {
          "label": "Coffee ad Astra · Water for Coffee Extraction（Jonathan Gagné，2018-12-16）",
          "url": "https://coffeeadastra.com/2018/12/16/water-for-coffee-extraction/",
          "reliability": "中高 · 物理学家写的科普，引用 SCA 推荐值；今天核对了碳酸氢根的缓冲机制和约 40 ppm as CaCO₃ 的目标"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On a wooden kitchen counter, a glass carafe holds melting ice cubes and freshly dripped coffee; tiny round sour-faced acid droplet characters with puckered lips bounce around in the coffee, while small friendly bubble-shaped buffer characters (soft white round blobs with calm smiling faces, carried in from a tap-water ice cube and a gooseneck kettle) hug them and calm them down. A flat-bottom ceramic pour-over dripper sits above the carafe, and a green gooseneck kettle with a thoughtful face watches from the right. A small chalk-free balance scale on the side is drawn with one pan lightly tipped, suggesting a ledger being balanced. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：木台面上，绿色滤杯架在玻璃分享壶上，壶里是冰块和刚滴下的咖啡；几个圆滚滚的小酸滴和白色的「缓冲」小团子抱在一起，一个缓冲团子从壶边探头；右边绿色手冲壶在注水，旁边一架小天平微微倾斜，像在算账。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "冰冲为什么\n更容易显酸？",
          "x": 6,
          "y": 4,
          "tail": "right"
        },
        {
          "text": "粉多水少，缓冲不够分：\n**冰和热水用同一种水**",
          "x": 2,
          "y": 42,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "酸的账",
        "steps": [
          {
            "label": "萃出来的酸",
            "color": "#5B4636"
          },
          {
            "label": "水的碱度中和掉一部分",
            "color": "#9CAF94"
          },
          {
            "label": "剩下的 = 尝到的酸",
            "color": "#C4D3B5"
          }
        ]
      },
      "image": "images/2026-12-02.png",
      "tag": ""
    },
    {
      "date": "2026-12-03",
      "code": "RT5",
      "branch": "比例与温度",
      "level": "进阶",
      "lesson_no": 60,
      "title": "壶里 95 °C，粉层里没有 95 °C：萃取温度看的是「浆」",
      "summary": "手冲壶上的 95 °C 不是萃取温度。真正起作用的是滤杯里水和粉混在一起的「浆」（slurry）的温度：热水要先加热冷粉，再一路把热量丢给滤杯和空气，所以浆温总比壶温低一大截。冰冲的冰在分享壶里，碰不到萃取，它只管冷却已经滴下来的咖啡。",
      "body": "**壶温 ≠ 萃取温度。** Barista Hustle 说得直接：手冲里关键的温度不是壶里的水，而是滤杯里「咖啡粉 + 水」混合物，也就是浆的温度。热水是一点点加到冷粉上的，混合物又一直在向空气和滤杯散热，所以浆温总是明显低于壶温。他们引用了 Colin Runnion 的实测：96 °C 的水，闷蒸后一次长注（这是最能保温的注法），浆温的最高点仍不到 90 °C，大部分时间还更低。\n\n**热量都去哪了。** Coffee ad Astra 的 Jonathan Gagné 把账列出来：粉、滤杯和周围空气都比水冷得多，就算预热过，V60 的萃取温度也很难超过 93 °C。他拿温度计插在浆里比过不同材质，塑料滤杯明显比陶瓷、玻璃保温（Scott Rao 也推荐塑料）。第二个漏洞是注水节奏：注成很多很小的段，浆温会掉到 91 °C 以下很多，杯子更容易萃取不足、偏酸。\n\n**冰冲里的冰管不着萃取。** 你的冰在分享壶里，滤杯在上面。萃取发生在滤杯里的浆中，冰只冷却已经滴下来的咖啡。所以冰冲的温度账和热冲一样，都看浆。区别在水量（推论）：冰冲只有 230 g 热水，热冲基准是 320 g，每段注得少，浆的热容量小，更容易凉下来。你用的 Blue Bottle 滤杯是陶瓷的，本身也吸热。\n\n**温度到底改的是什么。** UC Davis 的 Batali、Ristenpart、Guinard（2020，Scientific Reports）用 87、90、93 °C 三个温度滴滤，同时调研磨和流速，把浓度（TDS）和萃取率（PE）固定住。12 位受训品鉴员盲测 31 项风味，结论是温度本身几乎没有可分辨的影响，风味主要由 TDS 和萃取率决定。也就是说：温度是推动萃取率的一个变量，不是一种单独的味道。\n\n**对你那杯的意思。** 想要低酸、丝滑、柔和，真正要瞄准的是萃取率和浓度，不是壶上的数字。温度、研磨、时间是三条路，研磨最好控制，所以我们继续用 S3 刻度来调，95 °C 先不动。今天只做两件省事的保温：预湿滤纸时让热水把陶瓷滤杯也烫透；每段注水之间不让粉层露出来。",
      "takeaways": [
        "萃取温度看浆，不看壶：96 °C 的水注下去，浆温最高也不到 90 °C（Barista Hustle 引 Runnion 实测）。",
        "冰在分享壶里，不参与萃取；冰冲热水少（230 g）、滤杯是陶瓷，浆更容易凉（推论）。",
        "在 TDS 和萃取率相同时，87–93 °C 的杯子盲测分不出来（Batali 等 2020）：温度是推萃取率的变量，调口感优先动研磨。"
      ],
      "try_today": "1. 冰冲 Devoción：配方不变（第 2 杯的结果我还没收到）：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 预湿滤纸时多冲一会儿，让约 100 g 热水把陶瓷滤杯也烫热，水倒进马克杯再倒掉，不进分享壶。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 每段之间看一眼：粉层快露出来就该注下一段了，别让它干着凉。\n5. 语音发我：总时间、评分 1–5、酸是圆的酸质还是皱眉的偏酸。",
      "try_big": "<90 °C",
      "sources": [
        {
          "label": "Barista Hustle · The Ideal Temperature for French Press（2020-11-28，含 Slurry Temperature 一节与 Colin Runnion 实测）",
          "url": "https://www.baristahustle.com/the-ideal-temperature-for-french-press/",
          "reliability": "中高 · 专业咖啡师教育机构；今天核对了「浆温总比壶温低」和 96 °C 注水浆温最高不到 90 °C"
        },
        {
          "label": "Coffee ad Astra · How to Brew Better Coffee with a V60（Jonathan Gagné，2018-11-30）§4.6 Brew temperature",
          "url": "https://coffeeadastra.com/2018/11/30/brewing-better-coffee/",
          "reliability": "中高 · 物理学家的实测与经验；今天核对了萃取温度难超 93 °C、塑料滤杯更保温、小段注水会让温度掉到 91 °C 以下"
        },
        {
          "label": "Batali, Ristenpart & Guinard（2020）Brew temperature, at fixed brew strength and extraction, has little impact on the sensory profile of drip brew coffee · Scientific Reports",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7536440/",
          "reliability": "高 · UC Davis 同行评审论文；今天核对了 87/90/93 °C、固定 TDS 与萃取率、受训品鉴员 31 项属性盲测无明显差异"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On a wooden kitchen counter, a green gooseneck kettle with a proud face pours a steaming stream into a flat-bottom ceramic pour-over dripper sitting on a glass carafe full of ice cubes. Inside the dripper, the wet coffee bed is drawn as a cozy bath where tiny coffee-ground characters sit; a small round thermometer character dipped into the coffee bed looks surprised and a little chilly, while wisps of steam escape upward and sideways from the dripper walls. The ice cubes below look calm and unbothered, clearly separated from the hot bath above. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：绿色手冲壶带着得意的表情往陶瓷滤杯里注水，滤杯里湿润的粉层像一缸热水澡，一个小圆温度计泡在里面，表情吃惊、有点冷；滤杯冒着热气，下面的玻璃分享壶里是冰块和咖啡。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "壶上明明是\n95 °C 啊？",
          "x": 6,
          "y": 4,
          "tail": "right"
        },
        {
          "text": "粉层里不到 90 °C：\n**温度看浆，不看壶**",
          "x": 2,
          "y": 42,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "热量去哪了",
        "steps": [
          {
            "label": "壶里 95 °C",
            "color": "#5B4636"
          },
          {
            "label": "加热冷粉 + 滤杯 + 空气",
            "color": "#9CAF94"
          },
          {
            "label": "浆温 < 90 °C",
            "color": "#C4D3B5"
          }
        ]
      },
      "image": "images/2026-12-03.png",
      "tag": ""
    },
    {
      "date": "2026-12-04",
      "code": "PO4",
      "branch": "注水",
      "level": "进阶",
      "lesson_no": 61,
      "title": "壶嘴离粉多高：注水高度就是搅动的力度",
      "summary": "同样的水量、同样的时间段，壶嘴抬高一点，水柱砸进粉层的力气就大一点，搅动也就多一点。搅动不够，萃取不足又不均；搅动太多，细粉被冲到滤纸上堵住孔，杯子变得又薄又涩。你 11/21 那杯「收尾干苦」，值得先从这里排查。",
      "body": "**高度就是力度。** Barista Hustle（2021）本想证明手冲时壶上下晃（他们叫 yo-yo pour）会伤害咖啡，结果发现：晃不晃不重要，重要的是平均注水高度。他们固定高度做对照：注得越高，滴滤越慢、浓度（TDS）越高，说明搅动更多。注得太低，水没力气翻动粉层，萃取偏低、而且不均；注得太高，滤纸被堵，出来的杯子单薄、发涩，还有通道效应。最合适的高度随豆子变，只能自己试。\n\n**为什么太高会堵。** 搅动会把最细的那部分粉（细粉）卷起来，再随水流带到滤纸上，把纸上的孔糊住。水只好绕路，从阻力小的地方冲下去，这就是通道效应：一部分粉萃取过度，一部分萃取不足，杯里同时有涩和薄。Scott Rao 的建议是「只用必要的最少搅动」，因为搅动过多会让细粉堵住滤纸的孔。\n\n**水柱什么时候会碎。** Coffee ad Astra 的 Jonathan Gagné 从物理上解释：水柱刚离开壶嘴时是一根光滑的圆柱，往下落的过程中，表面张力会把小起伏放大，最后断成水滴（Plateau-Rayleigh 不稳定）。断开前的长度叫断裂长度，和壶嘴是否光滑、流速快慢有关。他还说，量好并稳住注水高度和流速，是让他的手冲更可重复的关键之一；注得太猛还会在粉层上冲出一个坑。\n\n**对你那杯的意思。** 11/21 那杯是「入口不平衡、收尾干苦」。干、涩常见的一条路就是细粉堵纸 → 通道效应（这是推论，那杯喝前刚刷牙，只作参考）。你要的是低酸、丝滑饱满、柔和，所以今天研磨、温度、水量都不动，只把注水高度压低、稳住：壶嘴靠近粉面，水柱落到粉上时还是一根连续的线，不碎、不溅。",
      "takeaways": [
        "注水越高，搅动越多：滴滤更慢、浓度更高（Barista Hustle 2021 对照实验）。",
        "太低：萃取不足又不均；太高：细粉堵纸 → 通道效应 → 薄而涩。壶上下晃本身不是重点，平均高度才是。",
        "稳定的高度和流速让每一杯可重复（Coffee ad Astra）；搅动只用必要的最少（Scott Rao）。"
      ],
      "try_today": "1. 冰冲 Devoción：配方不变（11/21 之后还没收到新的冲煮记录）：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 今天只改注水高度：壶嘴尽量靠近粉面，水柱落到粉上时保持一根连续的线，不碎成水滴、不溅起来。每一段都用同样的高度和流速。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 滴滤结束后看一眼粉床：平的好；中间有坑、壁上挂着一圈深色细粉，说明冲得太猛。\n5. 发我：总时间、评分 1–5、收尾还干不干。",
      "try_big": "低而稳",
      "sources": [
        {
          "label": "Barista Hustle · The yo-yo pour（2021-03-27）",
          "url": "https://www.baristahustle.com/post-yo-yo-pour/",
          "reliability": "中高 · 专业咖啡师教育机构的对照实验；今天核对了「高度比晃动重要」「越高滴滤越慢、TDS 越高」「太高堵纸、发涩」"
        },
        {
          "label": "Coffee ad Astra · The Physics of Kettle Streams（Jonathan Gagné，2020-05-23）",
          "url": "https://coffeeadastra.com/2020/05/23/the-physics-of-kettle-streams/",
          "reliability": "中高 · 物理学家的分析与实测；今天核对了断裂长度、Plateau-Rayleigh 不稳定、稳定高度和流速提升可重复性"
        },
        {
          "label": "Scott Rao · Some Observations on Hand Pours（2016-10-08）",
          "url": "https://www.scottrao.com/blog/2016/10/8/some-observations-on-hand-pours",
          "reliability": "中高 · 资深咖啡顾问的经验文章；今天核对了「只用必要的最少搅动，过多会让细粉堵住滤纸」"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On a wooden kitchen counter, a green gooseneck kettle with a careful, focused face pours a thin smooth stream from a low height into a flat-bottom ceramic pour-over dripper sitting on a glass carafe filled with ice cubes. Inside the dripper the wet coffee bed swirls gently. To the right, a faded ghost version of the same kettle pours from far too high, its stream breaking into splashing droplets, and tiny dusty fine-particle characters tumble down in a panicked crowd and pile up against the paper filter like a traffic jam. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers anywhere in the image.",
      "image_alt": "手绘水彩漫画：左边绿色手冲壶神情专注，从低处把一根细而连续的水柱注进陶瓷滤杯，下面的分享壶里是冰块和咖啡；右边一个淡色的壶从很高处注水，水柱碎成水花，一群细粉小人慌张地挤成一团。中上方留白给气泡。",
      "bubbles": [
        {
          "text": "抬高一点，\n冲得更有劲？",
          "x": 30,
          "y": 4,
          "tail": "left"
        },
        {
          "text": "太高会堵纸：\n**低而稳，水线不断**",
          "x": 30,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "注水高度",
        "steps": [
          {
            "label": "太低：搅不动",
            "color": "#C4D3B5"
          },
          {
            "label": "低而稳：水线不断",
            "color": "#9CAF94"
          },
          {
            "label": "太高：细粉堵纸",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-04.png",
      "tag": ""
    },
    {
      "date": "2026-12-05",
      "code": "PR4",
      "branch": "处理法",
      "level": "进阶",
      "lesson_no": 62,
      "title": "叫 Honey，其实是水洗：发酵怎样给酸定调",
      "summary": "你这袋 Devoción 叫 Honey，官网写的处理法却是水洗（Washed）：名字说的是风味，不是蜜处理。水洗的核心是泡水发酵，微生物吃掉豆子外面那层果胶，再冲洗干净；发酵越长，杯子越果香、越酸。你 11/21 尝到的「清新的酸」，很可能就是这袋豆的本色。",
      "body": "**名字不是处理法。** Devoción 官网这款 Honey 的资料：处理法 Washed（水洗）；风味 Honey、Orange Blossom、Caramel、a hint of Eucalyptus；杯型写的是橙子和香草的甜、糖浆般的醇厚度；海拔 1,750–1,850 m（官网今天的写法，我们之前记的是 1,600–1,900 m）。「Honey」排在风味的第一个，所以名字多半取自风味（这是推论）。真正的蜜处理是把果胶留在豆上一起晒干，跟这袋不是一回事。\n\n**水洗在做什么。** 去掉果皮果肉后，豆子外面还裹着一层黏黏的果胶。把豆子泡进水槽，果胶不断往水里释放糖分，乳酸菌（以 Leuconostoc、Lactococcus 为主）吃糖、产酸，果胶就慢慢松脱（Zhang et al. 2019）。接着进冲洗渠道，把豆子外面带酸的发酵残留洗掉，同时再按密度把豆子挑一遍（Barista Hustle）。\n\n**发酵时间是最大的变量。** 云南一组大规模对照实验（Catimor 品种）：标准发酵到果胶去净为止（36 或 48 小时），延长组泡到 84 小时。在所有测试的参数里，发酵时间对生豆成分和杯测的影响最大：泡得越久，杯子越果香、越酸。发酵后再用清水泡 24 小时，会把发酵带来的差别拉平。作者也提醒：影响有多大，要看品种和当地条件。\n\n**酸是尝出来的，不是数出来的。** Barista Hustle 介绍的 2023 年研究发现：冲好的咖啡里，乳酸、醋酸、苹果酸的含量低到根本尝不出；处理法和烘焙度对酸含量的影响，比产地还大。感觉有多酸，跟「可滴定酸度」（要加多少碱才能把酸中和掉）更相关，而不是 pH。更关键的一句：冲煮参数对酸感的影响，几乎和烘焙度一样大（Batali et al. 2021）。\n\n**对你那杯的意思。** 处理法你改不了，酸感却有相当一部分握在冲法手里。11/21 那杯「比较清新的酸」，更像水洗、高海拔、浅烘豆的本色，不算缺陷（推论；那杯喝前刚刷过牙，只作参考）。你要低酸、丝滑饱满、柔和，昨天「低而稳」的注水还没收到结果，所以今天不再加新变量，先把这一处看清楚。",
      "takeaways": [
        "豆名 ≠ 处理法：Devoción Honey 官网写明是水洗，Honey 是风味。",
        "水洗 = 泡水发酵去果胶 + 冲洗；发酵时间影响最大，越长越果香、越酸（Zhang et al. 2019）。",
        "酸感看可滴定酸度，不看 pH；冲煮参数对酸感的影响几乎和烘焙度一样大（Barista Hustle 2023）。"
      ],
      "try_today": "1. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 今天不加新变量，继续昨天的「低而稳」：壶嘴靠近粉面，水柱落到粉上时还是一根连续的线。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 第一口先分辨酸是哪一种：像橙子、清爽干净的，是水洗豆的本色；像醋、像酒、发酵味重的，才需要找原因。\n5. 发我：总时间、评分 1–5、酸是哪一种；昨天那杯热冲的结果也一起发。",
      "try_big": "水洗",
      "sources": [
        {
          "label": "Devoción · Honey 产品页（官网）",
          "url": "https://www.devocion.com/products/coffee-colombia-honey",
          "reliability": "高 · 烘焙商官方资料；今天核对了处理法 Washed、风味、杯型、海拔 1,750–1,850 m、建议烘焙后 30 天内喝完"
        },
        {
          "label": "Zhang et al. 2019 · Frontiers in Microbiology（湿法处理参数对微生物、代谢物和杯测的影响）",
          "url": "https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2019.02621/full",
          "reliability": "高 · 同行评审的大规模对照实验；但只有云南一地、Catimor 一个品种；今天核对了 36/48 h vs 84 h、发酵时间影响最大、浸泡拉平差别"
        },
        {
          "label": "Barista Hustle · PC 3.07 Washing",
          "url": "https://www.baristahustle.com/lesson/pc-3-07-washing/",
          "reliability": "中高 · 专业教育机构课程页；只读到公开的开头段落：冲洗去掉带酸的发酵残留、再按密度挑豆"
        },
        {
          "label": "Barista Hustle · What We Taste When We Taste Acidity（2023-04-15）",
          "url": "https://www.baristahustle.com/what-we-taste-when-we-taste-acidity/",
          "reliability": "中高 · 转述同行评审研究（Birke Rune et al. 2023；Batali et al. 2021）；今天核对了有机酸低于阈值、处理法和烘焙度影响大于产地、可滴定酸度、冲煮参数影响接近烘焙度"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a small concrete fermentation tank full of clear water where a crowd of pale green coffee beans in parchment relax like bathers in a hot spring, while tiny round friendly microbe characters nibble away a sticky translucent jelly coat from the beans; a little wooden water channel flows off to the lower right washing beans clean. In the lower left foreground, a glass honey jar with a dripping honey dipper looks confused and surprised, standing next to a plain kraft coffee bag with no label and a cup of iced coffee with a calm smiling face. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers, no labels anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一个水泥发酵池里，一群咖啡豆像泡温泉一样泡在清水里，池边木水槽把豆子冲洗干净；左下角一罐蜂蜜一脸惊讶，旁边是一个没有标签的牛皮纸豆袋和一杯微笑的冰咖啡。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "叫 Honey，\n是蜜处理吧？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "名字说的是风味：\n**它是水洗豆**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水洗发酵时间",
        "steps": [
          {
            "label": "短：干净、酸收敛",
            "color": "#C4D3B5"
          },
          {
            "label": "标准：果胶刚去净",
            "color": "#9CAF94"
          },
          {
            "label": "加长：果香更多、更酸",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-05.png",
      "tag": ""
    },
    {
      "date": "2026-12-06",
      "code": "IN4",
      "branch": "行业与文化",
      "level": "进阶",
      "lesson_no": 63,
      "title": "一袋 $25.25，生豆只占几块钱：C 价格、保底价和直采",
      "summary": "全世界阿拉比卡生豆的基准价叫 C 价格，是纽约 ICE 期货给「交易所等级」普通水洗豆定的价；好豆子在它上面加差价，或者干脆另谈死价。按今天读到的数字粗算，你这袋 340 g 的 Devoción 用掉约 0.87–0.94 磅生豆，按每磅 $2–4.41 算，生豆只占约 $1.7–4.1，大头在烘焙、运输和人工（推论；Devoción 实际收购价没公开）。",
      "body": "**C 价格是什么。** ICE 纽约的 Coffee C 期货是阿拉比卡的世界基准：一张合约 37,500 磅，交割的是「交易所等级」的生豆，要过分级和杯测。不同产地有固定的加减价：哥伦比亚 +1000 点（每磅 +10 美分），巴西 −600 点（−6 美分）。所以 C 价格衡量的是「合格的普通咖啡」，不是精品豆。\n\n**精品豆怎么定价。** 一批豆的价格通常写成「C ± 差价」，差价反映产地、等级、杯测分和可追溯性；分数高的豆常常不跟 C 挂钩，直接谈一个固定价（推论，依据 ICE 的分级逻辑）。Devoción 官网说它直接向哥伦比亚当季产区采购，在波哥大干磨后，用 FedEx 连夜运到布鲁克林，最快 10 天从产地到杯子。这条快速链条本身就是成本。\n\n**粗算你这袋。** 烘焙会让豆子失重 14–20%（Barista Hustle）。340 g 熟豆 ≈ 0.75 磅，要用 0.87–0.94 磅生豆。按 Fairtrade 新保底价每磅 $2 算，约 $1.7–1.9；按 2025 年期货峰值每磅 $4.41 算，约 $3.8–4.1（PDG）。官网标价 $25.25：生豆是小头。这只是量级，不是 Devoción 的真实账单。\n\n**保底价为什么「现在没用」。** Fairtrade International 12/1 起把水洗阿拉比卡保底价调到每磅 $2，Fair Trade USA 也跟进，2027-02-01 后签的合同生效（DCN）。但市价一直高于它，Fair Trade USA 自己说：「它的价值在价格下跌时才显出来」。保底价是一张保险，不是加薪。\n\n**今年的背景。** 巴西 2026/27 年收成创纪录 7,250 万袋，但收获后期大雨拖慢采摘和干燥，主要阿拉比卡产区品质下降，USDA 还大幅下调了期末库存（DCN 转述 USDA FAS）。PDG 引用 StoneX 的看法：认证库存紧、可能有厄尔尼诺，2027 年价格还会波动。\n\n**对你的意思。** 一杯 30 g 的冰冲，按官网标价算约 $2.23（不含 $7 运费）。在豆钱里，生豆只占一小部分；你多付的钱，主要买的是新鲜度、烘焙和挑选。所以挑下一袋时，先看烘焙日期和风味描述合不合你「低酸、丝滑饱满、柔和」的口味，再看价格。",
      "takeaways": [
        "C 价格是 ICE 给交易所等级普通水洗阿拉比卡的基准价；哥伦比亚 +10 美分/磅，巴西 −6 美分/磅。",
        "粗算：340 g 熟豆约用 0.87–0.94 磅生豆；按 $2–4.41/磅，生豆只占约 $1.7–4.1（量级，不是真实账单）。",
        "Fairtrade 保底价涨到 $2/磅，但市价高于它时不起作用：它是跌价时的保险。"
      ],
      "try_today": "1. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 继续「低而稳」的注水：壶嘴靠近粉面，水柱落到粉上时还是一根连续的线。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 喝的时候算一笔账：这一杯约 $2.23。问自己：值不值？哪一口让你觉得值？\n5. 发我：总时间、评分 1–5、收尾是干苦还是顺；还剩多少豆子也说一声。",
      "try_big": "$2.23",
      "sources": [
        {
          "label": "ICE · Coffee C Futures 合约页（官方）",
          "url": "https://www.ice.com/products/15/Coffee-C-Futures",
          "reliability": "高 · 交易所官方合约说明；今天核对了世界基准、37,500 磅、分级与杯测、哥伦比亚 +1000 点、巴西 −600 点"
        },
        {
          "label": "Daily Coffee News · Fair Trade USA Raising Minimum Coffee Prices（2026-11-18）",
          "url": "https://dailycoffeenews.com/2026/11/18/fair-trade-usa-raising-minimum-coffee-prices-to-new-fairtrade-levels/",
          "reliability": "中高 · 行业媒体，直接引述 Fair Trade USA 咖啡负责人；今天核对了 $1.40 → $2、2027-02-01、Fairtrade International 12/1 生效、「价格下跌时才显出价值」"
        },
        {
          "label": "Daily Coffee News · Brazil's Record Coffee Harvest（2026-11-19）",
          "url": "https://dailycoffeenews.com/2026/11/19/brazils-record-coffee-harvest-comes-with-quality-and-stock-concerns/",
          "reliability": "中高 · 转述 USDA FAS 报告；今天核对了 7,250 万袋、大雨降低品质、期末库存大幅下调"
        },
        {
          "label": "Perfect Daily Grind · Coffee trends to watch out for in 2027（2026-12-01）",
          "url": "https://perfectdailygrind.com/2026/12/coffee-trends-2027/",
          "reliability": "中 · 行业媒体综述；今天核对了 2025 年阿拉比卡期货峰值 $4.41/磅、StoneX 对 2027 年波动的看法"
        },
        {
          "label": "Barista Hustle · RS 3.05 Mass Loss",
          "url": "https://www.baristahustle.com/lesson/rs-3-05-mass-loss/",
          "reliability": "中高 · 专业教育机构课程页；只读到公开开头：烘焙失重通常 14–20%，深烘失重更多"
        },
        {
          "label": "Devoción · Honey 产品页（官网）",
          "url": "https://www.devocion.com/products/coffee-colombia-honey",
          "reliability": "高 · 烘焙商官方资料；今天核对了 $25.25/12 oz、+$7 运费、直采当季产区、波哥大干磨、FedEx 运到布鲁克林、最快 10 天、建议烘焙后 30 天内喝完"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a plain kraft coffee bag with no label stands like a small market stall keeper next to an old-fashioned balance scale; on one pan sits a tiny modest pile of pale green coffee beans, on the other pan a stack of plain blank paper tickets and a little roaster drum, a tiny cargo airplane and a delivery box, showing the green beans are only a small part of the cost. In the lower left foreground, a cup of iced coffee with a curious face peers at the scale through a magnifying glass, and a small wavy line chart drawn as a hilly road with a tiny farmer walking on it sits in the background hills. Gentle humor, objects with expressions. Leave the top-left and top-center areas as empty cream paper for speech bubbles. No text, no letters, no numbers, no currency symbols, no labels anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一个牛皮纸豆袋站在老式天平旁，一边托盘上只有一小堆生豆，另一边是小烘焙机、纸单、快递箱，远处一架小飞机和山路上的农夫；左下角一杯冰咖啡拿着放大镜看天平。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "一袋 $25.25，\n豆子占多少？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "生豆只占**几块钱**：\n大头在后面",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "一袋豆的价格层",
        "steps": [
          {
            "label": "生豆：C 价格 ± 差价",
            "color": "#C4D3B5"
          },
          {
            "label": "运输、烘焙、人工",
            "color": "#9CAF94"
          },
          {
            "label": "零售标价 $25.25",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-06.png",
      "tag": ""
    },
    {
      "date": "2026-12-07",
      "code": "MA4",
      "branch": "器具维护",
      "level": "进阶",
      "lesson_no": 64,
      "title": "磨豆机里的旧粉：残粉、氧化的油和那一口陈味",
      "summary": "每次磨完豆，总有一点细粉和油留在 S3 的磨盘齿缝里，下一次会混进新粉。磨碎的咖啡在室温空气里 24 小时内，油脂就开始氧化（Nestlé 研究测到己醛上升）。但还没有研究直接测过「残粉让下一杯变陈多少」，所以清理是一份 5 分钟的便宜保险，不是治干苦的药。",
      "body": "**残粉是什么。** Barista Hustle 把残粉（grind retention）定义为：留在磨豆机里、从磨盘之间到出粉口的全部粉。Perfect Daily Grind 采访的 Fiorenzato 技术培训师说：咖啡油会粘在磨盘的齿上，放久了，陈咖啡的气味会影响新磨的豆。电动平刀机每次可能留 1–12 g；锥刀的粉靠重力往下落，留得少。S3 是锥刀手摇，残粉少得多，但细粉和油还是会挂在齿缝里。\n\n**为什么旧粉会变味：机制。** 熟豆里的油含不饱和脂肪酸。整豆的油大多锁在细胞里；磨碎后，表面积暴增，油直接碰到氧气。Nestlé 研究中心 Huynh-Ba 等人测过：研磨咖啡在室温空气里放 24 小时内，脂质就分两步氧化。先生成氢过氧化物，再分解出己醛这类有气味的挥发物（第二步较少）。己醛常被当作油脂氧化（「哈喇味」）的早期指标。齿缝里的残粉一直敞在空气里，离上次研磨可能已经好几天。\n\n**证据的边界。** Coffearium 的整理写得很直白：没有找到研究测过磨豆机里残粉的氧化程度、有多少会跑进下一份粉，或者会不会在杯里喝出哈喇味。所以「旧油让咖啡变陈」是从油脂化学推出来的，不是在磨豆机上测出来的。Fiorenzato 那句「至少三天清一次」说的是咖啡馆的电动机，不是手摇。\n\n**对你那杯的意思。** 11/21 那杯 Devoción 冰冲，你说「收尾干苦、无回甘」。最可能的原因还是萃取和研磨，这是我们一直在调的变量。残粉只是一个便宜、可以排除的嫌疑人：清一次，5 分钟，少一个说不清的因素。更大的「变老」在豆子本身：今天是养豆第 25 天，Devoción 官网建议烘焙后 30 天内喝完（推论：豆子的老化比残粉影响大）。\n\n**S3 怎么清。** 说明书很明确：只用刷子或气吹，**任何液体都不行，包括水**；小心锋利的磨盘；每次装豆不超过 30 g；底部的锁紧旋钮不是调研磨粗细用的，日常要拧紧。所以日常清理不拆底部：从上下两头刷磨盘和出粉口，再吹一吹就够。",
      "takeaways": [
        "残粉 = 留在磨盘到出粉口之间的粉。锥刀手摇（S3）比电动平刀留得少，但齿缝里还是会挂细粉和油。",
        "磨碎的咖啡在室温空气里 24 小时内，油脂就开始氧化（己醛上升，Nestlé 研究）；齿缝里的残粉一直敞着。",
        "没有研究直接测过残粉对下一杯的影响：清理是便宜的保险。S3 只能刷子 + 气吹，不能碰水；锁紧旋钮保持拧紧。"
      ],
      "try_today": "1. 磨豆之前先清 S3（约 5 分钟）：打开盖子、拿掉接粉杯，用干的软毛刷从上下两头刷磨盘齿缝和出粉口，再用气吹吹一遍（没有气吹就多刷几遍）。不用水、湿布或洗洁精；小心磨盘刃口。底部锁紧旋钮不拆、保持拧紧。\n2. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n3. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 喝第一口时专门留意收尾：还干、还苦吗？\n5. 发我：总时间、评分 1–5、收尾怎样；还剩多少豆子也说一声。",
      "try_big": "5 分钟",
      "sources": [
        {
          "label": "TIMEMORE Chestnut S3 用户说明书（ManualsLib 收录的官方说明书）",
          "url": "https://www.manualslib.com/manual/4078852/Timemore-Chestnut-S3.html",
          "reliability": "高 · 厂商官方说明书；今天核对了：只用刷子或气吹清洁、不能用任何液体包括水、小心锋利磨盘、每次不超过 30 g、锁紧旋钮日常拧紧"
        },
        {
          "label": "Huynh-Ba et al. · Early Lipid Oxidation in Roasted and Ground Coffee（ASIC 摘要，Nestlé 研究中心）",
          "url": "https://www.asic-cafe.org/pdf/abstract/PC767.pdf",
          "reliability": "高 · 研究摘要；只用于它测的东西：研磨咖啡在室温空气中 24 小时内脂质分两步氧化、己醛上升"
        },
        {
          "label": "Perfect Daily Grind · Cleaning and maintaining your coffee grinder（2021-11-24）",
          "url": "https://perfectdailygrind.com/2021/11/cleaning-and-maintaining-your-coffee-grinder/",
          "reliability": "中 · 行业媒体采访磨豆机厂商 Fiorenzato，有厂商立场；今天核对了：油粘在磨盘齿上、平刀每次残留 1–12 g、锥刀残留较少、咖啡馆至少三天清一次"
        },
        {
          "label": "Coffearium · Grinder care",
          "url": "https://coffearium.org/entries/grinder-care/",
          "reliability": "中 · 带引用的整理站；今天核对了：没有研究测过磨豆机残粉的氧化程度、进入下一份粉的量或杯中影响"
        },
        {
          "label": "Barista Hustle · Grind retention（术语表）",
          "url": "https://www.baristahustle.com/glossary/grind-retention/",
          "reliability": "中高 · 专业教育机构；只用了残粉的定义"
        },
        {
          "label": "Devoción · Honey 产品页（官网）",
          "url": "https://www.devocion.com/products/coffee-colombia-honey",
          "reliability": "高 · 烘焙商官方资料；今天核对了：建议烘焙后 30 天内冲完"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a small cylindrical metal hand coffee grinder (manual burr grinder with a folding crank handle) sits on a wooden counter, its bottom section unscrewed and laid out beside it: a conical burr with a sleepy, slightly embarrassed face, a few tiny dusty clumps of old coffee grounds and a faint greasy sheen on its teeth drawn as little grey smudges. A cheerful soft-bristled cleaning brush and a little rubber air blower bulb with happy faces are sweeping and puffing the old grounds away in a small puff of brown dust. In the lower left foreground, a glass cup of iced coffee with ice cubes watches with a relieved smile. Upper left and top center left as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一台手摇磨豆机打着瞌睡，拆下的锥形磨盘上沾着旧粉，一把软毛刷和一个气吹球笑着把旧粉扫走、吹走；左下角一杯冰咖啡松了口气。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "磨盘齿缝里\n藏着上次的粉？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "刷一刷、吹一吹：\n**不碰水**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "粉从新到旧",
        "steps": [
          {
            "label": "刚磨好：香气最满",
            "color": "#C4D3B5"
          },
          {
            "label": "室温 24 小时内：油开始氧化",
            "color": "#9CAF94"
          },
          {
            "label": "齿缝残粉：可能放了好几天",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-07.png",
      "tag": ""
    },
    {
      "date": "2026-12-08",
      "code": "RO5",
      "branch": "烘焙与养豆",
      "level": "深入",
      "lesson_no": 65,
      "title": "第 26 天的豆子：香气不是一起变老的",
      "summary": "烘好的豆子变老走两条路：最容易挥发的香气先跑掉，另一些香气分子自己慢慢反应掉。所以「陈」不是整体变淡，而是香气比例失衡。油脂氧化出的己醛要到很后面才明显；你这袋 Devoción 今天养豆第 26 天，主要在丢的是最轻的那批香气，还不是哈喇味。",
      "body": "**第一层：变老是「失衡」，不是「变淡」。** ZHAW 的 Glöss、Yeretzian 等人（Chimia 2014）总结：新鲜度流失主要走两条路。一是高度挥发的香气分子直接跑掉；二是化学反应，可能是和氧气反应，也可能是咖啡里的成分之间自己反应（硫醇、二酮、醛类都会变）。有的分子变少，有的在顶空里反而相对变多。所以他们把变陈描述成「香气轮廓逐步失衡」。\n\n**第二层：怎么测出来——看两个分子的比值。** 单个分子的绝对量受拼配、烘焙度、研磨影响太大，所以研究用比值当「新鲜度指数」。最常用的是 2-丁酮 / 2-甲基呋喃：两者化学上都比较稳定，但 2-甲基呋喃是咖啡里最容易挥发的分子之一，包装只要能漏气，它就先跑。比值上升 = 最轻的香气在流失。实验把整豆 250 g 装进四种包装、室温放，最长 57 周：纸袋和普通塑料复合膜的比值一路上升，带铝层的包装几乎不变；**两周**时两组就已经显著拉开。另一个指数里的 2,3-丁二酮（奶油、黄油样的香气）即使在铝层袋里也慢慢下降。作者的解释是它本身活性高，**没有氧也会反应**。\n\n**第三层：哈喇味来得比你想的晚。** 文章回顾的早期研究发现：在空气中存放，要过大约 **7 周**的起始期，正己醛（油脂氧化的产物）才和变陈相关；而香气变弱、杯中质量下降，比这早得多就能察觉。昨天 MA4 讲的「24 小时内油就开始氧化」，说的是磨成粉、表面积暴增以后。整豆的油大多锁在细胞里。（推论：把两者连起来，整豆的前几周主要是「跑香」，不是「发哈喇」。）\n\n**第四层：对你这袋的意思。** Devoción 官网建议烘焙后 30 天内冲完；今天养豆第 26 天，还剩 4 天。它的风味描述是蜂蜜、橙花、焦糖，加一点桉树；花香一类通常在轻、易跑的那一端（推论，研究没有测这款豆）。研究测的是**没开封**的不同包装；开封后每天舀豆、空气进出，只会更快。Devoción 的存放建议是：原袋封紧或密封罐，放阴凉干燥处，不放冰箱和冷冻（温度变化会带进水汽）。所以今天的重点不是改配方，而是：剩下的豆子尽快、按原配方喝完，顺手用鼻子给这袋豆记一个「第 26 天」的香气基线。",
      "takeaways": [
        "豆子变老走两条路：最易挥发的香气先跑掉；另一些分子（硫醇、二酮、醛）自己反应掉。结果是香气比例失衡，不是整体变淡。",
        "研究用 2-丁酮 / 2-甲基呋喃 的比值看新鲜度：没有铝层的包装两周就和铝层包装显著拉开；黄油样的 2,3-丁二酮没有氧也会慢慢变少。",
        "油脂氧化的己醛要在空气中约 7 周后才和变陈相关；第 26 天主要在丢最轻的香气。Devoción 建议 30 天内冲完、封紧放阴凉处、不放冰箱。"
      ],
      "try_today": "1. 磨之前先闻：抓一把整豆闻 3 秒，再闻刚磨好的粉。各用一个词记下（例如「蜂蜜」「平」「纸板」）。这是这袋豆第 26 天的香气基线。\n2. 舀完豆，把袋里空气挤出、封紧，放阴凉干燥处，不放冰箱。\n3. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n4. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n5. 发我：总时间、评分 1–5、闻到的那两个词；还剩多少豆子也说一声。",
      "try_big": "第 26 天",
      "sources": [
        {
          "label": "Glöss, Schönbächler, Rast, Deuber, Yeretzian · Freshness Indices of Roasted Coffee（Chimia 2014, 68(3):179–182，ZHAW）",
          "url": "https://www.chimia.ch/chimia/article/view/2014_179",
          "reliability": "高 · 同行评审论文，今天打开全文 PDF 核对：两条变陈路径、2-丁酮/2-甲基呋喃指数、整豆 250 g 室温最长 57 周、无铝层两周即显著不同、2,3-丁二酮无氧也下降、引述早期研究的己醛约 7 周起始期"
        },
        {
          "label": "Devoción · Honey 产品页（官网 FAQ）",
          "url": "https://www.devocion.com/products/coffee-colombia-honey",
          "reliability": "高 · 烘焙商官方资料；今天核对了：建议烘焙后 30 天内冲完；原袋封紧或密封罐、阴凉干燥、不放冰箱和冷冻；风味描述蜂蜜、橙花、焦糖、一点桉树"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a kraft-paper coffee bag with a one-way valve sits on a wooden counter, drawn with a slightly tired, wistful face; its top is loosely open and tiny delicate aroma wisps shaped like little orange blossoms and honey drops float up and drift away to the right, the lightest ones escaping first. A small cheerful bag clip with a determined face is about to pinch the bag shut, and a little glass jar with a lid watches nearby. A small hourglass with most of the sand already fallen stands beside the bag. In the lower left foreground, a glass of iced coffee with ice cubes looks up hopefully. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一只咖啡豆袋有点疲惫，袋口没封紧，几缕橙花和蜂蜜形状的香气往外飘走；一个夹子正准备把袋口夹紧，旁边有一个沙子快漏完的沙漏；左下角一杯冰咖啡抬头看着。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "橙花香\n怎么越来越淡？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "封紧、放阴凉：\n**30 天内**喝完",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "豆子变老的顺序（大致）",
        "steps": [
          {
            "label": "最轻的香气先跑",
            "color": "#C4D3B5"
          },
          {
            "label": "活泼分子自己反应",
            "color": "#9CAF94"
          },
          {
            "label": "约 7 周后：油脂氧化",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-08.png",
      "tag": ""
    },
    {
      "date": "2026-12-09",
      "code": "WA4",
      "branch": "水",
      "level": "进阶",
      "lesson_no": 66,
      "title": "滤水壶里有两样东西：活性炭去氯，树脂会吃掉碱度",
      "summary": "常见的白色滤水壶滤芯里装着两样东西。活性炭吸走氯味和有机物，不碰矿物质；离子交换树脂会把水里的钙、镁换掉，顺手把碱度也降下去。WA3 讲过，碱度是杯里的「酸缓冲」。纽约自来水碱度本来就偏低，再过一道会降碱度的滤芯，冰冲更容易显酸。",
      "body": "**第一层：滤芯里分两段。** Barista Hustle 的解释：离子交换树脂是一粒粒聚合物小珠，水流过时，珠子抓住钙、镁这类正离子，换出别的离子；最后一段活性炭吸附氯和有机物，影响水的气味，**但不改变矿物质含量**。Brita 美国官网写的 Original（白色）滤芯也是这个结构：先网筛，再活性炭（减少氯味、汞），再离子交换树脂（官网写的用途是捕捉铜和镉）。\n\n**第二层：为什么会降碱度。** Home-Barista 论坛的水质老手 homeburrero 说明：除了 Elite / Longlast 这类长效滤芯，Brita 的壶用滤芯多含弱酸阳离子（WAC）树脂，用氢离子换走钙、镁。换出来的氢离子会和碳酸氢根反应，所以碱度和 pH 一起下降；而且滤芯越用越旧，效果会变，不可预测。论坛里一位新西兰用户自测：自来水硬度约 54、碱度约 38 mg/L；新换 6 天的 Brita 出水硬度不到 4.5、碱度约 22。\n\n**第三层：和你的杯子有什么关系。** WA3 讲过：杯里尝到的酸 ≈ 萃出来的酸 − 水里碱度能中和的部分。WA2 查过，纽约自来水碱度平均约 25 mg/L（as CaCO₃），本来就偏低。（推论）如果冲咖啡的水还要过一道会降碱度的滤芯，缓冲就更少，冰冲 30 g 粉配 350 g 水本来就「缓冲偏紧」，酸会更容易冒头。你要的是低酸、柔和，所以只想去掉氯味的话，**只要活性炭**就够：纯碳滤、长效型滤芯，或冷水静置过夜。\n\n**第四层：我还不知道你用的是哪种水。** 所以今天配方不动，先查一下：你冲咖啡用的是直接接的自来水，还是滤水壶？滤芯是什么颜色、什么型号？下一杯再决定要不要换水。",
      "takeaways": [
        "滤芯分两段：活性炭去氯味和有机物，不改变矿物质；离子交换树脂换走钙、镁等离子。",
        "很多壶用滤芯里的弱酸阳离子树脂用氢离子换走钙镁，氢离子再中和碳酸氢根，所以碱度和 pH 一起降，而且随滤芯老化变得不可预测。",
        "纽约自来水碱度本来偏低（平均约 25 mg/L）；想要低酸、柔和，只去氯就用纯活性炭，不要再降碱度。"
      ],
      "try_today": "1. 看一眼你冲咖啡用的水：直接接的自来水，还是滤水壶？滤水壶的话，拍一下滤芯（颜色、型号）发我。\n2. 今天水和配方都不换，只记下用的是哪种水。\n3. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n4. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n5. 发我：用的什么水、总时间、评分 1–5、酸感怎么样。",
      "try_big": "先看水",
      "sources": [
        {
          "label": "Barista Hustle · How Do Ion Exchange Water Filters Work?（2018）",
          "url": "https://www.baristahustle.com/how-do-ion-exchange-water-filters-work/",
          "reliability": "中高 · 专业咖啡教育机构；今天打开核对：树脂换离子的机制、活性炭段去氯和有机物但不改变矿物质"
        },
        {
          "label": "Brita 美国官网 · How Do Filters Work & What Brita Filters Do",
          "url": "https://www.brita.com/why-brita/better-water/how-do-brita-filters-work/",
          "reliability": "高（只限产品结构）· 厂商官方；今天核对：Original 滤芯 = 网筛 + 活性炭（氯味、汞）+ 离子交换树脂（铜、镉）。官网没写对碱度的影响"
        },
        {
          "label": "Home-Barista 论坛 · Brita water - no hardness but alkalinity too low?（2024）",
          "url": "https://www.home-barista.com/water/brita-water-no-hardness-but-alkalinity-too-low-t95449.html",
          "reliability": "中 · 论坛帖；homeburrero 是长期答水质问题的老手，WAC 树脂降碱度、Elite / Longlast 无此树脂出自他；新西兰用户的自测数据只有一个人一套试剂，只作例子"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a clear water filter pitcher with a white filter cartridge stands on a wooden counter. Inside the cartridge, cut-away view: dark activated carbon granules on top and tiny round amber resin beads below. The resin beads have mischievous faces and are grabbing small round chalk-white mineral pebbles out of the water like little thieves. Next to the pitcher, a gooseneck kettle with a worried face looks on. In the lower left foreground, a small iced coffee glass makes a puckered sour face. A plain tap faucet in the background drips calmly. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：一只透明滤水壶，滤芯上层是黑色活性炭，下层几颗调皮的橙色树脂小珠正把水里白色的矿物小石子抢走；旁边的手冲壶一脸担心，左下角一杯冰咖啡酸得皱起了脸。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "滤过的水，\n怎么冲得更酸？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "去氯味：\n**只要活性炭**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水过滤芯的两段",
        "steps": [
          {
            "label": "自来水：碱度约 25",
            "color": "#C4D3B5"
          },
          {
            "label": "活性炭：去氯，矿物不变",
            "color": "#9CAF94"
          },
          {
            "label": "树脂：钙镁和碱度被换走",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-09.png",
      "tag": ""
    },
    {
      "date": "2026-12-10",
      "code": "VA4",
      "branch": "豆种",
      "level": "进阶",
      "lesson_no": 67,
      "title": "哥伦比亚一半的咖啡是 Castillo：带罗布斯塔血统，就一定不好喝吗？",
      "summary": "Castillo 是哥伦比亚咖啡研究所 Cenicafé 在 2005 年放出的抗叶锈病品种，亲本是卡杜拉 × 帝汶杂交种 1343；帝汶杂交种是 1920 年代东帝汶一棵阿拉比卡和一棵罗布斯塔自然杂交出来的。这类品种名声一直是「杯品质偏低」，可 2015 年一次 44 个样品的盲测里，Castillo 和卡杜拉的平均分都在 83 分上下，只差 0.3 分，不显著。分数一样，味道的方向不完全一样。",
      "body": "**第一层：血统从哪来。** World Coffee Research（WCR）的品种目录写道：1920 年代，东帝汶岛上一棵阿拉比卡和一棵罗布斯塔（C. canephora）自然杂交，后代叫帝汶杂交种。它带着罗布斯塔的基因，所以抗咖啡叶锈病。育种家把它和矮株高产的卡杜拉杂交，得到 Catimor 这一组；和 Villa Sarchi 杂交，得到 Sarchimor 这一组。WCR 也直说：这类「渗入」品种**传统上被认为杯品质偏低**，但对受叶锈病威胁的农户来说是必需的。\n\n**第二层：Castillo 是什么。** Cenicafé 2018 年的技术资料写：2005 年放出 Castillo 通用版和七个地区版本，都是复合品种（几条抗病基因不同的品系混在一起），亲本是卡杜拉 × 帝汶杂交种 1343，用遗传多样性换取更持久的抗病力；到 2018 年，它们至少占哥伦比亚全国产量的 50%。\n\n**第三层：真的更难喝吗？** 天主教救济会（CRS）的 Coffeelands 2015 年报告了「哥伦比亚感官试验」：22 个 Castillo 样品、22 个卡杜拉样品。Intelligentsia 的 8 位 Q 杯测师按 Q 表打分，两边平均都在 83 分左右，差 0.3 分，统计上不显著。堪萨斯州立大学的感官小组用 WCR 风味词典的 36 个属性描述，两边 36 个属性都有，只是强弱不同：13 个差异显著，其中 10 个是 Castillo 更强。Castillo 更强的那一侧，既有焦糖、深色水果、可可，也有石油味、霉湿味和涩的尾韵。所以更准确的说法是：**一样好，但不一样**。\n\n**第四层：你这袋 Devoción。** 官网 Honey 页只写哥伦比亚当季产区、海拔 1,750–1,850 m、水洗，没写品种（Notion 里记的是 1,600–1,900 m，官网现在的写法更窄）。Devoción 全年按「当季采收」换产区，所以今天这袋里有没有 Castillo，**未知**。（推论）全国一半产量是 Castillo，它出现在拼配里的可能不低。11/21 那杯「收尾干苦」，先查萃取，不要先怪品种：品种给的是方向，萃取决定你喝到哪一侧。",
      "takeaways": [
        "帝汶杂交种是 1920 年代东帝汶的阿拉比卡 × 罗布斯塔自然杂交，带来抗叶锈病基因；Castillo = 卡杜拉 × 帝汶杂交种 1343，2005 年由 Cenicafé 放出。",
        "到 2018 年 Castillo 系列至少占哥伦比亚产量一半；它是复合品种，靠几条品系的遗传多样性让抗病更持久。",
        "2015 年盲测：Castillo 和卡杜拉平均都约 83 分（差 0.3，不显著），但风味强弱有 13 项显著不同，好坏两侧都有。"
      ],
      "try_today": "1. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 喝的时候分两侧找：焦糖、可可、深色水果（好的一侧）；收尾的涩、干（坏的一侧）。只记哪一侧更明显。\n4. 发我：总时间、评分 1–5、哪一侧更明显。收尾涩、干，下次调粗到 6.1。",
      "try_big": "找两侧",
      "sources": [
        {
          "label": "World Coffee Research · History of Arabica（品种目录）",
          "url": "https://varieties.worldcoffeeresearch.org/arabica-2/history-of-arabica",
          "reliability": "高 · 品种研究机构官方目录；今天打开核对：帝汶杂交种起源、Catimor / Sarchimor 来历、「传统上杯品质偏低」的说法"
        },
        {
          "label": "Cenicafé · Variedades Castillo® Zonales（2018 技术资料）",
          "url": "https://publicaciones.cenicafe.org/index.php/avances_tecnicos/article/download/221/197/228",
          "reliability": "高 · 培育方本身的技术出版物；今天打开核对：2005 年放出、通用版 + 七个地区版、卡杜拉 × 帝汶杂交种 1343、至少占全国产量 50%"
        },
        {
          "label": "Coffeelands（CRS）· Castillo and Caturra. Equal. Different.（2015）",
          "url": "https://coffeelands.crs.org/2015/06/equal-different/",
          "reliability": "中高 · 试验主办方的报告，数据完整但非同行评审；今天打开核对：22 vs 22 样品、平均约 83 分差 0.3 不显著、36 个属性中 13 个显著差异"
        },
        {
          "label": "Devoción 官网 · Honey",
          "url": "https://www.devocion.com/products/honey",
          "reliability": "高（只限产品信息）· 烘焙商官方；今天核对：水洗、哥伦比亚当季产区、海拔 1,750–1,850 m、未写品种、建议烘焙后 30 天内喝完"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, two small coffee seedlings in terracotta pots stand side by side on a wooden table like twins: one tall elegant plant with glossy leaves (the classic parent) and one sturdy plant wearing a tiny knight's shield, with a few rust-orange spotted leaves bouncing off its shield harmlessly. Both have friendly faces. Between them sit two identical white cupping bowls of coffee, each with a little score card that is blank. A cheerful cupping spoon with a face peers at both bowls, looking surprised that they taste the same. In the lower left foreground, a small iced coffee glass looks on curiously. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌上两盆咖啡幼苗像双胞胎，一盆修长，一盆举着小盾牌，锈色斑点的叶子从盾牌上弹开飘走；中间两碗杯测用的咖啡，旁边各放一张空白评分卡，一把杯测勺惊讶地看着两碗；左下角一杯冰咖啡好奇地探头。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "抗病的品种，\n是不是更难喝？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "盲测都约 83 分：\n**一样好，不一样**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "Castillo 的来历",
        "steps": [
          {
            "label": "1920 年代：帝汶杂交种",
            "color": "#C4D3B5"
          },
          {
            "label": "× 卡杜拉 → 2005 Castillo",
            "color": "#9CAF94"
          },
          {
            "label": "2018：占哥伦比亚一半",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-10.png",
      "tag": ""
    },
    {
      "date": "2026-12-11",
      "code": "IN5",
      "branch": "行业与文化",
      "level": "进阶",
      "lesson_no": 68,
      "title": "「83 分」是谁打的：SCA 把一张总分表拆成了四张",
      "summary": "昨天 VA4 里的「83 分」，来自 SCA 2004 年那张杯测表，一个总分把很多东西搅在一起。SCA 新推的 Coffee Value Assessment（CVA）把评估拆成四种：物理、描述、情感、外在。核心变化只有一句：「这杯里有什么」和「我喜不喜欢」分开记。",
      "body": "**第一层：旧表的毛病。** Sprudge 2023 年的长文写：2004 年那张表用了约 20 年，它把很多属性搅进一个分数；杯测师的主观笔记可以写，但不影响最后的分；生产者是否付得起生活工资这类价值，表上也没地方算。业内习惯在 80 分画一条「精品」线。\n\n**第二层：CVA 拆成四张。** SCA 官网写，CVA 由四种评估组成，可以只做一种，也可以都做：① 物理评估：生豆颜色、瑕疵、含水率、大小，基于 2004 年的生豆分级；② 描述评估（SCA-103）：用统一词汇**客观**记录香气、风味、质地、尾韵；③ 情感评估（SCA-104）：记录评估者对品质的**印象**，跟个人偏好或目标市场的偏好有关；④ 外在评估（SCA-105）：杯子以外的信息，如认证、产地可追溯、处理法。SCA 标准页现在把 SCA-102 到 105 列为已发布标准。\n\n**第三层：为什么要拆。** SCA 2021 年改了精品咖啡的定义：因为有独特属性、在市场上有明显额外价值的咖啡。重点是：不同市场看重的东西不一样。Sprudge 引 Royal Coffee 的 Chris Kornman：新系统不再让一个强势杯测师借「校准」之名，宣布哪杯天生更好。也有保留意见：CQI 当时致信 Q 杯测师，说用旧表的 Q 认证仍会很重要。\n\n**第四层：你的杯子。** 你 11/21 那条记录写的是「清新的酸、入口不平衡、收尾干苦」，这是描述；评分那栏空着，这是情感。低酸、丝滑、柔和是你的偏好，不是这杯咖啡的「品质」。两栏分开记，下次改变量时就知道：是这杯真变了，还是你的心情变了。",
      "takeaways": [
        "SCA 2004 杯测表一个总分包办一切；CVA 拆成物理、描述（SCA-103）、情感（SCA-104）、外在（SCA-105）四种评估，可单做可合做。",
        "描述评估记「有什么、多强」，尽量客观；情感评估记「喜不喜欢」，承认它跟人和市场有关。",
        "SCA 2021 年的新定义：精品 = 有独特属性 + 市场上有明显额外价值。80 分线不再是唯一答案。"
      ],
      "try_today": "1. 冰冲 Devoción，配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。\n2. 先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 分两栏记。描述栏：酸、甜、醇厚度、尾韵，各给强度 0–5（只写多强，不写好坏）。情感栏：评分 1–5。\n4. 发我：总时间 + 两栏。收尾涩、干，下次调粗到 6.1；变薄、偏酸，下次调细到 5.7。",
      "try_big": "分两栏",
      "sources": [
        {
          "label": "SCA 官网 · The Coffee Value Assessment",
          "url": "https://sca.coffee/value-assessment",
          "reliability": "高 · 标准制定方官方页；今天打开核对：四种评估的定义、SCA-103/104/105 编号、物理评估基于 2004 年生豆分级"
        },
        {
          "label": "SCA 官网 · SCA Standards",
          "url": "https://sca.coffee/research/coffee-standards",
          "reliability": "高 · 官方标准目录；今天核对：SCA-102 到 105 列在已发布标准里"
        },
        {
          "label": "SCA 官网 · What is Specialty Coffee",
          "url": "https://sca.coffee/what-is-specialty-coffee",
          "reliability": "高 · 官方定义页；今天核对：精品咖啡新定义，同时看内在和外在属性"
        },
        {
          "label": "Sprudge · Coffee Value Assessment: Exploring The SCA's New Tool（2023-06-29）",
          "url": "https://sprudge.com/coffee-value-assessment-exploring-the-scas-new-tool-for-coffee-evaluation-209528.html",
          "reliability": "中高 · 行业媒体长文，有业内人士直接引语；写于 beta 阶段，进度以 SCA 官网为准；今天打开核对：旧表的问题、Kornman 与 CQI 的观点"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half of a wooden table, a single glass of iced pour-over coffee with ice cubes sits in the middle with a friendly face. Behind it stand two small clipboards with characters' faces, side by side: the left clipboard holds a pencil and looks calm and analytical, with small blank bar-shaped marks and tiny drawn icons of a lemon, a sugar cube and a drop of honey next to empty lines; the right clipboard holds a little heart and smiles warmly. A large old single sheet of paper, crumpled and tired-looking, rests on the floor to the right, being gently retired. A cheerful cupping spoon with a face points between the two clipboards. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌上一杯带冰块的冰手冲咖啡在笑；后面两块写字板并排站着，左边那块拿铅笔，旁边画着柠檬、方糖、蜜滴的小图标（描述栏），右边那块画着小爱心（喜好栏）；一把杯测勺指向两块板之间；右下角一张皱巴巴的旧表格躺在桌上。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "一个总分，\n说得清这杯吗？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "拆开记：\n**有什么** / **喜不喜欢**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "杯测表的变化",
        "steps": [
          {
            "label": "2004：一张表，一个总分",
            "color": "#C4D3B5"
          },
          {
            "label": "2021：精品新定义",
            "color": "#9CAF94"
          },
          {
            "label": "CVA：四种评估分开记",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-11.png",
      "tag": ""
    },
    {
      "date": "2026-12-12",
      "code": "RT6",
      "branch": "比例与温度",
      "level": "进阶",
      "lesson_no": 69,
      "title": "粉水比没变，粉层变薄了：配方为什么不能直接除以 2",
      "summary": "粉水比只管一笔账：多少粉、多少水、杯里多浓。它不管水怎么穿过粉。粉重一变，粉层厚度跟着变：粉层浅，水走得快，容易萃取不足；通道也更容易一路通到底，把涩的东西带进杯里。今天 Devoción 养豆第 30 天，袋底可能不够 30 g，正好用上。",
      "body": "**第一层：粉水比管什么，不管什么。** Scott Rao 2020 年写：每一组浓度（TDS）和萃取率（EY）只对应一个粉水比。所以粉水比是一笔「账」：粉多少、水多少、最后杯里多浓。它不管水在粉层里走多久、走哪条路。这部分由粉层厚度、研磨粗细和注水决定。\n\n**第二层：粉层厚度有个舒适区。** Barista Hustle 引《The Coffee Brewing Handbook》作者 Ted Lingle 的经验值：粉层约 2.5–5 cm。浅于 2.5 cm，通道效应风险上升；深于 5 cm，接触时间容易拖得太长。同一个滤杯，粉重一少，粉层就浅：水穿过的路短，滴滤快，总时间缩短，萃取不足的风险上升。\n\n**第三层：浅粉层为什么更容易涩。** Rao 2025 年那篇写：几乎每杯都会形成通道，关键是通道能不能通到粉层底部。粉层深，很多通道半路被密的地方挡住，没有害处；粉层浅，更多通道直通到底，把较大的、发涩的物质带进杯里。他的经验：V60 用 20–25 g 比较稳；2020 年他写的是 15–22 g，自己的数字也往上挪了。他注明这些数字针对浅烘、密度高的豆，深一点的烘焙他不下结论。\n\n**第四层：你的杯子。** 你冰冲 30 g、热冲 20 g，用的是同一个 Blue Bottle 滤杯，热冲的粉层体积只有冰冲的三分之二。（推论）11/21 那杯收尾干苦，那天是 30 g，所以不是粉层太浅。今天如果袋底不够 30 g，就按比例缩，但**刻度先不动**，只看总时间：缩短、变薄，下次调细；变涩，下次别再减粉。",
      "takeaways": [
        "粉水比决定「账」（浓度和萃取率的对应），不决定水怎么穿过粉；后者看粉层厚度、研磨粗细和注水。",
        "经验舒适区：粉层约 2.5–5 cm（Ted Lingle）。粉重变少 → 粉层变浅 → 滴滤更快、通道更容易通到底。",
        "缩配方：粉水比照抄，刻度先不动，用总时间判断；浅粉层的两个风险是变薄和变涩。"
      ],
      "try_today": "1. 先称一下袋里还剩多少豆。\n2. **够 30 g**：冰冲配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。先按秤上的 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. **只剩约 25 g**：粉水比照抄，刻度不动：S3 5.9 / 粉重 25 g / 100 g 冰 / 95 °C 热水共 190 g。\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 50 g，然后等。\n   - 0:40–1:10 第 2 段：注到 110 g，然后等。\n   - 1:10–1:40 第 3 段：注到 150 g，然后等。\n   - 1:40 起第 4 段：注到 190 g，等滴滤结束，记下总时间。\n4. 不到 20 g：粉层太浅，不建议单独冲冰冲。\n5. 发我：用了多少克、总时间、评分 1–5。总时间明显缩短、变薄，下次调细到 5.7；收尾涩、干，下次调粗到 6.1。",
      "try_big": "缩粉不缩比",
      "sources": [
        {
          "label": "Scott Rao · Bed depth: why it matters（2025-11-11）",
          "url": "https://www.scottrao.com/blog/2025/11/11/bed-depth-why-it-matters",
          "reliability": "中高 · 资深咖啡作者的经验文章，非对照实验；今天打开核对：通道通到底才致涩、浅粉层更易涩、V60 20–25 g、只针对浅烘高密度豆"
        },
        {
          "label": "Scott Rao · What are the best dose and brewing ratio?（2020）",
          "url": "https://www.scottrao.com/blog/2020/2/4/how-to-choose-a-dose-and-brewing-ratio",
          "reliability": "中高 · 同一作者经验文章；今天打开核对：一组 TDS + EY 只对应一个粉水比、V60 15–22 g（5–6 cm）"
        },
        {
          "label": "Barista Hustle · P 3.02 Bed Depth",
          "url": "https://www.baristahustle.com/lesson/p-3-02-bed-depth/",
          "reliability": "中高 · 专业培训课程，引 Ted Lingle 的经验值；今天打开核对：粉层约 2.5–5 cm，浅于 2.5 cm 通道风险上升"
        },
        {
          "label": "Devoción 官网 · Honey",
          "url": "https://www.devocion.com/products/honey",
          "reliability": "高（只限产品信息）· 烘焙商官方；今天核对：建议烘焙后 30 天内喝完、不放冰箱或冷冻"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, two cutaway flat-bottom coffee drippers sit side by side on a wooden table like a before-and-after pair. The left dripper holds a deep, cozy, thick bed of ground coffee shown in cross-section; tiny cheerful water-drop characters wander slowly through it, and some little paths stop harmlessly halfway down. The right dripper holds a thin, shallow bed of grounds; the water-drop characters zoom straight down through narrow tunnels like playground slides and splash out the bottom, looking a bit too excited. In the lower left foreground, an almost empty coffee bag with a sleepy face slumps over, a small scoop with only a few beans beside it, and an iced coffee glass looks on curiously. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：木桌上两个剖开的滤杯。左边粉层厚，小水滴慢慢在粉里走；右边粉层浅，小水滴像滑滑梯一样直冲到底溅出来。左下角一个快空的豆袋没精打采地趴着，旁边量勺里只剩几颗豆，一杯冰咖啡好奇地看着。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "豆子只剩 25 g，\n配方直接缩？",
          "x": 6,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "粉水比照抄，刻度先不动：\n**看总时间**",
          "x": 30,
          "y": 26,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "粉层厚度（经验值）",
        "steps": [
          {
            "label": "< 2.5 cm：快、易通道",
            "color": "#D9BE55"
          },
          {
            "label": "2.5–5 cm：舒适区",
            "color": "#9CAF94"
          },
          {
            "label": "> 5 cm：慢、易堵",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-12.png",
      "tag": ""
    },
    {
      "date": "2026-12-13",
      "code": "FD4",
      "branch": "滤杯与滤纸",
      "level": "进阶",
      "lesson_no": 70,
      "title": "滤纸也是一道阀门：孔有多大，会不会被细粉堵住",
      "summary": "滤纸上的孔不是打出来的，是纸纤维之间的缝，大小不一。不同滤纸只倒清水，流速就能差近 3 倍；冲咖啡时，细粉还会卡进孔里，而且堵得不均匀，水就绕路形成通道，带来发干的涩。今天配方不变，只多量一个数：你这张滤纸的空杯基线。",
      "body": "**第一层：孔是纤维之间的缝。** Coffee ad Astra 的 Jonathan Gagné 2019 年用显微镜看滤纸：孔不是圆的，也不是冲压出来的，是纸纤维堆叠时自然留下的缝。孔大小不一，水主要走大孔：他按孔径算流量，20 微米以上的孔贡献了大部分流量。\n\n**第二层：同样是纸，空杯流速能差近 3 倍。** 他在 Hario Switch 里放滤纸、不放粉，用室温蒸馏水测流速：Cafec 5.79 mL/s，Hario 无耳 6.89，Hario 有耳 11.03，Hario 未漂白 15.3。所以总时间不只由研磨粗细决定，滤纸本身也是一道阀门。他也提醒：真冲咖啡时，研磨、细粉都会改变流速，这些数只适合互相比较。\n\n**第三层：细粉堵孔为什么会涩。** 细粉会随水往下走，卡进滤纸的孔。堵塞通常不均匀：一部分孔先堵，水就绕到还通的地方走，形成通道效应。通道上的粉被冲得太多，萃取过度，杯里出现发干的涩感。他的经验是：锥刀、小磨盘的磨豆机，细粉通常更多。S3 正是锥刀手摇。他还发现漂白滤纸的孔分布更乱，但也说明这是有限实验，实际冲煮差多少还没证实。\n\n**第四层：你的滤杯和你的杯子。** Blue Bottle 滤杯是平底，侧壁和底部有 40 条肋，汇到正中一个出水孔。Coffee Compass 的评测者用很浅的烘焙豆冲 360 ml，总时间很难压到 4 分钟以内，说明这套滤杯 + 滤纸本身偏慢。你这张滤纸的空杯流速，我们还没有数据。11/21 那杯「收尾干苦」，可能是整体萃取过度，也可能有一部分来自细粉堵孔后的通道（推论，没测过）。所以今天不改变量，先量基线：以后总时间突然变慢，才分得清是研磨的问题，还是滤纸和细粉的问题。",
      "takeaways": [
        "滤纸的孔是纤维之间的缝，水主要走 20 微米以上的大孔；不同滤纸只倒清水，流速能差近 3 倍（5.79 vs 15.3 mL/s）。",
        "细粉堵孔通常不均匀 → 水改走没堵的地方 → 通道效应 → 发干的涩。锥刀磨豆机（S3 就是）细粉通常更多。",
        "先量自己滤纸的空杯基线。以后总时间变慢，先对照基线，再决定是调粗还是查细粉。"
      ],
      "try_today": "1. 冰冲配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。豆子不够 30 g，就用昨天的 25 g 版本（100 g 冰 / 热水共 190 g，刻度不动）。\n2. 预湿滤纸时顺便量基线：滤杯架在马克杯上、还没放粉，按秤上的 Timer，约 10 秒内注完 100 g 热水。水流从连续的水线变成一滴一滴时，记下计时器读数。这就是空杯基线。倒掉这杯水。\n3. 正式冲，先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 滴滤最后 30 秒看一眼：流速突然变成很慢的滴、粉床表面有一层细泥，就是细粉堵孔的迹象。\n5. 发我：空杯基线秒数、总时间、评分 1–5。收尾涩、干，下次调粗到 6.1；变薄、偏酸，下次调细到 5.7。",
      "try_big": "先量空杯",
      "sources": [
        {
          "label": "Coffee ad Astra · An In-Depth Analysis of Coffee Filters（Jonathan Gagné，2019）",
          "url": "https://coffeeadastra.com/2019/08/04/an-in-depth-analysis-of-coffee-filters-2/",
          "reliability": "中高 · 物理学家的家庭实验，方法和数据公开，非同行评审，作者自称有限实验；今天打开核对：孔是纤维缝、20 微米以上孔贡献大部分流量、各滤纸流速、堵孔致通道和涩、锥刀细粉更多"
        },
        {
          "label": "The Coffee Compass · Blue Bottle Coffee Dripper 评测（2021）",
          "url": "https://www.thecoffeecompass.com/product-review-the-blue-bottle-coffee-dripper/",
          "reliability": "中 · 单人使用评测；今天打开核对：40 条肋、正中单孔、浅烘冲 360 ml 难压到 4 分钟内"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a large magnified cutaway view of a coffee paper filter drawn like a woven net of soft paper fibers, with irregular gaps between fibers. Tiny cheerful water-drop characters slip easily through the bigger gaps. A few small round dark coffee-fine characters with grumpy faces sit stuck in some gaps like corks, so the water drops behind them queue up and squeeze sideways toward the open gaps in a single hurried stream. Below it, a white porcelain flat-bottom pour-over dripper with many radial ridges and a single center hole, with a sleepy expression, dripping into a glass server holding ice cubes. In the lower left foreground, a small conical hand grinder character looks a little guilty, a few fine particles drifting from it. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一张放大的滤纸像纤维织成的网，小水滴在网里穿行，几颗皱着眉的深色细粉卡在网眼里；下面一个有很多放射状肋、正中单孔的白瓷平底滤杯睡眼惺忪，往装着冰块的分享壶里滴咖啡。左下角一个锥刀手摇磨豆机有点心虚，底下飘出细粉。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "收尾又干又涩……\n是磨太细了吗？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "也可能是细粉\n**堵了滤纸**",
          "x": 24,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "滤纸空杯流速（Gagné 2019，清水，mL/s）",
        "steps": [
          {
            "label": "Cafec 5.79：慢",
            "color": "#5B4636"
          },
          {
            "label": "Hario 有耳 11.03",
            "color": "#9CAF94"
          },
          {
            "label": "Hario 未漂白 15.3：快",
            "color": "#D9BE55"
          }
        ]
      },
      "image": "images/2026-12-13.png",
      "tag": ""
    },
    {
      "date": "2026-12-14",
      "code": "MA5",
      "branch": "器具维护",
      "level": "进阶",
      "lesson_no": 71,
      "title": "壶底那层白：水垢怎么来，会不会让 95 °C 不准",
      "summary": "水垢主要是碳酸钙。水里本来溶着钙和碳酸氢根，一加热，二氧化碳跑掉，碳酸钙就析出来，水凉了也不再溶回去。纽约自来水很软，结得慢，但不是不结。Fellow 说垢积多了，温度显示会变迟钝、读数不准，等于偷偷改了你配方里的 95 °C。今天配方不变，只做一件事：拿手电照一眼壶底。",
      "body": "**第一层：水垢是从水里「析出」的。** 自来水里溶着钙离子（Ca²⁺）和碳酸氢根（HCO₃⁻）。它们和碳酸钙、二氧化碳之间是一个可逆的平衡：CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻。加热时碳酸氢根分解，二氧化碳从水里跑掉，平衡被推向左边，碳酸钙就析出来，贴在最热的表面上。碳酸钙很难溶（溶度积约 2.8 × 10⁻⁹），所以水凉了它也不会溶回去。这种「一烧就析出」的硬度叫暂时硬度。\n\n**第二层：纽约的水很软，所以结得慢。** NYC DEP 2025 年水质报告：配水管网 313 个样本，硬度平均 32 mg/L（以碳酸钙计），约 2 grains/加仑，范围 18–100 mg/L；报告注明 3 grains 以下算软水。碱度平均 25 mg/L，钙平均 9 mg/L。在自来水的 pH 下，碱度大部分就是碳酸氢根。钙和碳酸氢根都少，每烧一壶能析出的碳酸钙就少。如果你在用 WA4 讲过的滤水壶，树脂会再吃掉一部分碱度，结垢应该更慢（推论，没测过你家的水）。\n\n**第三层：垢长在哪里，为什么温度会不准。** Fellow 官方说，水垢是加热水的必然结果，只是快慢取决于水里的矿物质多少；结垢的症状包括温度显示反应变慢、过度沸腾、温度不准、加热效率变差。可以这样理解：垢是一层不太导热的矿物壳，盖在加热面和测温的位置附近，热要先穿过这层壳，读数就会落后于水的真实温度（机制是推论，Fellow 只列了症状）。对手冲来说，95 °C 是你配方里的一个变量；壶不准，就等于在你不知道的时候改了变量。\n\n**第四层：除垢就是用酸把碳酸钙溶回去。** 酸里的氢离子和碳酸钙反应，生成溶在水里的钙离子、二氧化碳和水，所以除垢时会冒小气泡。Fellow 给的方法：500 mL 水 + 2 勺柠檬酸，或白醋和水各一半，烧开，放至少 30 分钟，倒掉，冲洗干净，再烧一壶清水倒掉。柠檬酸比醋强一点，也不留味。不要用钢丝球或硬刷：划伤内壁反而更容易结垢，甚至生锈。频率：Fellow 建议软水地区每 2–3 个月一次，硬水地区每月一次。",
      "takeaways": [
        "水垢 = 碳酸钙：加热赶走二氧化碳，钙和碳酸氢根变成碳酸钙析出，凉了也不溶回去。",
        "纽约自来水硬度平均 32 mg/L（约 2 grains/加仑，属软水），碱度平均 25 mg/L，所以结得慢；按 Fellow 的建议，每 2–3 个月查一次就够。",
        "垢积多了，温度显示会迟钝、不准，95 °C 可能不是 95 °C。除垢用柠檬酸或白醋，不用钢丝球。"
      ],
      "try_today": "1. 冲之前，壶里没水时，用手机手电照一眼壶底：有没有白色或米白色的斑点、薄膜（Fellow 说它可能像水渍，也可能像锈迹）。\n2. 壶底干净：发我一句「干净」，我记下日期，2–3 个月后再提醒你看。有白斑：周末按 Fellow 的方法除垢一次：500 mL 水 + 2 勺柠檬酸（没有就用白醋和水各一半），烧开，放 30 分钟，倒掉，冲净，再烧一壶清水倒掉。\n3. 冰冲配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n4. 12/20 出门前，把壶里剩的水倒干，开盖晾干（我的建议：免得存水放干后留下一圈矿物）。\n5. 发我：壶底干净还是有白斑；冲了的话，再加总时间和评分 1–5。",
      "try_big": "看壶底",
      "sources": [
        {
          "label": "Chemistry LibreTexts · Hard Water",
          "url": "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Main_Group_Reactions/Hard_Water",
          "reliability": "中高 · 大学化学开放教材；今天打开核对：暂时硬度、加热使碳酸氢根分解并析出碳酸钙、平衡式、溶度积 2.8 × 10⁻⁹"
        },
        {
          "label": "NYC DEP · 2025 Drinking Water Supply and Quality Report（PDF）",
          "url": "https://www.nyc.gov/assets/dep/downloads/pdf/water/drinking-water/drinking-water-supply-quality-report/2025-drinking-water-supply-quality-report.pdf",
          "reliability": "高 · 纽约市供水部门官方年报；今天打开核对：硬度平均 32 mg/L（313 个样本，范围 18–100）、2 grains/加仑、3 grains 以下算软水、碱度平均 25 mg/L、钙平均 9 mg/L"
        },
        {
          "label": "Fellow 帮助中心 · How do I clean, maintain and descale my Fellow electric kettle?",
          "url": "https://help.fellowproducts.com/hc/en-us/articles/115001707911-How-do-I-clean-maintain-and-descale-my-Fellow-electric-kettle",
          "reliability": "高（只限自家产品）· 厂商官方说明；今天打开核对：水垢主要是碳酸钙、结垢症状（温度显示迟钝、过度沸腾、温度不准）、柠檬酸 / 白醋配方、不用钢丝球"
        },
        {
          "label": "Fellow 博客 · Is Descaling Necessary? How Often to Descale a Kettle",
          "url": "https://fellowproducts.com/blogs/learn/is-descaling-necessary-how-often-to-descale-a-kettle",
          "reliability": "中高 · 厂商博客，自家也卖除垢剂；今天打开核对：软水每 2–3 个月、硬水每月一次，除垢后再烧一壶清水倒掉"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream watercolor washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a matte black gooseneck electric pour-over kettle character with a slim curved spout stands on its round base, wearing a slightly worried expression. Its body is drawn as a cutaway so we can see inside: the flat bottom heating plate is covered with a thin chalky white crust of limescale, with a few tiny grumpy white mineral-crystal characters huddled together on it like a blanket, and a small round thermometer-probe character underneath peeking out, sweating and confused. Small bubbles rise from the water. In the lower left foreground, a cheerful little lemon character and a small glass jar of white citric acid crystals with a happy face carry a tiny sponge, ready to help; a few of the white crystal characters are fizzing and dissolving into small bubbles near them. A glass pour-over server with ice cubes sits calmly in the background. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一只黑色细嘴手冲壶愁眉苦脸，壶身剖开能看到壶底加热盘上结了一层白色水垢，几个白色矿物小人挤在上面，下面一个测温小家伙满头汗。左下角一颗柠檬和一罐柠檬酸笑着准备帮忙，旁边几粒水垢正冒泡溶掉。背景是装着冰的分享壶。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "壶上写着 95 °C……\n可我总觉得没那么热？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "可能是壶底\n**长了一层垢**",
          "x": 24,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水的硬度（NYC DEP 2025 分级，grains/加仑）",
        "steps": [
          {
            "label": "2：纽约平均（软）",
            "color": "#D9BE55"
          },
          {
            "label": "3：软水上限",
            "color": "#9CAF94"
          },
          {
            "label": "9：中等硬度上限",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-14.png",
      "tag": ""
    },
    {
      "date": "2026-12-15",
      "code": "GR5",
      "branch": "研磨",
      "level": "深入",
      "lesson_no": 72,
      "title": "磨豆时的静电：粉为什么乱飞、抱团，喷一下水为什么管用",
      "summary": "研磨时豆子被压碎、和刀盘摩擦，粉就带上了电。俄勒冈大学 2023 年的研究发现，带多少电主要看豆子里还剩多少水：烘得越深、水分越少，越容易带电、抱团。研磨前喷一点水，电荷几乎消掉，粉不再乱飞。今天配方不变，只加这一个变量。",
      "body": "**第一层：电是磨出来的。** 研磨就是把豆子压碎。豆子裂开的一瞬间、碎粒和刀盘互相摩擦的时候，电荷会在颗粒表面重新分配，这叫断裂起电和摩擦起电。磨完的粉于是带着电：同号的互相推开，所以粉会从出粉口「喷」出来；和杯壁带的电相反，就粘在杯壁和刀盘上。\n\n**第二层：带多少电，看豆子里的水。** 俄勒冈大学的 Hendon 团队借用了测火山灰电荷的仪器（法拉第杯），测了很多种豆子、烘焙度和研磨粗细。结论：豆子内部的含水量影响最大。深烘豆烘得久，水分少，带负电，抱团更严重；浅烘豆水分多一点，带正电。Clive Coffee 转述论文：含水量低于约 2% 时，粉整体带负电。研磨前加一点水，表面电荷就大幅下降。\n\n**第三层：静电不只是弄脏台面，它会让萃取不均。** Hendon 团队 2020 年就发现，磨得细的时候，粉会结成肉眼看不见的小团。团里面的粉碰不到水，萃取率就降下来，每杯也不稳定。这次研究里，研磨前喷水去掉静电、减少抱团，意式的萃取率提高了约 10%；Hoffmann 的复现也看到：喷水后的意式流得更慢，萃取更高。\n\n**第四层：放到你的冰冲上。** 你为了冰冲把 S3 磨到 5.9（EX5 讲过：冰会稀释，所以要磨细），细粉更多，正是最容易抱团的区间。不过要说清楚：这些数据来自意式，意式靠压力把水挤过粉饼；手冲靠重力，手冲风味会变多少，没有人给过数据（推论）。比较确定的收益是三样：粉不乱飞；粘在磨豆机里的旧粉更少（接 MA4）；倒进滤杯的粉重更接近你称的 30 g。另外，纽约冬天室内开暖气，空气很干，静电往往更明显（我的推测，研究没测湿度）。",
      "takeaways": [
        "静电是磨出来的：豆子碎裂和刀盘摩擦让粉带电，所以粉会乱飞、粘杯壁。",
        "带多少电看豆子里的水：烘得越深、水分越少，越容易带电、抱团（俄勒冈大学 2023，发表于 Matter）。",
        "研磨前喷一点水几乎消掉静电，意式萃取率提高约 10%；手冲风味会变多少还没有数据，但残粉更少、粉重更准是确定的。"
      ],
      "try_today": "1. 称好 30 g 豆子，放进小碗或杯子里。豆子不够 30 g，就用 25 g 版本（100 g 冰 / 热水共 190 g，刻度不动）。\n2. 研磨前喷水：用喷雾瓶在约 20 cm 外对豆子喷 4–5 下，晃一晃让每颗豆都沾一点湿。Clive Coffee 的量是 18–20 g 豆喷 3–4 下；没有喷雾瓶，就把勺柄沾湿，在豆子里搅几圈（我的替代做法）。宁少勿多，豆子表面微微发亮就够。\n3. 喷完马上磨，不要把湿豆倒回袋子里（我的建议：免得袋里其他豆受潮）。\n4. 磨完看一眼：粉有没有往外喷、接粉杯壁上粘了多少。\n5. 冰冲配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g / 目标总时间 2:50–3:10。先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:10 第 2 段：注到 130 g，然后等。\n   - 1:10–1:40 第 3 段：注到 180 g，然后等。\n   - 1:40 起第 4 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n6. 发我：粉还飞不飞、总时间、评分 1–5。抱团少了，水可能走得慢一点：总时间超过 3:10、收尾发干发涩，下次调粗到 6.1；变薄、偏酸，下次调细到 5.7。",
      "try_big": "喷 4–5 下",
      "sources": [
        {
          "label": "University of Oregon News · If your next cup of espresso tastes a bit better, you can thank volcanology（2023-12-11）",
          "url": "https://news.uoregon.edu/content/if-your-next-cup-espresso-tastes-bit-better-you-can-thank-volcanology",
          "reliability": "高 · 大学官方新闻稿，转述同行评审论文（Méndez Harper, Hendon 等，Matter 2023-12-06）；今天打开核对：内部水分影响最大、深烘带负电且抱团多、浅烘带正电、研磨前加水去静电减少抱团、意式萃取多约 10%、2020 年研究发现细磨时的微小抱团降低萃取率"
        },
        {
          "label": "Clive Coffee · Analysis of James Hoffmann's RDT Experiment",
          "url": "https://clivecoffee.com/blogs/learn/james-hoffmann-rdt-test",
          "reliability": "中 · 器材零售商博客，有自家立场；今天打开核对：18–20 g 喷 3–4 下、摩擦起电与断裂起电、含水量低于 2% 时带净负电、喷水后意式流得更慢萃取更高"
        },
        {
          "label": "论文原文 · Moisture-controlled triboelectrification during coffee grinding（Matter, 2023）",
          "url": "https://doi.org/10.1016/j.matt.2023.11.005",
          "reliability": "高 · 同行评审论文；今天原文页面打开超时，内容以上两条转述为准，这里只列出处"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream watercolor washes on warm paper texture close to #F4EEE1, 16:9 landscape. On the right half, a compact upright conical burr coffee grinder character with a small round catch cup at its base, looking flustered: dark coffee grounds are clinging to the outside of its catch cup and to its spout, and a little puff of brown grounds and papery chaff is flying out in the air with tiny zigzag static sparks around the particles, some particles stuck together in small clumps. In front of the grinder, a small dish of roasted coffee beans with sleepy faces. In the lower left foreground, a cheerful small fine-mist spray bottle character gives the beans one gentle spritz, tiny water droplets sparkle; next to it the beans look calm and the sparks fade away, and a neat smooth little pile of grounds rests quietly. A glass pour-over server with ice cubes sits calmly in the background. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：右边一台绿色磨豆机愁眉苦脸，出粉口喷出咖啡粉，上方飘着粉和豆壳，周围有小小的静电折线。左下一个喷雾瓶笑着往空中喷水雾，旁边一碗咖啡豆个个笑眯眯。背景是装着冰的分享壶和滤杯。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "磨完粉到处飞，\n杯壁上还粘一圈……",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "磨之前\n**喷一下水**",
          "x": 24,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "豆子里的水分 → 研磨时的静电（俄勒冈大学 2023）",
        "steps": [
          {
            "label": "深烘、水分少：带负电、抱团多",
            "color": "#5B4636"
          },
          {
            "label": "浅烘、水分多一点：带正电",
            "color": "#9CAF94"
          },
          {
            "label": "研磨前喷一点水：电荷大幅下降",
            "color": "#D9BE55"
          }
        ]
      },
      "image": "images/2026-12-15.png",
      "tag": ""
    },
    {
      "date": "2026-12-16",
      "code": "PO5",
      "branch": "注水",
      "level": "深入",
      "lesson_no": 73,
      "title": "粉层上那摊水有多高：一段注多少，决定多少水绕过咖啡",
      "summary": "注水时积在粉层上面的那摊水，有一部分会顺着滤纸壁绕过粉层流下去，不参与萃取，这叫旁路。Coffee ad Astra 的 Jonathan Gagné 指出：磨得越细，穿过粉层的水越少，旁路占的比例就越大，杯子容易又淡又涩。今天把 230 g 拆成 5 段，每段少注一点，让水面一直保持得很浅。",
      "body": "**第一层：水有两条路。** 一条穿过粉层，带走风味，这是萃取。另一条贴着滤纸壁绕过粉层，直接滴进壶里，Gagné 把它叫作旁路（bypass）。旁路的水听起来只是兑水，但他认为问题更大：它常常擦着粉层外缘流过，干净的水不停冲刷那一圈粉，容易把外缘萃取过度，带出不好的味道。\n\n**第二层：旁路有多少，主要看水面多高，不看研磨。** Gagné 的推理是：同一张滤纸、同样高的水柱，绕过去的水量大致固定；但穿过粉层的水量很看研磨粗细。他举了一个示意（他自己说数字是编的，只为说明比例）：水柱 5 cm 时旁路约 1 g/秒。磨得粗，粉层每秒过 5 g，旁路只占 17%；磨得细，粉层每秒只过 0.5 g，旁路就超过 66%。结果是一杯又淡又涩的咖啡。他认为这是 V60 这类滤杯很难再磨细的主要障碍之一。\n\n**第三层：往中间注救不了，分小段可以。** 常听说「往中心注就不会旁路」，Gagné 说这不对：只要粉层上能积水，水就能流到边缘绕下去。用力冲中心会冲出一个坑，上层的粉反而萃取不足。真正有效的做法之一是把水拆成更多小段，水柱始终不高，旁路一定减少。代价有两个：浆的温度会下降，而且不好控制；总时间会变长，因为上面压着的水变少了。他也提到，较低的浆温可能更适合烘得深一些的豆子。\n\n**第四层：放到你的冰冲上。** 你为冰冲把 S3 磨到 5.9（EX5：冰会稀释，所以磨细），正落在「穿过粉层的水变少、旁路占比变大」的区间。11/21 那杯「入口不平衡、收尾干苦」，旁路冲刷外缘是可能的原因之一，但那天刚刷完牙，也没测总时间，所以这只是推论。今天只改分段：4 段变 5 段，每段 40–45 g。要盯的是两件事：收尾的干苦有没有少；总时间会不会拖过 3:10。浆温下降会让萃取略少，如果反而变薄、偏酸，就说明你的这套器具不缺这一步，回到 4 段。",
      "takeaways": [
        "旁路：积在粉层上的水有一部分贴着滤纸壁绕过粉层，不参与萃取，还会冲刷外缘，带出不好的味道。",
        "旁路的量主要看水面多高；磨得越细，穿过粉层的水越少，旁路占比越大，杯子容易又淡又涩（Coffee ad Astra）。",
        "往中心注救不了旁路；拆成更多小段、让水面保持很浅可以，代价是浆温下降、总时间变长。"
      ],
      "try_today": "1. 冰冲配方不变：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g。昨天开始研磨前喷水的话，今天照旧喷，让今天只有注水这一个变量。\n2. 只改一处：热水从 4 段拆成 5 段，每段只注 40–45 g，粉层上的水面一直保持得很浅。注水用细水流，绕小圈，不要冲出坑。先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:05 第 2 段：注到 105 g，然后等。\n   - 1:05–1:30 第 3 段：注到 150 g，然后等。\n   - 1:30–1:55 第 4 段：注到 190 g，然后等。\n   - 1:55 起第 5 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 每段注之前看一眼：上一段的水面是不是已经降到接近粉层。还没降下去，就晚几秒再注，别让水越积越高。\n4. 发我：总时间、收尾还干不干苦、评分 1–5。目标总时间 2:50–3:10，水压得少，可能会稍慢：超过 3:10 而且收尾发干发涩，下次调粗到 6.1；变薄、偏酸，下次回到 4 段。",
      "try_big": "5 段",
      "sources": [
        {
          "label": "Coffee ad Astra · The Four Rules of Optimal Coffee Percolation（Jonathan Gagné，2021-03-04）",
          "url": "https://coffeeadastra.com/2021/03/04/the-four-rules-of-optimal-coffee-percolation/",
          "reliability": "中高 · 天体物理学家、《The Physics of Filter Coffee》作者的个人博客，推理清楚但不是同行评审；今天打开核对：旁路定义、旁路量与研磨无关而与水柱高度有关、1 g/秒与 17% / 66% 的示意（作者注明数字是编的）、往中心注不能避免旁路、分多段可减少旁路但浆温下降、总时间变长、较低浆温可能更适合深烘"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream watercolor washes on warm paper texture close to #F4EEE1, 16:9 landscape. Center-right: a cone pour-over dripper with a paper filter sitting on a glass server full of ice cubes, seen in cutaway so we can see a bed of coffee grounds inside the filter. Above the grounds sits a tall deep puddle of water; little cheeky water droplet characters are sneaking down along the inside of the paper filter wall, slipping around the edge of the coffee bed instead of going through it, grinning mischievously. To the right, a gooseneck kettle character pours a thin gentle stream, only a shallow layer of water above the grounds in a smaller inset vignette, where the droplets walk politely straight down through the coffee bed. The coffee grounds have small calm faces. Upper left and top center left kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：中间一个锥形滤杯架在装满冰块的分享壶上，粉层上积着一大摊水，几颗笑嘻嘻的小水滴从上方往下跳。右边一只有表情的手冲壶用细水流往另一个小滤杯里注水，那个滤杯里水面很浅，粉层笑眯眯。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "磨细了，\n怎么反而又淡又涩？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "每段少注一点，\n**水面别太高**",
          "x": 24,
          "y": 30,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "粉层上的水面高度 → 旁路占比（Coffee ad Astra）",
        "steps": [
          {
            "label": "水面高、磨得细：旁路占比大，又淡又涩",
            "color": "#5B4636"
          },
          {
            "label": "分小段、水面浅：旁路少",
            "color": "#9CAF94"
          },
          {
            "label": "段数太多：浆温下降、总时间变长",
            "color": "#D9BE55"
          }
        ]
      },
      "image": "images/2026-12-16.png",
      "tag": ""
    },
    {
      "date": "2026-12-17",
      "code": "PR5",
      "branch": "处理法",
      "level": "深入",
      "lesson_no": 74,
      "title": "豆子晒太阳时还活着：日晒和水洗的差别，一部分是种子自己长出来的",
      "summary": "同一批咖啡果分成两半，一半水洗、一半日晒，喝起来还是不一样，所以差别不只来自外面的果肉。德国 Selmar 团队测到：处理期间咖啡种子还活着，会启动发芽、应对缺水，而日晒和水洗走的是两条时间不同的代谢路线。今天冰冲配方不变，先把昨天的 5 段测完。",
      "body": "**第一层：种子不是一颗死豆子。** 我们说「处理法改变风味」，常想到的是果肉发酵、微生物。Selmar 团队（Plant Biology，2006）做了一个关键对照：把同一份咖啡样品分开，平行用水洗和日晒处理，风味差别依然存在。原料一样，差别就只能来自豆子自己的代谢。他们用两个指标证明种子在处理期间已经启动发芽：一种只在发芽时出现的酶（异柠檬酸裂合酶）开始表达，细胞分裂也重新开始。\n\n**第二层：两条路线，时间表不一样。** Bytof 等（Annals of Botany，2007）跟踪了整个处理过程：水洗豆的发芽活性在开始处理后约第 2 天达到最高；日晒豆要到约 1 周后才到最高。2005 年的会议论文里，他们推测去掉果肉本身就像一个开关，触发了水洗豆的发芽；日晒豆没有去果肉，发芽是种子内部自己触发的，所以慢。\n\n**第三层：日晒豆留下了更多单糖和 GABA。** 同一篇 2005 年论文测到：日晒豆的葡萄糖和果糖约是水洗豆的 5–10 倍。新鲜种子和日晒豆的含量差不多，是水洗过程中这两种糖降了下来。另一个差别是 GABA（γ-氨基丁酸），这是植物缺水时的典型反应：日晒要在果子里连晒好几天，缺水胁迫持续，GABA 大量积累；水洗豆的胁迫代谢在积累起来之前就结束了，所以几乎没有。作者把处理法造成的成分差异，归因于这些代谢的不同。\n\n**第四层：放到你的杯子上。** 你在喝的 Devoción House Blend Honey 名字叫 Honey，实际是水洗（PR4）。按这组研究，水洗豆生豆里的葡萄糖、果糖更少，风味通常更「干净」、酸更清楚。葡萄糖和果糖是烘焙时褐变反应的原料之一，但要注意：论文测的是生豆成分，没有测杯里的醇厚度和甜感，「日晒豆单糖多 → 喝起来更甜更厚」是我的推论，不是论文结论。Devoción 今天是养豆第 35 天，已经过了官网建议的 30 天线。下一袋如果想验证这个推论，可以挑一支日晒豆，和水洗豆对照着喝，看你的舌头认不认这个差别。",
      "takeaways": [
        "同一份咖啡平行用水洗和日晒处理，风味差别仍在：差别有一部分来自种子自己的代谢，不只是果肉和微生物（Selmar 2006）。",
        "处理期间种子会启动发芽：水洗约第 2 天活性最高，日晒约 1 周后才最高（Bytof 2007）。",
        "日晒豆的葡萄糖、果糖约为水洗豆 5–10 倍，并积累缺水胁迫产物 GABA；它们会不会让杯子更甜更厚，论文没测，要靠对照杯自己验证。"
      ],
      "try_today": "1. 冰冲配方和昨天完全一样：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g，5 段注水。昨天的 5 段还没有回报，今天不再加新变量，先把这一杯测完。\n2. 先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:05 第 2 段：注到 105 g，然后等。\n   - 1:05–1:30 第 3 段：注到 150 g，然后等。\n   - 1:30–1:55 第 4 段：注到 190 g，然后等。\n   - 1:55 起第 5 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 喝的时候多留意一件事：甜感从哪来、有多少。这是水洗豆的「基线」，以后换日晒豆时拿来对照。\n4. 发我：总时间、收尾还干不干苦、甜感一句、评分 1–5。超过 3:10 而且收尾干涩，下次调粗到 6.1；变薄、偏酸，下次回到 4 段。",
      "try_big": "照旧 5 段",
      "sources": [
        {
          "label": "Bytof 等 · Transient occurrence of seed germination processes during coffee post-harvest treatment（Annals of Botany，2007；PubMed 摘要）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/17478545/",
          "reliability": "高 · 同行评审植物学期刊；今天打开核对摘要：水洗发芽活性约第 2 天最高，日晒约 1 周后最高；处理法造成的成分差异被归因于发芽代谢的不同"
        },
        {
          "label": "Selmar 等 · Germination of coffee seeds and its significance for coffee quality（Plant Biology，2006；PubMed 摘要）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/16547871/",
          "reliability": "高 · 同行评审期刊；今天打开核对摘要：同一份样品平行用两种方法处理，风味差别仍在，所以差别来自豆子自身的代谢"
        },
        {
          "label": "Selmar 等 · Biochemical insights into coffee processing（ASIC 会议论文，2005；Sweet Maria's 资料库 PDF）",
          "url": "https://library.sweetmarias.com/wp-content/uploads/2020/08/Biochemical-Insights-into-Coffee-Processing-Quality-and-Nature-of-Green-Coffees-are-Interconnected-with-an-Active-Seed-Metabolism.pdf",
          "reliability": "中高 · 同一研究团队的会议论文全文，未经期刊同行评审；今天打开核对：日晒豆葡萄糖和果糖约为水洗豆 5–10 倍、水洗过程中这两种糖下降、GABA 只在日晒豆中积累"
        }
      ],
      "illustration_prompt": "Hand-drawn watercolor comic in sketchbook style: ink linework with soft sage green and cream watercolor washes on warm paper texture close to #F4EEE1, 16:9 landscape. Right half: a sunny drying scene on a coffee farm — a raised wooden drying bed with whole red coffee cherries spread out under the sun; one plump red cherry is cut open in cutaway, showing two pale green coffee seeds inside that are clearly alive: tiny sleepy faces, one stretching its arms and sprouting a tiny green shoot as if waking up, little sweat drops showing it is hot and thirsty. Next to it, a small washing tank with bare seeds without fruit skin, splashing water, looking busy and fresh. Lower right corner: a cozy small home pour-over dripper with an iced glass server watching the farm scene curiously. Sun with soft rays in upper right. Upper left and top center kept as empty plain paper space for speech bubbles. Gentle humor, cozy, no text, no letters, no numbers, no labels, no brand names anywhere in the image.",
      "image_alt": "手绘水彩漫画：晒架上铺满红色咖啡果，中间一颗大咖啡果被剖开，里面两粒浅绿的种子闭着眼，果子顶上冒出一株嫩芽，额头冒汗，像在太阳下慢慢醒来。右上是太阳，右边一个水槽里去了果皮的种子在水花里跳，右下一只有表情的滤杯架在分享壶上好奇地看着。左上和中上留白给气泡。",
      "bubbles": [
        {
          "text": "同一批果子，\n日晒和水洗\n怎么喝起来不一样？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "种子还活着，\n**晒的那几天**它在变",
          "x": 24,
          "y": 32,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "处理期间种子的代谢（Selmar / Bytof）",
        "steps": [
          {
            "label": "水洗：去掉果肉，约第 2 天发芽最活跃",
            "color": "#9CAF94"
          },
          {
            "label": "日晒：带果晒，约 1 周后才最活跃",
            "color": "#D9BE55"
          },
          {
            "label": "日晒豆：单糖约 5–10 倍，积累 GABA",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-17.png",
      "tag": ""
    },
    {
      "date": "2026-12-18",
      "code": "WA5",
      "branch": "水",
      "level": "深入",
      "lesson_no": 75,
      "title": "镁、钙、钠都是矿物质，为什么只有镁和钙能把风味「抓」出豆子",
      "summary": "硬水里能帮咖啡萃取的，主要是带 2 个正电荷的镁（Mg²⁺）和钙（Ca²⁺），而只带 1 个正电荷的钠（Na⁺）几乎不管用。Hendon 团队用量子化学计算量化了这些离子和咖啡风味分子的结合能：电荷更强的 2 价离子能钻进粉里，把有机酸和芳香分子「拽」出来。今天冰冲配方不变，先把 5 段这杯测完。",
      "body": "**第一层：关键在「几个正电荷」。** 矿物质溶在水里会拆成带电离子。Barista Hustle 指出，能构成「硬度」的离子至少带 2 个正电荷——日常饮用水里主要是镁离子（Mg²⁺）和钙离子（Ca²⁺），而食盐里的钠离子（Na⁺）只带 1 个正电荷。电荷越强，对咖啡里极性分子的吸引力就越强，这就是 2 价离子既能和肥皂结垢、又能把风味拉出咖啡粉的同一套物理机制。\n\n**第二层：离子怎么把风味「抓」出来。** 咖啡粉里的风味物质，既有不带电的芳香分子（如丁香酚），也有各种有机酸和咖啡因。Hendon、Colonna-Dashwood 等（2014，*J. Agric. Food Chem.*）用密度泛函理论（DFT）量化了 Na⁺、Mg²⁺、Ca²⁺ 与五种常见咖啡酸、咖啡因及丁香酚的热力学结合能：这些阳离子会与咖啡分子上富电子的亲核位点配位结合，改变萃取速率和被萃出来的成分组合。Coffee ad Astra 概括得很直白：Mg²⁺ 和 Ca²⁺ 钻进豆子的纤维素细胞壁，把风味分子带回水里；Na⁺ 的作用弱得多。\n\n**第三层：镁拉果香、钙拉醇厚——先别当铁律。** 精品咖啡圈常说「镁出果香、钙出奶油醇厚」，但 Jonathan Gagné（Coffee ad Astra）明确提醒：目前缺少公开的实验室对照数据来实锤镁和钙在杯中风味上的细微差异，实操上大家通常直接用镁和钙的组合。比纠结镁钙比例更稳的抓手，还是把总硬度控制在 SCA 建议的 17–85 ppm as CaCO₃（目标约 68 ppm），并把总碱度（HCO₃⁻）守在约 40 ppm 附近，让碱度温和缓冲多余的尖酸。\n\n**第四层：放到你的纽约自来水和这杯 Devoción 上。** 纽约自来水硬度平均约 32 mg/L、碱度约 25 mg/L（WA2），都贴在 SCA 下沿。冰冲 30 g 粉配 230 g 热水 + 120 g 冰，不仅每克粉分到的酸缓冲少（WA3），水里能「抓」风味分子的 2 价离子总量也偏紧，杯子就更容易显单薄、偏酸。今天还是先不改变量，把 5 段注水测完；以后如果想在不动豆子的前提下让口感更丝滑饱满，换一瓶中等矿物质水做一次对照，就是直接调这套底层机制。",
      "takeaways": [
        "硬度离子（Mg²⁺、Ca²⁺）带 2 个正电荷，能与咖啡分子的亲核位点配位，把风味「抓」进水里；1 价的 Na⁺ 结合力弱得多（Hendon 2014；Barista Hustle）。",
        "「镁出果香、钙出醇厚」目前缺乏充分的实验室盲测实锤；先把总硬度落在 17–85 ppm、总碱度落在 ~40 ppm as CaCO₃ 更实在（Coffee ad Astra）。",
        "纽约自来水硬度约 32 mg/L、碱度约 25 mg/L，贴近 SCA 下沿；冰冲高粉水比下更容易显酸、单薄，日后可用中等矿物质水做一次对照验证。"
      ],
      "try_today": "1. 冰冲配方照旧，不加新变量：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g，5 段注水。先把 5 段这杯测完。\n2. 先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:05 第 2 段：注到 105 g，然后等。\n   - 1:05–1:30 第 3 段：注到 150 g，然后等。\n   - 1:30–1:55 第 4 段：注到 190 g，然后等。\n   - 1:55 起第 5 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 顺手看一眼家里常喝的瓶装水（或下次在超市看矿泉水标签）上的 Ca / Mg / HCO₃ 含量，心里先对「2 价离子有多少」有个概念。\n4. 发我：总时间、收尾还干不干苦、醇厚度一句、评分 1–5。超过 3:10 而且收尾干涩，下次调粗到 6.1；变薄、偏酸，下次回到 4 段。",
      "try_big": "照旧 5 段",
      "sources": [
        {
          "label": "Hendon, Colonna-Dashwood & Colonna-Dashwood · The Role of Dissolved Cations in Coffee Extraction（J. Agric. Food Chem. 62:4947–4950, 2014；PubMed 24802110）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24802110/",
          "reliability": "高 · 同行评审期刊论文；今天打开核对摘要：用 DFT 量化 Na⁺、Mg²⁺、Ca²⁺ 与五种咖啡酸、咖啡因及丁香酚的结合能，说明阳离子与亲核位点配位决定萃取速率与成分"
        },
        {
          "label": "Coffee ad Astra（Jonathan Gagné, 2018）· Water for Coffee Extraction",
          "url": "https://coffeeadastra.com/2018/12/16/water-for-coffee-extraction/",
          "reliability": "高 · 天体物理学家撰写的精品咖啡水质深度综述；今天打开核对：Mg²⁺/Ca²⁺ 进细胞壁抓风味、SCA 硬度 17–85 ppm 与碱度 ~40 ppm 目标，以及镁钙风味分工尚缺实验室实锤"
        },
        {
          "label": "Barista Hustle（2020）· Water Hardness",
          "url": "https://www.baristahustle.com/water-hardness/",
          "reliability": "中高 · 专业咖啡教育机构文章；今天打开核对：2 价阳离子（Ca²⁺/Mg²⁺）与 1 价离子（Na⁺）电荷差异，以及暂时硬度与永久硬度"
        }
      ],
      "illustration_prompt": "Hand-drawn editorial comic illustration in ink linework and soft sage-green and warm cream watercolor wash on textured #F4EEE1 sketchbook paper, 16:9 landscape. Generous clean empty cream paper space in the upper-left and upper-center for dialogue bubbles. Lower and right portions: a cozy cross-section of a pour-over coffee bed inside a ceramic dripper. Two cheerful little round mineral-droplet characters with two tiny strong arms each (divalent magnesium and calcium ions) happily pulling glowing golden-amber aroma swirls and tiny flavor sparkles out of the coffee grounds. Beside them, one tiny sleepy droplet character (monovalent sodium ion) sits helplessly without grabbing anything. No text, no letters, no numbers, no speech bubbles drawn in the image.",
      "image_alt": "手绘水彩漫画：一只浅灰绿色陶瓷滤杯里装着深棕色咖啡粉层。两颗表情开心的圆润小矿物质团子伸出双臂，正从咖啡粉里拉出金色香气丝带和小星星；右边一颗困倦发愁的小团子泡在粉层边，什么也没抓出来。左上和中上大面积奶油纸色留白给气泡。",
      "bubbles": [
        {
          "text": "水里都是矿物质，\n怎么有的管用、\n有的不管用？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "镁和钙带 **2 个正电荷**，\n抓风味才有力气",
          "x": 22,
          "y": 34,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水中阳离子的「抓风味」能力",
        "steps": [
          {
            "label": "Na⁺（1 价）：结合力弱，几乎不帮萃取",
            "color": "#C8C2B4"
          },
          {
            "label": "纽约自来水：硬度约 32 mg/L，贴近 SCA 下沿",
            "color": "#9CAF94"
          },
          {
            "label": "Mg²⁺ / Ca²⁺（2 价）：配位抓风味，SCA 目标 17–85 ppm",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-18.png",
      "tag": ""
    },
    {
      "date": "2026-12-19",
      "code": "RT7",
      "branch": "比例与温度",
      "level": "深入",
      "lesson_no": 76,
      "title": "水温不直接决定风味？87 °C 和 93 °C 冲出同一终点，尝起来几乎一样",
      "summary": "UC Davis 团队（Batali、Ristenpart、Guinard，2020）在《Scientific Reports》做了一项反直觉的对照：分别用 87 °C、90 °C、93 °C 滴滤，通过调整研磨粗细和总时间把浓度（TDS）和萃取率（EY）拉到完全一致，结果品鉴者几乎尝不出水温的差别。水温的本质不是「挑出不同风味」的开关，而是同时改溶解速率和水的黏度的「萃取速度油门」。今天冰冲配方照旧，先把 5 段这杯测完。",
      "body": "**第一层：水温改的是「路」，决定风味的是「终点」。** 精品咖啡圈常把 93 °C 当成黄金水温，甚至认为高温会「烫出焦苦」、低温才「保住果香」。UC Davis 咖啡中心在 2020 年发表于 *Scientific Reports* 的论文里，系统测试了 87 °C、90 °C、93 °C 三档水温，横跨经典萃取控制图上的多个目标点——每档水温都通过调整研磨粗细和总时间，让最终落点的浓度（TDS）与萃取率（EY）完全对齐。结果出乎意料：TDS 和 EY 显著改变了风味轮廓，但在这三档水温之间，感官差异几乎不存在。首席研究者 William Ristenpart 在 SCA 访谈里一句话点透：**决定杯子味道的是终点（TDS 和 EY），不是你走哪条路（水温）到的终点。**\n\n**第二层：那为什么平时换水温，味道变化这么大？** 因为你在家只调水温、不动研磨粗细和总时间，相当于只踩了油门，终点当然会跑偏。水温同时撬动两套物理机制：一边是**溶解动力学**——水越热，分子热运动越快，可溶物从咖啡粉里溶进水里的速率越高；另一边是**水的黏度**——Jonathan Gagné（Coffee ad Astra）按达西定律与 IAPWS 数据算过，沸水的动力黏度比室温水低约 70%（而密度只差约 4%），所以更热的水穿过粉层时阻力更小、流得更快。也就是说，提高水温往往让总时间略微缩短，但更快的溶解速率还是会把萃取率往上推。\n\n**第三层：为什么分段越多，反而越需要高起始水温？** Gagné 同时提醒，真正决定流速和溶解的不是壶里显示的温度，而是粉层里**浆的温度**（RT5 讲过）。除了滤杯材质和室温，**分段次数越多，粉层暴露在空气里散热的机会越多，浆温往往掉得更低**。\n\n**第四层：落回你的 Devoción 冰冲。** 你的冰冲配方用 30 g 粉，只配 230 g 热水（按热水算粉水比只有 1:7.7），再加上现在要测 5 段注水，浆温本来就比少段热冲掉得更快。这里把壶温定在 **95 °C**，不是为了「烫出厚重感」，而是给这 230 g 热水足够的溶解速率，让它在 2:50–3:10 内稳稳走到足够的萃取率，不至于掉进偏酸、单薄的萃取不足区。今天配方不加新变量，先把 5 段这杯测完。",
      "takeaways": [
        "UC Davis（2020，Scientific Reports）证实：当浓度（TDS）与萃取率（EY）固定时，87 °C、90 °C、93 °C 滴滤出的咖啡在感官上几乎无差别。",
        "平时换水温觉得味道大变，是因为研磨粗细和总时间没跟着动，最终的 EY 和 TDS 跑到了不同位置；水温还通过降低水的黏度（沸水比室温水低约 70%）加快穿透粉层的流速（Coffee ad Astra）。",
        "分段越多，粉层浆温掉得越快；Devoción 冰冲只用 230 g 热水且分 5 段，维持 95 °C 是为了保证足够的萃取速率，守住低酸、饱满的落点。"
      ],
      "try_today": "1. 冰冲配方照旧，不加新变量：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g，5 段注水。先把 5 段这杯测完，再决定下一步调刻度还是调段数。\n2. 先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:05 第 2 段：注到 105 g，然后等。\n   - 1:05–1:30 第 3 段：注到 150 g，然后等。\n   - 1:30–1:55 第 4 段：注到 190 g，然后等。\n   - 1:55 起第 5 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 注水间隙记得把水壶放回底座保温，别让第 4、5 段时水温掉太多——5 段本身散热就比 4 段快。\n4. 喝完发我：总时间、收尾还干不干苦、醇厚度一句、评分 1–5。超过 3:10 且收尾干涩，下次调粗到 6.1；变薄、偏酸，下次退回 4 段。",
      "try_big": "照旧 5 段",
      "sources": [
        {
          "label": "Batali, Ristenpart & Guinard · Brew temperature, at fixed brew strength and extraction, has little impact on the sensory profile of drip brew coffee（Scientific Reports 10:16450, 2020；PubMed 33020560）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/33020560/",
          "reliability": "高 · 同行评审期刊论文；今天打开核对摘要：87 °C / 90 °C / 93 °C 固定 TDS 与 EY 对照，水温本身对感官轮廓几乎无显著影响，TDS 与 EY 才是决定因素"
        },
        {
          "label": "Specialty Coffee Association（Peter Giuliano 访谈 William Ristenpart, 2020-10-05）· Just Published: Brewing Temperature and the Sensory Profile of Brewed Coffee",
          "url": "https://sca.coffee/sca-news/read/just-published-brewing-temperature-and-the-sensory-profile-of-brewed-coffee-37dt6",
          "reliability": "高 · 精品咖啡协会官方深度访谈；今天打开核对：Ristenpart 明确解释水温影响萃取快慢，但感官由终点（TDS 与 EY）决定而非路径"
        },
        {
          "label": "Coffee ad Astra（Jonathan Gagné, 2019-10-20）· What Affects Brew Time",
          "url": "https://coffeeadastra.com/2019/10/20/what-affects-brew-time/",
          "reliability": "高 · 天体物理学家撰写的萃取物理学文章；今天打开核对：达西定律、沸水相对室温水黏度低约 70%（密度差约 4%），以及分段越多浆温往往越低"
        }
      ],
      "illustration_prompt": "Hand-drawn editorial comic illustration in ink linework and soft sage-green and warm cream watercolor wash on textured #F4EEE1 sketchbook paper, 16:9 landscape. Generous clean empty cream paper space in the upper-left and upper-center for dialogue bubbles. Lower and right portions: two cute hand-drawn gooseneck kettle characters with expressive eyes—one warm terracotta-tinted steaming kettle walking briskly on a short steeper winding pebble path, and one calm sage-green kettle strolling steadily on a longer gentler path—both arriving together at the exact same cozy smiling ceramic coffee cup waiting at a small garden finish line with a tiny waving flag. Gentle coffee aroma swirls rising from the cup. Playful editorial sketchbook style, ink lines with soft watercolor washes. Strictly no text, no letters, no numbers, no speech bubbles drawn in the image.",
      "image_alt": "手绘水彩漫画：两只带笑脸的细嘴手冲壶——左边暖陶土色热壶、右边灰绿色温壶——沿着两条不同的鹅卵石小路往上走，最后同时到达山坡顶上同一只冒着金色香气、插着小红旗的陶瓷咖啡杯。左上和中上大面积奶油纸色留白给气泡。",
      "bubbles": [
        {
          "text": "93 °C 和 87 °C 冲咖啡，\n风味真会走两条路？",
          "x": 4,
          "y": 6,
          "tail": "left"
        },
        {
          "text": "只要 **TDS 和萃取率** 落到同一点，\n终点几乎尝不出差别",
          "x": 22,
          "y": 34,
          "tail": "left"
        }
      ],
      "gradient": {
        "label": "水温在手冲里的真实角色",
        "steps": [
          {
            "label": "87 °C：黏度略高、溶解稍慢 → 需更细研磨或更长时间",
            "color": "#9CAF94"
          },
          {
            "label": "93–95 °C：黏度更低、溶解更快 → 适合少热水 / 多分段冰冲",
            "color": "#C58962"
          },
          {
            "label": "同一终点（TDS & EY）：感官轮廓几乎一致（UC Davis 2020）",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-19.png",
      "tag": ""
    },
    {
      "date": "2026-12-20",
      "code": "FD5",
      "branch": "滤杯与滤纸",
      "level": "深入",
      "lesson_no": 77,
      "title": "平底滤杯为什么更容易甜？滤杯形状改的不是流速，是整块粉层的受水均匀度",
      "summary": "UC Davis 咖啡中心（Frost 等，2019）发现，平底和半锥形滤篮冲出的咖啡在感官上差异显著——半锥形浓度（TDS）更高、容易放大烟熏与焦木味，平底滤篮则更甜；影响甚至不亚于小幅调研磨粗细。Jonathan Gagné 进一步把 V60 和平底滤杯拉到同一浆温（88 °C）、同一浓度（1.34% TDS）与同一平均萃取率（19.9% EY），平底依然更甜少灰苦——秘密在于粉层厚薄均匀、半路旁路更少。你手上的 Blue Bottle 滤杯正是平底结构，天生偏向你喜欢的低酸、饱满、柔和。今天配方不加新变量，继续把 5 段冰冲测完。",
      "body": "**第一层：UC Davis 的实证——滤杯形状的权重，不亚于小幅调研磨粗细。** 1908 年 Melitta 发明平底滤杯，1937 年又推出主打更快的锥形滤杯，两派争了快一百年。2019 年，UC Davis 咖啡中心的 Scott Frost 等人在 *Journal of Food Science* 发表对照研究（PubMed 31269246；SCA Coffee Decoded 2026-11-09 解读），把平底与半锥形滤篮、烘焙度、研磨粗细放在一起，用专业感官团队和 85 名消费者测试。结果很直接：单靠滤杯形状就能喝出显著差异（P < 0.05，N = 45），有时甚至大于小幅调整研磨粗细的差别；半锥形冲出的浓度（TDS）显著更高，容易放大烟熏、烟草等尖锐气息，而**平底滤篮整体更甜**。此外，滤杯形状还和烘焙度（在酸感、苦感、浆果、柑橘等 6 项风味上）以及研磨粗细（苦感、花香）存在显著交互。\n\n**第二层：底层物理——为什么同 TDS、同萃取率，平底还是更甜？** 天体物理学家 Jonathan Gagné（Coffee ad Astra，2020）做过一次极其干净的对照：同一支豆子、1:17 粉水比、同注水节奏，通过微调壶温把 V60 和平底滤杯（Stagg [X]）的粉层浆温都稳在 88 °C。最后折光仪测得两杯的浓度（1.34% TDS）和平均萃取率（19.9% EY）完全一模一样，但 V60 喝起来几乎没有甜感、尾韵发灰，平底滤杯却甜润顺口。核心差别不在“平均萃取率”，而在**萃取均匀度**：\n- **锥形滤杯**：粉层上宽下尖。水还没穿过底部厚粉，就可以从半腰的斜壁滤纸提前逃走（半路旁路）。结果是上层和边缘被过度冲刷（局部萃取过度、带出干涩灰苦），最底端尖角处的粉反而受水不足（局部萃取不足、带出尖酸）。哪怕平均数字相同，杯里其实是“一部分过萃 + 一部分欠萃”的混合。\n- **平底滤杯**：粉层是一块厚薄接近的圆柱饼，水从上往下走过的路径长度更一致，半路从侧壁逃走的比例更低，整块粉层的受水均匀度高得多——于是甜感更干净，尾韵少干苦。\n\n**第三层：落回你的 Blue Bottle 滤杯和今天这杯冰冲。** 你手上的 Blue Bottle 滤杯就是平底结构，天生站在你喜欢的「低酸、丝滑饱满、柔和」这一边。想把平底的优势吃满，关键只有两件小事：倒粉后轻轻铺平（让圆柱饼厚薄一致），以及用你现在正在测的 5 段低水位注水（别让水位淹过粉层太高、减少侧壁旁路）。\n\n**第四层：今天这杯怎么冲？** 11/21 之后还没有新的冲煮记录，今天继续不加新变量，把 Devoción 冰冲 5 段照旧测完（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标总时间 2:50–3:10）。今天已经是这袋豆子养豆第 38 天，风味和甜感会慢慢往下走，尽快喝完，也可以顺手想想下一袋想试什么豆。",
      "takeaways": [
        "UC Davis（Frost 等，2019，Journal of Food Science）实测：平底与半锥形滤篮的感官差异显著（P < 0.05），半锥形 %TDS 更高且放大烟熏味，平底滤篮整体更甜。",
        "Coffee ad Astra（Gagné，2020）在同浆温（88 °C）、同 TDS（1.34%）、同平均 EY（19.9%）下对比发现平底依然更甜少灰苦——因为平底粉层厚薄一致、半路旁路更少，萃取更均匀。",
        "Blue Bottle 平底滤杯天生契合低酸、饱满、柔和的口味；铺平粉层 + 5 段低水位注水能把平底均匀萃取的优势发挥出来。"
      ],
      "try_today": "1. 冰冲配方照旧，不加新变量：S3 刻度 5.9 / 粉重 30 g / 分享壶里 120 g 冰 / 95 °C 热水共 230 g，5 段注水。倒粉后轻轻晃平粉层，让平底滤杯里的粉饼厚薄一致。\n2. 先按 Timer：\n   - 0:00–0:40 闷蒸：开头约 10 秒注到 60 g，然后等。\n   - 0:40–1:05 第 2 段：注到 105 g，然后等。\n   - 1:05–1:30 第 3 段：注到 150 g，然后等。\n   - 1:30–1:55 第 4 段：注到 190 g，然后等。\n   - 1:55 起第 5 段：注到 230 g，等滴滤结束，记下总时间，摇匀。\n3. 注水时尽量绕中心温和画圈，不要直接把水流冲在滤纸侧壁上，减少侧壁旁路。\n4. 喝完发我：总时间、收尾还干不干苦、醇厚度一句、评分 1–5。超过 3:10 且收尾干涩，下次调粗到 6.1；变薄、偏酸，下次退回 4 段。",
      "try_big": "照旧 5 段",
      "sources": [
        {
          "label": "Frost, Ristenpart & Guinard · Effect of Basket Geometry on the Sensory Quality and Consumer Acceptance of Drip Brewed Coffee（Journal of Food Science, 2019；PubMed 31269246）",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31269246/",
          "reliability": "高 · 同行评审期刊论文；今天打开核对摘要：半锥形与平底滤篮感官差异显著（P < 0.05，N = 45），半锥形 %TDS 更高，平底更甜，且与烘焙度（6 项风味）、研磨粗细（苦感、花香）存在显著交互"
        },
        {
          "label": "Specialty Coffee Association（Laurel Carmichael / Peter Giuliano, 2026-11-09）· Coffee Decoded: Flat vs. Conical Coffee Filters: Does Basket Shape Change Taste?",
          "url": "https://sca.coffee/sca-news/coffee-decoded-24-filter-basket-brewing-shape-flavor",
          "reliability": "高 · 精品咖啡协会官方专栏；今天打开核对：梳理 1908 平底 / 1937 锥形滤杯历史，解读 UC Davis 85 人消费者测试——平底偏甜、锥形浓度更高且放大烟熏/烟草味"
        },
        {
          "label": "Coffee ad Astra（Jonathan Gagné, 2020-12-09）· Brewing with the Fellow Stagg [X] Dripper",
          "url": "https://coffeeadastra.com/2020/12/09/brewing-with-the-fellow-stagg-x-dripper/",
          "reliability": "高 · 天体物理学家撰写的萃取物理学实测；今天打开核对：V60 与平底滤杯同浆温（88 °C）、同 TDS（1.34%）、同 EY（19.9%）对照下，平底仍更甜少灰苦，源于粉层厚度更均匀、半路旁路更少"
        }
      ],
      "illustration_prompt": "Hand-drawn editorial comic illustration in ink linework and soft sage-green and warm cream watercolor wash on textured #F4EEE1 sketchbook paper, 16:9 landscape. Generous clean empty cream paper space across the entire upper-left and upper-center area for overlaid dialogue bubbles. Lower and right portions: two cute hand-drawn pour-over coffee dripper characters side by side in playful cutaway view—a flustered conical V-shaped dripper with water droplets slipping out halfway down its sloped sides leaving the pointy bottom tip dry, next to a calm smiling white flat-bottom ceramic dripper with an even flat coffee bed and gentle water streams flowing straight through into a glowing amber glass server. Strictly no text, no letters, no numbers, no speech bubbles drawn in the image.",
      "image_alt": "手绘水彩漫画：左侧是略显慌张的锥形滤杯，水珠从斜壁半腰偷跑、底部尖角堆积；右侧是微笑的白色平底陶瓷滤杯，平坦均匀的咖啡粉层被水流笔直穿过，落入下方暖琥珀色发光的玻璃分享壶。左侧大面积奶油纸色留白给气泡。",
      "bubbles": [
        {
          "text": "同一支豆、同套参数，\n平底和锥形真会差很多？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "平底让粉层 **厚薄均匀**，\n水不偷跑，甜感更稳！",
          "x": 3,
          "y": 46,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "滤杯几何怎么改变一杯咖啡",
        "steps": [
          {
            "label": "锥形滤杯：上宽下尖、半路旁路多 → 浓度略高但易两极分化",
            "color": "#C58962"
          },
          {
            "label": "平底滤杯：粉层厚薄一致、路径均匀 → 局部过萃/欠萃少",
            "color": "#9CAF94"
          },
          {
            "label": "杯中落点：甜感更干净、尾韵少干涩（UC Davis 2019 & Gagné 2020）",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-20.png",
      "tag": ""
    },
    {
      "date": "2026-12-21",
      "code": "RO6",
      "branch": "烘焙与养豆",
      "level": "深入",
      "lesson_no": 78,
      "title": "把豆子冻进冰箱，到底冻住了什么？低温按下的不是「冰冻」，是老化时钟的慢放键",
      "summary": "烘焙豆在室温下本来就是固体，放进冷冻室并不是把它「冻成冰」，而是用低温把氧化与脱气的化学时钟大幅放慢：Christopher Hendon 指出温度每降 10 °C，豆内多数老化反应速率约减半；按阿伦尼乌斯方程推算，−18 °C 家用冷冻下 90 天才约等于 25 °C 室温 1 天（SCA 研究也证实 −25 °C 显著放缓脱气）。更有意思的是，Uman 与 Hendon 等人（2016，Scientific Reports）实测发现，降温到 −19 °C 会让豆子研磨后的粒径分布明显变窄、众数粒径更小——20 °C 到 −19 °C 正是变化最大的一段。真正会毁掉冻豆的不是冷，而是反复开袋带来的氧气与温差。",
      "body": "**第一层：咖啡豆其实「冻不住」，低温按的是化学反应的慢放键。** 化学家 Christopher Hendon 提醒过一个常见误解：烘焙豆在常温下本来就是固体，含水率极低，放进冷冻室并不是像冰块那样「结冰」，而是把豆子降到 −18 °C 左右的低温。他给出过一条好记的规律：**温度每降低 10 °C，豆子内部大多数化学反应（脂质氧化、挥发性香气分子降解、CO₂ 脱气）的速率大约减半**。Michael Cameron 按阿伦尼乌斯方程做过换算（Manchester Coffee Archive 2022 汇总）：在家用冷冻室约 **−18 °C** 下，豆子放 **90 天** 的老化程度，大约才相当于在 **25 °C 室温** 下放 **1 天**；若降到商用 **−30 至 −40 °C**，等效倍数可达约 **237 倍**。SCA 的研究也印证，新鲜烘焙豆存放在 **−25 °C** 时，脱气速率会显著放缓（Perfect Daily Grind, 2025-09-11）。换句话说，冷冻不会让已经老化的豆子返老还童，但它能把风味「定格」在入冻那一天。\n\n**第二层：为什么不少咖啡师喜欢「直接冻磨」？低温改变了豆子的脆性与粒径分布。** 2016 年，Uman、Colonna-Dashwood、Perger 与 Hendon 等人在 *Scientific Reports*（6:24483）发表了一项经典实验：用同一支萨尔瓦多豆，在 **20 °C（室温）、−19 °C（家用冷冻）、−79 °C（干冰）和 −196 °C（液氮）** 四个温度下研磨并测粒径分布。结果显示：**豆子越冷，磨出的粒径分布越窄、众数粒径越小**——从室温降到 −200 °C 时众数粒径缩小了 **31%**，且**粒径分布变窄幅度最大的一段，恰恰就在 20 °C 到 −19 °C 之间**。常温研磨的曲线在约 **9.5 μm** 处有一个明显凸肩，而降温到 −19 °C 后分布更接近对称窄峰，研究者推测豆内部分组分在 20 °C 与 −19 °C 之间经历了脆性/碎裂转变。粒径更均匀，意味着手冲时「大颗粒萃取不足、细粉萃取过度」的拉扯变小，甜感和柔和度更容易稳住。\n\n**第三层：真正伤豆的不是低温，是反复开袋的氧气与解冻后的加速老化。** 烘焙豆是多孔结构，业内（George Howell、Manchester Coffee Archive、ST. ALi，见 PDG 2025-09-11）的实操共识有三点：\n1. **尽量密封、少留空气**：原袋的单向排气阀挡不住长期缓慢的氧气渗入。短期（1–2 周）用密封单份管或挤干空气的密封袋即可，存放超过一个月最好抽真空。\n2. **别反复拿出又塞回**：每次开袋进出冷热空气都会带入氧气与温度波动，所以业内最推崇按单次粉重分装冻存。\n3. **取出后怎么用**：关于冷凝水，Manchester Coffee Archive 实测发现水珠主要结在包装外壁而非豆子表面，但 Mat North 等人观察到**解冻回到室温的豆子似乎比未冻过的豆子老化更快**。因此最稳妥的做法是：要么只取出接下来一两天要喝的量密封回温，要么干脆分装单份、取出直接冻磨（因为冻豆更脆、磨出的粉更细，手冲时刻度通常要比平时略调粗 1–2 格试探）。",
      "takeaways": [
        "低温按的是化学时钟慢放键：温度每降 10 °C，豆内老化反应速率约减半；−18 °C 家用冷冻下约 90 天 ≈ 25 °C 室温 1 天（阿伦尼乌斯方程推算），SCA 亦证实 −25 °C 显著放缓脱气。",
        "Uman & Hendon 等（2016，Scientific Reports）实测：豆子越冷，研磨粒径分布越窄、众数粒径越小（至 −200 °C 缩小 31%），且分布变窄最明显的一段就在 20 °C 到 −19 °C 之间。",
        "冻豆最怕反复开袋接触氧气与温差；解冻后老化往往偏快，回温后只取短期要喝的量，或单份分装、取出直接冻磨（刻度略调粗）。"
      ],
      "try_today": "旅途中安心玩就好，家里那两袋豆子在冷冻室里已经按下「暂停键」了。等 1 月回来准备开喝时，记住两条小原则：1）别整袋反复拿进拿出，先取接下来几天要喝的量；2）如果好奇直接冻磨的差别，取出立刻磨、把 S3 刻度比平时略调粗 1–2 格试探，看看甜感和收尾会不会更干净。路上喝到喜欢的手冲，随时发我一句豆名和感受就行。",
      "try_big": "旅途安心玩",
      "sources": [
        {
          "label": "Uman, Colonna-Dashwood, Perger, Hendon 等 · The effect of bean origin and temperature on grinding roasted coffee（Scientific Reports 6:24483, 2016）",
          "url": "https://www.nature.com/articles/srep24483",
          "reliability": "高 · Nature 旗下同行评审开放获取论文；今天打开核对：实测 20 °C / −19 °C / −79 °C / −196 °C 研磨粒径，证实低温使粒径分布更窄、众数粒径缩小（至 −200 °C 降 31%），且分布变窄最大变化发生在 20 °C 至 −19 °C 之间"
        },
        {
          "label": "Manchester Coffee Archive（Tom Finch, 更新于 2022-07-28）· What We Know About Freezing Coffee Beans",
          "url": "https://manchestercoffeearchive.com/freezing-coffee/",
          "reliability": "高 · 冻豆研究汇编（引用 Christopher Hendon 访谈与 Michael Cameron 阿伦尼乌斯方程推算）；今天打开核对：每降 10 °C 反应速率约减半，−18 °C 约 90 天等效 25 °C 室温 1 天、−30~−40 °C 约 237 天，以及解冻冷凝与回温后老化加速观察"
        },
        {
          "label": "Perfect Daily Grind（2025-09-11）· Are we still freezing coffee?",
          "url": "https://perfectdailygrind.com/2025/09/freezing-roasted-coffee-best-practices/",
          "reliability": "中高 · 精品咖啡行业媒体深度报道（访谈 George Howell、Tom Finch、ST. ALi）；今天打开核对：引用 SCA 研究证实 −25 °C 显著放缓脱气，并梳理单向排气阀局限、单份分装与直接冻磨实践"
        }
      ],
      "illustration_prompt": "Hand-drawn editorial comic illustration in ink linework and soft sage-green and warm cream watercolor wash on textured #F4EEE1 sketchbook paper, 16:9 landscape. Generous clean empty cream paper space across the entire upper-left and upper-center area for overlaid dialogue bubbles. Lower and right portions: a cozy split-scene with two cute hand-drawn roasted coffee bean characters. On the right-center, a happy smiling coffee bean tucked neatly inside a sealed transparent pouch resting on gentle pale-blue frost crystals with a calm paused hourglass beside it, looking peaceful and fresh. Farther right, a slightly flustered coffee bean outside an open bag with big cold condensation water droplets forming on its surface as warm air meets the cold bean. Playful neighborhood cafe sketchbook warmth, delicate ink outlines, soft watercolor washes. Strictly no text, no letters, no numbers, no speech bubbles drawn in the image.",
      "image_alt": "手绘水彩漫画：右侧两颗可爱的咖啡豆小人，一颗笑眯眯地躺在密封透明袋与淡蓝冰花里、旁边立着沙漏象征老化减速；另一颗在敞开的袋口挂着冷凝水珠一脸委屈。左侧大面积暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "把豆子放进冷冻室，\n真的不会冻坏风味吗？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "低温按下的是 **老化慢放键**，\n密封好、别反复开袋就行！",
          "x": 3,
          "y": 46,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "冷冻如何改写豆子的「时间」与「脆性」",
        "steps": [
          {
            "label": "室温 25 °C：氧化与脱气全速运转，香气逐周走低",
            "color": "#C58962"
          },
          {
            "label": "家用冷冻 −18 °C：老化速率约慢 90 倍，风味定格在入冻那天",
            "color": "#9CAF94"
          },
          {
            "label": "直接冻磨：豆子更脆、粒径分布更窄（20 °C → −19 °C 变化最大）",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-21.png",
      "tag": ""
    },
    {
      "date": "2026-12-22",
      "code": "VA5",
      "branch": "豆种",
      "level": "深入",
      "lesson_no": 79,
      "title": "全世界的阿拉比卡，骨子里都带一半罗布斯塔？从 35 万年前的基因瓶颈，到 F1 杂交种如何兼顾好喝与抗病",
      "summary": "上一节豆种课聊过带罗布斯塔血统的 Castillo，但从基因组看，整个阿拉比卡（Coffea arabica）物种本来就是罗布斯塔（C. canephora）与尤金尼奥伊德斯（C. eugenioides）的天然杂交后代。Salojärvi 等人（Nature Genetics, 2024）通过染色体级测序指出，这次奠基性异源四倍体事件发生在约 35 万–61 万年前，随后经历了多次驯化前群体瓶颈；再加上近几百年从也门经少数几株传遍全球（铁皮卡、波旁两大支系），商业阿拉比卡的遗传多样性在世界主要农作物里低得惊人——好喝却极怕叶锈病与升温。近年兴起的 F1 杂交种（World Coffee Research, 2019）把遗传距离远的两个亲本直接杂交，借「杂种优势」首次打破「抗病 vs 90+ 风味」的二选一。",
      "body": "**第一层：阿拉比卡本来就是「混血」，但基因池窄得惊人。** 占全球约 60% 产量的阿拉比卡（*Coffea arabica*）并不是独立演化出来的二倍体，而是由二倍体（$2n=22$）的**罗布斯塔（*C. canephora*）**与**尤金尼奥伊德斯（*C. eugenioides*）**自然杂交并全基因组加倍形成的异源四倍体（$2n=4x=44$）。2024 年 4 月，Salojärvi 等人在 *Nature Genetics* 发表染色体级基因组分析：这次奠基性多倍化事件发生在约 **35 万–61 万年前**，两个亚基因组结构高度保守，没有明显的全局亚基因组优势；此后物种又经历了多次驯化前群体瓶颈，野生种质与栽培种祖先大约在 **3.05 万年前**分化。到了 15–16 世纪也门开始人工栽培后，历史又把瓶口拧得更紧：约 1600 年流传的「七粒种子」进入印度，17 世纪荷兰人在东南亚种出**铁皮卡（Typica）**（1706 年一株运往阿姆斯特丹，1723 年再传入加勒比），法国人则另在留尼汪岛种出**波旁（Bourbon）**。全世界绝大多数商业精品豆，几乎都是这寥寥几株的近亲后代（World Coffee Research, 2020/2024）。\n\n**第二层：基因太窄的代价——精致、好喝，却极度怕病。** 铁皮卡与波旁后代风味干净、甜感圆润、醇厚度舒服，但因为缺乏抗病等位基因，一旦碰上咖啡叶锈病（coffee leaf rust）或气候升温，整片庄园就会大幅减产。过去几十年，育种家主要依靠自然出现的「帝汶杂交种」（Timor Hybrid，阿拉比卡再与罗布斯塔回交的后代，VA4 聊过的哥伦比亚 Castillo 就源自这条线）把抗病片段引入，但它往往在抗病和杯测风味之间反复拉扯，选育周期也动辄二三十年。\n\n**第三层：F1 杂交种怎么打破「抗病 vs 好喝」的死局？** World Coffee Research（2019）解释了另一条思路：不再在狭小的近亲圈里反复选育，而是挑选两株**遗传距离足够远**的亲本——例如一株高产抗病的商业栽培种，配上一株保留丰富基因的埃塞俄比亚野生或半野生种质——人工杂交后只种**第一代（F1）**。因为同时集齐了双亲的完整基因组合，F1 会表现出强烈的**杂种优势（hybrid vigor）**：产量高于双亲、对叶锈病和病虫害耐受度更高，而且**可以在免疫叶锈病的同时在杯测中拿到 90 分以上**。它唯一的现实门槛是**不能由咖农自行留种**：F1 结出的种子（F2 代）会发生剧烈的显隐性性状分离，长出来的树高矮强弱参差不齐，因此必须靠专业苗圃用无性繁殖供苗，前期买苗成本更高。对爱喝低酸、丝滑饱满、柔和甜感的杯子来说，像 Centroamericano、Starmaya、Milenio 这类 F1 杂交种，往往既稳又有饱满甜感，值得留意。",
      "takeaways": [
        "阿拉比卡本身就是异源四倍体混血（44 条染色体 = 罗布斯塔 22 + 尤金尼奥伊德斯 22）；Salojärvi 等（Nature Genetics, 2024）定年该奠基事件在 35 万–61 万年前，野生与栽培祖先约 3.05 万年前分化。",
        "多次史前群体瓶颈叠加近几百年「少数几株传天下」（铁皮卡、波旁两大支系），让商业阿拉比卡的遗传多样性低于几乎所有主要农作物，这是它好喝却娇气怕叶锈病的底层原因。",
        "F1 杂交种通过杂交遗传距离远的双亲，用「杂种优势」同时拿到高产、抗叶锈病与 90+ 杯测风味；代价是 F2 代会性状分离、不能自行留种，必须靠专业苗圃繁殖。"
      ],
      "try_today": "旅途中逛咖啡馆买手冲或看豆袋时，可以顺手瞄一眼「品种（Variety）」那一栏：如果遇到写着 F1 Hybrid、Centroamericano、Starmaya 或 Milenio 的豆子，不妨点一杯试试，感受一下它把抗病育种和饱满甜感、干净收尾揉在一起的本事；在法国街头看到「波旁（Bourbon）」这个经典名字，也能想起当年正是法国人在留尼汪岛种出了这条传遍世界的支系。喝到喜欢的手冲，随时发我一句豆名和感受就行。",
      "try_big": "留心品种栏",
      "sources": [
        {
          "label": "Salojärvi 等 · The genome and population genomics of allopolyploid Coffea arabica reveal the diversification history of modern coffee cultivars（Nature Genetics 56, 2024-04-15）",
          "url": "https://www.nature.com/articles/s41588-024-01695-w",
          "reliability": "高 · Nature Genetics 同行评审开放获取论文；今天打开核对：确认阿拉比卡为 C. eugenioides 与 C. canephora 的异源四倍体（2n=4x=44），奠基多倍化约 35 万–61 万年前，野生与栽培祖先分化约 3.05 万年前，以及铁皮卡/波旁栽培传播瓶颈"
        },
        {
          "label": "World Coffee Research（2019-09-10）· F1 Hybrids Explainer",
          "url": "https://worldcoffeeresearch.org/news/2019/f1-hybrids-explainer",
          "reliability": "高 · 全球咖啡育种科研非营利机构官方说明；今天打开核对：解释 F1 杂交种的杂种优势（高产、抗叶锈病且可杯测 90+ 分）及 F2 代性状分离、需专业苗圃繁殖的现实门槛"
        },
        {
          "label": "World Coffee Research（2024-02-07）· New, more complete arabica genome to allow for effective variety development",
          "url": "https://worldcoffeeresearch.org/news/2024/new-arabica-genome",
          "reliability": "高 · 行业权威科研机构通报（引述 IGA 意大利基因组研究团队 174 份样本分析）；今天打开核对：印证阿拉比卡物种整体遗传多样性极低，部分栽培种多样性来自罗布斯塔杂交导入片段"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左上大面积留白给气泡）：右侧上方两颗带表情的咖啡豆（圆胖的罗布斯塔举着小绿叶盾牌、纤细的尤金尼奥伊德斯举着小白花），藤蔓汇进一只窄口玻璃沙漏瓶颈，里面一株小小的阿拉比卡幼苗紧张地看着飘过的锈色斑叶；右下方陶盆里一株笑眯眯、枝叶茂盛挂满红果的 F1 杂交咖啡树。图内无字。",
      "image_alt": "手绘水彩漫画：右侧两颗带表情的亲本咖啡豆（圆润的罗布斯塔与纤细的尤金尼奥伊德斯）经藤蔓汇入窄口玻璃瓶颈里的一株小阿拉比卡幼苗，旁边飘着一片锈色小叶；右下方陶盆里长着一株茂盛挂满红果的 F1 杂交咖啡树。左侧大面积暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "阿拉比卡这么好喝，\n为什么动不动就怕病又怕热？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "几百年 **基因瓶颈** 让它几乎全是近亲；\n拉远亲本做的 **F1 杂交种** 正打破这个死局！",
          "x": 3,
          "y": 46,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "阿拉比卡的「基因瓶颈」与 F1 杂交种的破局",
        "steps": [
          {
            "label": "35–61 万年前：罗布斯塔 × 尤金尼奥伊德斯天然杂交成异源四倍体",
            "color": "#C58962"
          },
          {
            "label": "近几百年瓶颈：铁皮卡/波旁寥寥数株传全球，好喝却极怕叶锈病",
            "color": "#9CAF94"
          },
          {
            "label": "F1 杂交种：拉远双亲基因距离，借杂种优势兼得抗病与 90+ 风味",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-22.png",
      "tag": ""
    },
    {
      "date": "2026-12-23",
      "code": "OR6",
      "branch": "产区",
      "level": "深入",
      "lesson_no": 80,
      "title": "「风土」不是玄学，也不是「火山土」：决定产区风味的核心，其实是温度拉慢的成熟时钟",
      "summary": "很多人一提咖啡产区风土（Terroir），先想到「火山土」和神秘矿物质，但 Williams 等人（Foods, 2022）的综述指出：只要水分和养分能靠农艺补足，土壤类型对咖啡风土的影响其实远小于气候与海拔。真正拉出产区风味差距的核心变量是「成熟期气温」——哪怕只差 2.5 °C，就足以显著改变感官评分与咖啡等级。Ahmed 等人（Frontiers in Plant Science, 2021）系统回顾 73 篇研究也确认：海拔升高（降温）普遍提升感官表现与酸质，而过度强光（缺乏适当遮阴）普遍拉低品质。凉爽慢熟会多攒绿原酸与脂质，把风味推向柑橘花香；温暖或中海拔则把酸质收柔和，留出巧克力与坚果的圆润醇厚。",
      "body": "**第一层：风土里真正唱主角的不是土壤，而是「成熟期温度」。** 聊到产区风土（Terroir），咖啡袋上常把「火山土壤」写得很浪漫，但 Williams 等人（*Foods*, 2022）在系统综述里泼了一盆清醒的水：**土壤类型对咖啡风土的影响其实排在后面**——它主要通过保水力和养分间接影响树体生长，而这两项往往能靠灌溉与施肥补足，不同土质对杯测风味的独立影响至今缺乏一致结论。真正把同一品种拉出截然不同风味的，是**咖啡樱桃成熟期的气温**：气温越低，果实发育越慢；哪怕温度只差 **2.5 °C**，就足以显著改变杯测分数和咖啡等级。这也解释了为什么不能只死盯豆袋上的海拔数字——**遮阴（荫栽）**同样在调温度：在偏低海拔，遮阴树靠降温拉长成熟期，普遍能提升豆子品质；可到了本来就够凉的高海拔，过度遮阴反而会因为光照不足拖累风味（Williams 等, 2022）。海拔、纬度、微气候与遮阴，底层调的其实是同一根旋钮：**成熟速度**。\n\n**第二层：成熟慢一点，生豆里到底多攒了什么？** Ahmed 等人（*Frontiers in Plant Science*, 2021）系统梳理了 73 篇环境因子与咖啡品质的实证研究，发现证据最一致的两条规律就是：**海拔升高普遍提升感官表现**（13 篇感官研究里 12 篇呈正向，其中 4 篇明确观察到酸质随海拔上升），而**光照过强（缺乏适当遮阴）普遍拉低感官表现**。落到化学分子上，Williams 等人（2022）汇总拉曼光谱与 GC-MS 等分析指出：高海拔凉爽慢熟的生豆，**绿原酸（chlorogenic acids）与脂质**含量更高，杯中风味向**柑橘酸、花香、蔗糖甜**倾斜，同时**巧克力与杏仁调性下降**；相反，过暖快熟的环境容易积累带来**青草、泥土与苦味**的化合物。还有个反直觉的细节：高海拔慢熟豆的咖啡因含量其实可能更高，但喝起来反而不觉得那么苦——因为慢熟同时攒下的芳香与甜感前体把苦感稀释、柔化了。\n\n**第三层：为什么风土还必须算上「处理法」？以及对你挑豆的启发。** Williams 等人（2022）强调，咖啡的风土不是只停在枝头上——**采后处理法**本身常常就是当地气候逼出来的选择（干热少雨的产区天然适合日晒，潮湿多雨的高地更依赖水洗），而且烘焙度、研磨粗细和冲煮方式都会放大或遮盖风土。对喜欢**低酸、丝滑饱满、柔和**的你来说，挑豆时完全不必迷信「海拔越高越好」：2,000 m 以上的高山埃塞或肯尼亚水洗，往往把柑橘花香与明亮酸质推得很尖锐；反而是**中海拔（约 1,200–1,700 m）的哥伦比亚、中美洲，或纬度偏南、气温适中的巴西产区**，搭配水洗或蜜处理，最容易稳稳落在你舒服的焦糖坚果与丝滑醇厚区间。",
      "key_points": [
        "土壤对风土的影响其实远小于气候与海拔；成熟期气温哪怕只差 2.5 °C，就足以显著改变感官评分与等级（Williams 等, 2022）。",
        "73 篇文献系统综述确认两条最一致的规律：海拔升高普遍提升感官表现与酸质；光照过强（缺乏适当遮阴）普遍拉低品质（Ahmed 等, 2021）。",
        "高海拔凉爽慢熟会多攒绿原酸与脂质，推向柑橘花香、减少巧克力杏仁调；低海拔遮阴能靠降温提质，但高海拔过度遮阴反会因缺光拉低品质。",
        "挑低酸、丝滑饱满的豆子不必迷信「海拔越高越好」：中海拔（约 1,200–1,700 m）的哥伦比亚、中美洲或偏南纬度的巴西豆往往更贴合柔和甜感。"
      ],
      "try_today": "旅途中在咖啡馆点手冲或看豆袋时，可以顺手把「产区 + 海拔 + 处理法」放在一起看：想喝柔和圆润、偏巧克力焦糖调，优先选约 1,200–1,700 m 的哥伦比亚、中美洲或巴西豆；如果店里正好有同一产区不同海拔的豆子，不妨点一杯对比，亲自感受「成熟期温度」在杯子里留下的印记。喝到喜欢的，随时发我一句豆名和感受就行。",
      "try_big": "看海拔与产区",
      "sources": [
        {
          "label": "Williams 等 · Does Coffee Have Terroir and How Should It Be Assessed?（Foods 11(13):1907, 2022-06-27）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9265435/",
          "reliability": "高 · Foods 同行评审开放获取综述（PMC9265435）；今天打开核对：确认成熟期温度相差 2.5 °C 即可显著改变感官评分与等级、土壤影响次于气候/海拔、低海拔遮阴正向而高海拔过度遮阴负向、高海拔增绿原酸/脂质与柑橘花香而减巧克力杏仁调、且采后处理法与气候强绑定"
        },
        {
          "label": "Ahmed 等 · Climate Change and Coffee Quality: Systematic Review on the Effects of Environmental and Management Variation on Secondary Metabolites and Sensory Attributes（Frontiers in Plant Science, 2021-10-08）",
          "url": "https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2021.708013/full",
          "reliability": "高 · Frontiers in Plant Science 73 篇文献系统综述；今天打开核对：确认证据最一致的两条规律——海拔升高普遍提升感官表现（13 篇中 12 篇正向、4 篇酸质上升）与过度强光照普遍拉低感官表现"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左侧大面积留白给气泡）：右侧微缩山坡上两颗带表情的红咖啡果——高坡冷雾里围着鼠尾草绿小围巾的一颗守着沙漏和白咖啡花慢慢成熟；低坡暖阳荫栽树下圆润笑眯眯的一颗靠着可可果和迷你温度计。图内无字。",
      "image_alt": "手绘水彩漫画：右侧微缩山坡上，高坡冷雾里围着鼠尾草绿围巾的咖啡果守着沙漏与白花慢慢成熟，低坡暖阳遮阴树下圆润微笑的咖啡果旁放着可可果与迷你温度计；左侧大面积暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "豆袋上总写「火山土」和「2000 米」，\n风土到底是谁在说了算？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "不是土，是 **成熟期温度**！\n降温 **2.5 °C** 就能改写一整杯的酸甜走向。",
          "x": 3,
          "y": 46,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "成熟期温度如何拉出不同产区风味",
        "steps": [
          {
            "label": "高海拔 / 凉爽慢熟：绿原酸与脂质增加 → 柑橘、花香、明亮酸质",
            "color": "#9CAF94"
          },
          {
            "label": "中海拔 / 平衡遮阴：酸质收柔和 → 焦糖、坚果、圆润甜感",
            "color": "#C58962"
          },
          {
            "label": "过暖 / 强光快熟：青草、泥土与苦味化合物增加 → 品质下滑",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-23.png",
      "tag": ""
    },
    {
      "date": "2026-12-24",
      "code": "MA6",
      "branch": "器具维护",
      "level": "深入",
      "lesson_no": 81,
      "title": "刀盘的「一生」：从新刀「磨合」到钝刀「碾碎」，磨豆机里正在发生什么物理变化？",
      "summary": "磨豆机刀盘并不是「一直锋利、某天突然报废」的零件。锋利的刀齿像剪刀，靠剪切力（shear）把豆子切出集中的粒径；变钝后改成挤压（compression），把豆子碾碎成大块粗粉与大量细粉，萃取随之不均（Barista Hustle, 2021）。新刀盘刚出厂时反倒带着微小毛刺：Jonathan Gagné（2019）用 24 磅豆子实测 SSP 刀盘磨合（seasoning），发现平均粒径先往粗移再趋稳，均匀度 Q-factor 从 1.59 ± 0.02 升到 1.76 ± 0.02。对家用手磨（如你的栗子 S3）来说，一年仅磨约 7–11 kg，几年内远到不了钢刀寿命上限，真正要防的是碎石崩刃、受潮生锈与拆装未复位。",
      "body": "**第一层：从「剪切」变成「挤压」——刀盘变钝怎样悄悄毁掉一杯咖啡。** 锋利的刀盘像一把好剪刀，高速交错时靠**剪切力（shear）**把咖啡豆干净利落切开，颗粒大小相对集中，萃取率（EY）容易拉高而不发涩；一旦刀齿变钝，切不动就会退化成**挤压（compression）**——把豆子硬生生碾爆，结果同时崩出大块粗粉（boulders）和大量细粉（fines），粒径分布被拉宽，杯子里自然同时出现萃取不足的尖酸和萃取过度的苦涩（Barista Hustle, 2021）。材料工艺也决定了它的衰退曲线：标准钢刀多采用**油淬硬化（oil-quenched）**，在表面形成坚硬但偏脆的**马氏体（martensite）外壳**、内部保留偏软钢芯（Barista Hustle, 2020）。外层硬壳一旦磨穿，磨损会明显加速；而氮化钛（TiN）或 Red Speed 等涂层能大幅拉长这一进程，但本质上仍是渐进衰退，没有一个「今天还好、明天突然不行」的悬崖。\n\n**第二层：为什么新磨刚拆箱反而不如磨过几袋之后稳？「开刃磨合（Seasoning）」的实测证据。** 新加工出的刀齿边缘常带微米级的尖角和毛刺。天体物理学家 Jonathan Gagné（*Coffee ad Astra*, 2019）给 EG-1 的 SSP 刀盘喂了 **24 磅**咖啡豆做磨合实验，每磨 4 磅用同一批布隆迪水洗波旁拍 12 张照片分析约 **15,000 颗粉粒**。他测出两条很清晰的规律：① 刀齿微角被磨圆后，**平均粒径先往粗方向偏移**，再呈指数级逼近稳定；② 即使平均粒径已经稳定，分布宽度仍在继续收窄——他定义的均匀度指标 **Q-factor**（平均颗粒面积 ÷ 标准差）从磨合前的 **1.59 ± 0.02** 提高到磨合后的 **1.76 ± 0.02**（对比仔细对齐的 EK43 约 1.45–1.61）。所以新磨头几袋豆子刻度悄悄漂移、过一阵反而更甜更稳，不是心理作用，是刀齿完成了微米级磨合。\n\n**第三层：什么时候该换刀盘？家用手磨真正该防的不是「磨太久」。** 商用场景里，Griffiths 等（2018，Barista Hustle 2021 援引）对比 K30 新刀与磨了约 **600 kg** 后的旧刀，细粉峰明显抬高、必须调粗才能守住流速；Barista Hustle（2021）甚至在 EK43 上对比了新刀与只磨了 **300 kg**（仅占厂商标称 6,000 kg 寿命的 5%）的轻度磨损刀盘：激光衍射测粒径和萃取率几乎无统计差异，但杯测里新刀冲出的危地马拉水洗与玻利维亚日晒依然更甜、更干净、醇厚度更饱满（作者也诚实注明，单组对比不能完全排除安装对齐的影响）。落到你的 **Timemore 栗子 S3**：每天手冲 20–30 g，一年不过 **7–11 kg**，几年内都远碰不到钢刀的磨损红线。家用手磨真正容易提前「变钝」或细粉暴增的坑只有三个：**生豆夹杂小石子崩刃、水洗刀盘导致生锈、以及拆开清理后轴心没对齐复位**。另外 Gagné 还抓到一个有趣彩蛋：同一袋豆子密封放了 23 天失水排气后，即使刀盘没动，磨出的粉也变得更细、更散——所以下次觉得同一刻度突然滴滤变慢，别急着怀疑刀盘，先看看是不是豆子放干变脆了。",
      "key_points": [
        "锋利刀盘靠剪切力（shear）切出集中粒径；变钝后退化为挤压（compression），同时崩出粗块与大量细粉，拉宽分布并导致萃取不均（Barista Hustle, 2021）。",
        "标准油淬钢刀外硬（马氏体壳）内软，磨损是渐进的；商用测试显示刀盘远在厂商标称寿命之前就可能出现风味衰退（Barista Hustle, 2020 / 2021）。",
        "Gagné（2019）24 磅磨合实测证实：新刀磨合后平均粒径先微调变粗并趋稳，均匀度 Q-factor 从 1.59 ± 0.02 升至 1.76 ± 0.02。",
        "家用手磨（如栗子 S3）年研磨量仅约 7–11 kg，无需为寿命焦虑；真正伤均匀度的是异物崩刃、水洗生锈与拆装未对齐，豆子放老变脆也会让粉变细。"
      ],
      "try_today": "旅途中在精品咖啡馆看吧台时，可以顺眼留意一下他们手冲用的磨豆机（常见 EK43 或单剂量平刀）；等 1 月回纽约重新开冲你的冷冻豆前，给栗子 S3 做一次干刷清理（别水洗），装回时确认零点刻度手感干脆、没有偏心刮擦感，就能把 S3 的均匀度一直稳在最佳区间。",
      "try_big": "干刷与保对齐",
      "sources": [
        {
          "label": "Jonathan Gagné · Seasoning Grinder Burrs and Grind Quality（Coffee ad Astra, 2019-05-27）",
          "url": "https://coffeeadastra.com/2019/05/27/seasoning-grinder-burrs-and-grind-quality-2/",
          "reliability": "高 · 一线咖啡物理研究者自测 24 磅磨合过程、每点约 15,000 颗粉粒图像分析；今天打开核对：确认平均粒径先变粗再趋稳、Q-factor 从 1.59 ± 0.02 升至 1.76 ± 0.02，以及同一批豆子放 23 天变干变脆后粉会变细变散"
        },
        {
          "label": "Jessica Sartiani & Tom Hopkinson · Cupping with old burrs（Barista Hustle, 2021-07-09）",
          "url": "https://www.baristahustle.com/research-papers/cupping-with-old-burrs/",
          "reliability": "高 · Barista Hustle 实证研究文章（含双因素方差分析与激光衍射粒径数据，并援引 Griffiths 等 2018 K30 600 kg 数据）；今天打开核对：确认剪切 vs 挤压机制、EK43 300 kg 轻度磨损在客观测不出差异前已出现杯测甜感与醇厚度差别"
        },
        {
          "label": "Barista Hustle · How Often to Replace Burrs on a Coffee Grinder?（2020-01-13）",
          "url": "https://www.baristahustle.com/changing-grinder-burrs/",
          "reliability": "中高 · 行业专业教学机构技术解析；今天打开核对：确认油淬钢刀马氏体硬壳 + 软芯结构、TiN/Red Speed 涂层延寿机制与渐进式衰退特征"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左侧大面积留白给气泡）：右侧上下两颗带表情的金属磨豆机刀盘——右上锋利微笑的钢刀盘戴着鼠尾草绿小头带，拿迷你小剪刀把咖啡豆干净剪成均匀小方块；右下略显疲惫的圆钝刀盘举着小木槌把豆子砸碎，崩出大块粗粉和一团黑细粉尘。图内无字。",
      "image_alt": "手绘水彩漫画：右侧上下两颗带表情的金属刀盘，上方锋利微笑的刀盘用小剪刀将咖啡豆整齐剪成均匀小方块，下方圆钝疲惫的刀盘用小木槌把豆子砸成粗块与细粉尘；左侧大面积暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "磨豆机刀盘用久了，\n是一下子报废，还是慢慢变差？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "锋利靠 **剪切**，变钝改 **挤压**！\n家用手磨远不怕磨秃，怕的是 **崩刃、生锈和没对齐**。",
          "x": 3,
          "y": 46,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "刀盘生命周期里的粒径变化",
        "steps": [
          {
            "label": "新刀出厂：微毛刺未磨圆，前几袋刻度略漂移",
            "color": "#C58962"
          },
          {
            "label": "磨合完成（最佳期）：剪切利落，Q-factor 升高、分布最集中",
            "color": "#9CAF94"
          },
          {
            "label": "后期变钝：退化为挤压碾碎，粗块与细粉同时增多",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-24.png",
      "tag": ""
    },
    {
      "date": "2026-12-25",
      "code": "IN6",
      "branch": "行业与文化",
      "level": "深入",
      "lesson_no": 82,
      "title": "精品咖啡的「50 吨分水岭」：为什么小烘焙商一旦做大，杯子里的味道就容易变「安全」？",
      "summary": "很多人觉得小众烘焙商做大或被收购后「变味」是老板变懒了，其实背后是采购、烘焙与渠道三道硬约束。行业数据显示，年产约 50 吨是「本地风土」转向「全国化/销售驱动」的分水岭（Perfect Daily Grind, 2026）；面对生豆价波动与近半货柜船晚点的供应风险（SCA, 2025），再加上大单对滚筒产能与跨机曲线复制的压力（Scott Rao），规模化品牌必然把重心收拢到全年稳定、容错率更高的拼配与中深烘。对你偏好低酸、丝滑饱满来说，这反而是挑豆的好坐标：拼配图稳，微批次图鲜。",
      "body": "**第一层：50 吨分水岭——从「本地熟客」到「不能断货」。** 欧洲烘焙设备商 Diedrich 销售总监 Jamie Banwell 在 Perfect Daily Grind（2026-12-21）的访谈中指出，烘焙商大约在年产 **50 吨**（约 100 万英镑营收）处迎来分水岭：在此之前靠本地社区与口碑就能活得舒服；跨过之后必须建销售团队、铺跨城批发与电商平台，固定成本陡增。与此同时，生豆供应链极度脆弱——2025 年 2 月生豆价一度冲上 **US$4.41/lb**，SCA（2025）引述 Sea-Intelligence 数据显示 **2024 年近一半集装箱船晚点**。小烘焙商卖完几袋季节单品换一款就行，大烘焙商一旦断货就是批发违约，因此必须把主力押在体量大、成分可平滑替换的常年拼配上。\n\n**第二层：物理账本——塞满滚筒，风味就会让路。** 烘焙顾问 Scott Rao 指出，决定一台机器能「烘好」多少豆子的不是滚筒标称容量，而是燃烧器热输出：追求品质时，通常只装标称容量的 **50%–70%**（每小时约 3–3.5 锅，精品浅中烘失重约 14%，深烘可达 20%+）；如果为了赶大单把 15 kg 机器塞满 15 kg，单锅时间会被拉长到 15–20 分钟，香气发闷。跨厂区、换大机型复制曲线时，不同机器的热电偶粗细、位置与气流结构也各不相同（Daily Coffee News），逼着配方往容错率更高的焦糖化、坚果巧克力基调收拢。\n\n**第三层：资本整合与你冰箱里的两袋豆。** 2026 年行业整合仍在加速：Keurig Dr Pepper 180 亿美元收购 JDE Peet's，而你冰箱里冻着的 **Blue Bottle** 也在今年从雀巢易主给瑞幸控股股东（Daily Coffee News, 2026-12-23）。像 Giant Steps 这样全年风味稳如钟表的经典拼配，正是规模化逻辑的产物；而布鲁克林本地的 **Devoción** 则仍踩在区域鲜烘与直采定位上。对你偏爱的**低酸、丝滑饱满、柔和**来说，看懂这道分水岭就能各取所需：日常口粮找大厂或成熟烘焙商的经典拼配图稳定，想换新鲜感时找年产不大、主打当季单品的街坊烘焙商。",
      "key_points": [
        "年产约 50 吨是精品烘焙商从「本地风土」转向「全国化/销售驱动」的分水岭；跨城扩张与平台抽佣会倒逼选豆转向大宗、可替换的常年拼配（Perfect Daily Grind, 2026）。",
        "生豆剧烈波动（2025 年 2 月创 US$4.41/lb 高点）与物流延误（2024 年近一半货柜船晚点）让「不断货」压倒「追稀缺微批次」（SCA, 2025）。",
        "品质烘焙通常只用烘焙机标称容量的 50%–70%（每小时 3–3.5 锅）；扩产塞满滚筒或跨机复制曲线都会把风味推向容错率更高的中深烘焦糖基调（Scott Rao）。"
      ],
      "try_today": "圣诞假期在法国逛街坊咖啡馆时，可以顺手看一眼豆袋或豆架：如果主打 2–3 款全年不变的招牌拼配、多城有分店，多半已经跨过规模化分水岭，点拿铁或深一点的拼配通常最稳；如果豆架上写满小庄园、具体采收季与短短几周的烘焙日期，那就是典型本地微烘焙，值得尝一杯手冲感受在地风格。",
      "try_big": "50 吨分水岭",
      "sources": [
        {
          "label": "Perfect Daily Grind · Why scaling beyond a local market is challenging for specialty coffee roasters（2026-12-21）",
          "url": "https://perfectdailygrind.com/2026/12/scaling-beyond-local-market-coffee-roasters/",
          "reliability": "中高 · 行业专业媒体，采访 Diedrich 欧洲销售总监与欧洲烘焙商；今天打开核对：50 吨扩张分水岭、US$4.41/lb 生豆高点与跨城固定成本"
        },
        {
          "label": "SCA · The Roaster's Dilemma: How to Thrive in an Age of Volatility（2025-12）",
          "url": "https://sca.coffee/sca-news/roast-and-retail-volatility-nov-2025-9dnrd",
          "reliability": "高 · 精品咖啡协会官方文章，源自苏黎世应用科学大学 ZHAW 演讲；今天打开核对：C 市场波动、Sea-Intelligence 2024 年近半货柜船晚点与供应链断档压力"
        },
        {
          "label": "Scott Rao · How to Choose a Roasting Machine（2020-04-08）",
          "url": "https://www.scottrao.com/blog/2020/4/8/how-to-choose-a-roasting-machine",
          "reliability": "高 · 知名烘焙顾问实战指南；今天打开核对：燃烧器热输出决定产能、品质烘焙装填 50%–70%（3–3.5 锅/小时）、失重 14%–20% 与满载拖长至 15–20 分钟"
        },
        {
          "label": "Daily Coffee News · 2026 in Review: Big Coffee Got Even Bigger（2026-12-23）",
          "url": "https://dailycoffeenews.com/2026/12/23/2026-in-review-big-coffee-got-even-bigger/",
          "reliability": "高 · 权威咖啡行业新闻年度盘点；今天打开核对：Keurig Dr Pepper 180 亿美元收购 JDE Peet's、Blue Bottle 易主瑞幸控股股东等 2026 并购格局"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧上下两台带表情的拟人化烘焙机——右上穿鼠尾草绿小围裙的街坊小烘焙机开心地端着木勺里几颗精选咖啡豆；右下体型大得多的工业滚筒烘焙机满头大汗，面前摆满一排一模一样的牛皮纸豆袋，旁边还有一艘小货轮和一块秒表。图内无字。",
      "image_alt": "手绘水彩漫画：右侧上下两台带表情的烘焙机，上方穿鼠尾草绿围裙的社区小烘焙机微笑端着一小勺咖啡豆，下方工业大烘焙机擦着汗面对一排整齐划一的牛皮纸豆袋、小货轮与秒表；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "小众烘焙商一旦做大或被收购，\n为什么味道常变得更「安全」？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "跨过 **50 吨分水岭** 后，\n**不断货、保稳定、扛满载** 成了硬约束，\n配方自然向容错率更高的拼配收拢。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "烘焙商规模化的三层风味重力",
        "steps": [
          {
            "label": "本地微烘焙（<50 吨/年）：追季节微批次，鲜烘直出、风味锋利多变",
            "color": "#9CAF94"
          },
          {
            "label": "跨城扩张期：建销售与批发、防断货，拼配比重上升",
            "color": "#C58962"
          },
          {
            "label": "全国/跨国规模：大宗采购＋跨厂复制，风味收拢为稳定圆润的「安全牌」",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-25.png",
      "tag": ""
    },
    {
      "date": "2026-12-26",
      "code": "EX9",
      "branch": "萃取原理",
      "level": "深入",
      "lesson_no": 83,
      "title": "同样 20% 萃取率，为什么手冲更锋利、浸泡更圆润？从浓度梯度看两套「风味均衡器」",
      "summary": "同样把咖啡冲到 20% 萃取率（EY），手冲滤杯（渗滤）和法压 / 冷萃（浸泡）喝起来完全像两杯豆子——原因不只是滤纸厚薄，而是「浓度梯度」决定的化学比例。浸泡中水越泡越浓，每种物质各自与粉趋于平衡，成杯高度贴合豆子原本的成分丰度；手冲不断用清水顶走浓液，让快溶物质持续高速析出，被明显放大（Coffee ad Astra, 2019；Scott Rao, 2017）。这正是浸泡天然更圆润、低酸，而手冲更容易显得锋利或前酸尾干的底层物理。",
      "body": "**第一层：同一把物理尺子——浓度梯度（Concentration Gradient）。** 烘焙顾问 Scott Rao（2017）指出，水接触咖啡粉后分两步萃取：先冲刷颗粒表面暴露的可溶物，再靠**颗粒内部扩散**把深层可溶物送进水液（意式偏重表面洗脱，手冲与浸泡以内部扩散为主）。扩散快慢遵循 Noyes–Whitney 方程，核心驱动力就是咖啡颗粒内部与周围水液之间的**浓度梯度**——水越清，梯度越陡，溶出越快。\n\n**第二层：浸泡 vs 渗滤，相当于听同一首歌开了两套均衡器。** 天体物理学家 Jonathan Gagné（Coffee ad Astra, 2019）用 30 种不同丰度与溶出速度的模拟化合物，把浸泡和渗滤都冲到相同的 **20.0% 萃取率**（假设豆内总可溶物 28.0%）：\n- **浸泡（Immersion，如法压、冷萃、杯测）**：水一直泡着粉，浆液浓度先快升、后渐进趋平（Scott Rao 举了杯测的例子：9:00–20:00 浓度几乎不再明显变化）。水里某种快溶物质变浓后会自动放慢，但不妨碍其他物质继续扩散，因此最终杯子里的化学比例高度贴合**豆子原本的成分丰度**，整体圆润平衡。\n- **渗滤（Percolation，如手冲滤杯）**：新鲜清水不断进入、浓液持续滴出，浆液浓度一路下降，浓度梯度始终被拉得很陡；结果是**溶出速度快的化合物**被成倍放大，杯子里的化学分布高度偏向「跑得快」的成分（如部分明亮有机酸与挥发香）。\n\n**第三层：滤杯里其实藏着「微浸泡」，也解释了你的口感偏好。** Scott Rao 实测多杯成杯浓度 **1.3%–1.4% TDS** 的 V60 与滴滤，发现滴完后残留在粉床里的液体（粉床保水）并不是教科书以为的几乎 0%，而是仍有 **0.8%–1.3% TDS**。这说明手冲并非绝对纯渗滤——水柱越稳、平底滤杯（比如你用的 Blue Bottle 平底滤杯）受水越均，粉床里的「微浸泡」缓冲就越稳；反之若频繁大水流冲刷或出现通道，纯渗滤放大快溶酸质的效果会被推到极致，容易喝出「入口偏酸、收尾干涩」。对你偏爱的**低酸、丝滑饱满、柔和**来说，看懂这两套均衡器，就明白为什么同样是手冲，稳水位、少剧烈搅动、或偶尔换成浸泡法，都能把锋利的棱角自然磨圆。",
      "key_points": [
        "渗滤（手冲）不断用清水替换浓液、维持高浓度梯度，会明显放大溶出快的化合物；浸泡水液逐渐饱和，各成分趋于平衡，成杯更贴近豆子本身的成分丰度（Coffee ad Astra, 2019）。",
        "浸泡的浆液浓度先快升后渐进趋平（如杯测 9:00–20:00 浓度几乎不变），所以更不易局部过萃、口感天然圆润；渗滤萃取效率更高，但对均匀度更敏感（Scott Rao, 2017）。",
        "Rao 实测 1.3%–1.4% TDS 的手冲残余粉床液仍高达 0.8%–1.3% TDS，说明手冲里自带「微浸泡」缓冲——平底滤杯配平稳水位能放大这份圆润感，更贴合低酸柔和的口味。"
      ],
      "try_today": "假期在咖啡馆点单时，如果看到同一支豆子同时提供手冲（渗滤）和法压 / 爱乐压 / 聪明杯（浸泡），不妨试一次浸泡出品，或留意两者口感差：通常手冲的香气更跳、酸质更立体，而浸泡的尾韵更厚、棱角更柔和——那就是两套「浓度梯度均衡器」在杯子里的直接体现。",
      "try_big": "两套风味均衡器",
      "sources": [
        {
          "label": "Coffee ad Astra · Why do Percolation and Immersion Coffee Taste so Different?（2019-07-16）",
          "url": "https://coffeeadastra.com/2019/07/16/why-do-percolation-and-immersion-coffee-taste-so-different/",
          "reliability": "高 · 天体物理学家 Jonathan Gagné 基于 Noyes–Whitney 方程的数值模拟（30 种化合物、20.0% EY 对照）；今天打开全文核对"
        },
        {
          "label": "Scott Rao · Immersion vs. Percolation: Have We Been Calculating Extraction Incorrectly?（2017-10-23）",
          "url": "https://www.scottrao.com/blog/2017/10/20/immersion-vs-percolation",
          "reliability": "高 · 知名咖啡顾问原创实测与理论分析；今天打开全文核对：颗粒内扩散、杯测 9:00–20:00 浓度趋平、V60/滴滤残余粉床液 0.8%–1.3% TDS 实测"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧上下两位带表情的拟人化咖啡器具，各自旁放一台迷你木质复古均衡器滑块盒——上方是戴鼠尾草绿小围巾的锥形手冲滤杯，水流不断冲过，滑块拉得高低错落、一侧高耸；下方是泡满暖棕色咖啡的微笑圆润法压壶，滑块排得平缓均衡。图内无字。",
      "image_alt": "手绘水彩漫画：右侧上方戴鼠尾草绿围巾的锥形手冲滤杯正被水流冲过，旁边的木质均衡器滑块拉得高低不平；下方微笑的玻璃法压壶稳稳浸泡着暖棕色咖啡，旁边的均衡器滑块平缓对齐；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "同样冲到 **20% 萃取率**，\n为什么手冲更锋利、浸泡却更圆润？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "因为 **浓度梯度** 开了两套「均衡器」：\n手冲不断换清水，把 **快溶物质** 放大；\n浸泡越泡越平衡，更贴近豆子本底。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "同一支豆子、同样 20% EY 的两套均衡器",
        "steps": [
          {
            "label": "纯渗滤（清水持续顶走浓液）：梯度最陡，放大快溶酸质与锋利香气",
            "color": "#9CAF94"
          },
          {
            "label": "平底稳水位手冲（渗滤＋粉床微浸泡）：保留干净度，棱角收缓",
            "color": "#C58962"
          },
          {
            "label": "纯浸泡（浆液渐进饱和趋平）：贴合豆子原始丰度，口感最圆润低酸",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-26.png",
      "tag": ""
    },
    {
      "date": "2026-12-27",
      "code": "TA11",
      "branch": "品鉴与风味",
      "level": "深入",
      "lesson_no": 84,
      "title": "糖几乎烤光了，咖啡为什么还会「甜」？甜不是舌头单独尝到的，是大脑拼出来的风味图像",
      "summary": "生豆里蔗糖最多可占约 9%，但烘焙会消耗掉 99% 以上；一杯黑咖啡里的残糖大约只有 100 mg/L，远低于人能尝出蔗糖的约 2,000 mg/L（Barista Hustle, 2018；SCA, 2024）。我们喝到的「甜」，一半靠鼻后香气放大，一半靠舌头上还没被确认的非糖物质，同时还会被焦苦、纸味这些「反甜」信号压下去。",
      "body": "**第一层：糖确实几乎没了。** 生豆里蔗糖最多可占约 9%；烘焙中梅纳反应约在 140–165 °C 发生，蔗糖约 160 °C 开始焦糖化，而豆温最后通常会到 200 °C 以上，所以 99% 以上的糖被消耗掉（Barista Hustle 引 Flament, 2002）。按 Clarke & Macrae（1985），中烘只剩生豆蔗糖的 0.9%，浅烘剩 2.9%。俄亥俄州立大学风味研究中心为咖啡科学基金会做的研究实测：咖啡里糖最多约 100 mg/L，人尝出蔗糖要约 2,000 mg/L——差了 20 倍。更反直觉的是，**含糖最多的几支咖啡，反而被评为最不甜**。\n\n**第二层：鼻子把「甜」放大了。** 125 位专业杯测师给 8 支咖啡的甜感打分（15 分制），最甜和最不甜相差 6 分；戴上鼻夹再喝，整体甜感下降，差距缩到 3.6 分，但排名基本不变（SCA, 2024）。这说明两件事：香气（尤其从喉咙往上走的鼻后嗅）会放大甜感；同时舌头上确实还有不靠香气的甜味来源，研究团队推测是**非糖的甜味物质**，正在用「风味组学」找。Barista Hustle 也提到，咖啡里有的香气分子（如 furaneol、ethyl methylbutyrate）在果汁实验里能让人觉得更甜。\n\n**第三层：甜是一张「风味图像」，也会被反向压低。** 最甜的几支和果香、发酵香、香草类花香走在一起；最不甜的两支和苦味、烘烤味、纸味走在一起（SCA, 2024）。对你偏爱的**低酸、丝滑、柔和**来说，这很关键：你感到的「柔和」，很可能就是这张甜感图像撑起来的——它会让酸显得圆。所以想保住甜，与其追求「更多糖」，不如**少制造反甜信号**：避免萃取过度带来的苦涩、冲前把滤纸冲洗干净去掉纸味（这一句是根据研究结论做的推论，不是研究直接测的）。",
      "takeaways": [
        "烘焙消耗掉 99% 以上的糖；杯里残糖约 100 mg/L，远低于约 2,000 mg/L 的蔗糖识别阈值，而且含糖最多的咖啡反而最不甜（Barista Hustle, 2018；SCA, 2024）。",
        "戴鼻夹后甜感差距从 6 分缩到 3.6 分、排名不变：香气放大甜感，舌头上另有非糖的甜味来源（SCA, 2024）。",
        "甜感和果香、发酵香、香草香同行，被苦味、烘烤味、纸味压低——想喝得柔和，先减少这些「反甜」信号。"
      ],
      "try_today": "1. 在咖啡馆点一杯黑咖啡（手冲或美式都行），稍凉到温热再喝。\n2. 捏住鼻子喝一小口，含在嘴里，给甜感打 1–5 分。\n3. 嘴里还含着咖啡时松开鼻子，留意甜感和果香是不是「一下子冒出来」，再打一次分。\n4. 两个分数的差，就是鼻后香气替你「加的糖」。",
      "try_big": "捏鼻子 → 松开",
      "sources": [
        {
          "label": "SCA · How Sweet Coffee Tastes! Towards an Understanding of Coffee Sweetness（25 期 22 号，2024-10-07；Cordoba、Peterson、Giuliano）",
          "url": "https://sca.coffee/sca-news/25/issue-22/understanding-coffee-sweetness-324dy",
          "reliability": "高 · 咖啡科学基金会资助、俄亥俄州立大学风味研究中心的多年研究，含 125 位专业杯测师感官数据与质谱测糖；今天打开全文核对"
        },
        {
          "label": "Barista Hustle · How is it that coffee still tastes sweet…（2018-11-16）",
          "url": "https://www.baristahustle.com/knowledgebase/how-is-it-that-coffee-still-tastes-sweet/",
          "reliability": "中高 · 咖啡教育机构的知识库文章，引用 Flament、Belitz 等食品化学文献；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧一只带笑脸的白瓷咖啡杯，热气里飘出红色浆果、香草花和焦糖色螺旋，飘向画面边上的一只卡通鼻子；杯旁一颗拎着小行李箱的方糖小人害羞地踮脚走出画面，表示糖已经「离场」。图内无字。",
      "image_alt": "手绘水彩漫画：右侧笑脸白瓷咖啡杯冒出的热气里飘着红色浆果、白色香草花和焦糖色螺旋，飘向画面右上的一只鼻子；杯子旁边一颗拎着小行李箱的方糖小人正踮脚离开；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "糖在烘焙里烤掉了 **99%**，\n为什么我还喝得出甜？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "甜是大脑拼出来的「风味图像」：\n**果香、香草香** 从鼻后放大甜感，\n舌头上还有非糖的甜味来源。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "一杯黑咖啡里「甜」的三条来路",
        "steps": [
          {
            "label": "残糖：约 100 mg/L，远低于约 2,000 mg/L 的阈值，几乎不贡献",
            "color": "#9CAF94"
          },
          {
            "label": "鼻后香气：果香、发酵香、香草香放大甜感（鼻夹让差距 6 → 3.6 分）",
            "color": "#C58962"
          },
          {
            "label": "舌头上的非糖甜味物质，加上少掉苦味、纸味这些「反甜」信号",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-27.png",
      "tag": ""
    },
    {
      "date": "2026-12-28",
      "code": "GR6",
      "branch": "研磨",
      "level": "深入",
      "lesson_no": 85,
      "title": "冷冻的豆子要不要回温再磨？冷豆更脆，碎得更「齐」：温度改的是豆子断裂的方式",
      "summary": "2016 年一篇 Scientific Reports 研究把同一支豆子分别放在 20 °C、−19 °C（冰箱冷冻）、−79 °C（干冰）、−196 °C（液氮）里平衡 2 小时，再用 EK43 同一刻度研磨：越冷，粒径分布越窄、平均颗粒越小（Uman 等, 2016）。原因不在刀盘，而在豆子本身——烘焙后的豆子是无定形材料，变冷后从「有韧性」变「脆」，更容易一次干净地裂开。",
      "body": "**第一层：实验做了什么。** 研究团队（包括 Colonna & Smalls 的 Colonna-Dashwood 夫妇、Mahlkönig、Hendon 等）每份取 20 g 整豆，在四个温度下各放 2 小时，取出后 1 秒内送进 EK43 磨完，每个温度做 6 组数据。结论写在摘要里：**冷磨让粒径分布更窄，平均粒径更小**。Barista Hustle 的解读补充了两个细节：粒径分布的众数（最常见的那个颗粒大小）从室温到液氮一共降了约 31%；**变化最大的一步是 20 °C → −19 °C**，也就是家用冰箱冷冻这一步。同一篇研究还发现，在同一刻度下，产区和处理法几乎不影响粒径分布。\n\n**第二层：为什么冷了会碎得更齐。** 烘焙后的豆子不是晶体，而是成千上万种分子挤在不规则植物骨架里的「无定形材料」。这类材料降温时可能发生**玻璃化转变**——从柔韧、有点橡胶感变成硬而脆的玻璃态。暖豆子遇到刀盘时，一部分能量花在「变形」上，较大的碎块更容易带着原尺寸从刀盘间溜出去；冷豆子则更倾向于直接崩裂，大块少了，分布向中间收拢。论文作者也很谨慎：豆子内部成分不均，转变温度未必处处一样，**「为什么」目前是合理解释，不是被直接测出来的机制**；但该转变是可逆的，豆子回温后会恢复。\n\n**第三层：对你回家后的那袋豆意味着什么。** 你两袋豆都在冷冻室里。根据这篇研究，**不必等回温，直接从冷冻取出就磨**，反而更接近研究里「更齐」的那一端。Colonna-Dashwood 在采访里补充：烘焙豆含水约 2%，冷冻不会像番茄那样冻破细胞；真正要防的是**水汽**——要用密封、少留空气的容器。研究里冷豆取出 1 秒内入磨、没看到冷凝；由此可推论（这一句是推论，不是研究直接测的）：反复把整袋冷豆拿到室温里打开，冷的豆面更容易结露，最好分小份、取一次封一次。至于冷磨杯子是否更好喝，Colonna-Dashwood 说他们盲测里冷冻组香气与酸质得分更高，但 Hendon 也说不同豆子还需要更多研究——这部分先当作线索，不当结论。",
      "takeaways": [
        "四个温度同一刻度研磨：越冷，粒径分布越窄、平均颗粒越小；众数合计降约 31%，最大一跳在 20 °C → −19 °C（Uman 等, 2016；Barista Hustle, 2017）。",
        "机制：烘焙豆是无定形材料，变冷后从有韧性变脆，更容易一次崩裂，大块少、分布收拢；该转变可逆，但「为什么」仍是合理解释，不是直接测量结果。",
        "冷冻豆不必回温，直接磨；要防的是水汽，不是冰冻本身——密封、少留空气、分小份取用。"
      ],
      "try_today": "1. 回家后第一次取豆：冷冻袋只开一次，称出这几天要用的量，分成小份密封，剩下的立刻放回冷冻。\n2. 磨的那天，从冷冻取一小份，**不等回温**，直接倒进 S3 研磨。\n3. 磨完马上冲，别让冷粉在空气里久放。\n4. 留意粉的样子：和以前室温豆比，是不是大块更少、看起来更「齐」。",
      "try_big": "冻豆 → 直接磨",
      "sources": [
        {
          "label": "Uman, Colonna-Dashwood, Hendon 等 · The effect of bean origin and temperature on grinding roasted coffee（Scientific Reports 6:24483，2016-04-18；PMC 全文）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4834475/",
          "reliability": "高 · 同行评审期刊原文，含方法（20 g、平衡 2 小时、EK43、每温度 6 组数据）与作者对机制的保留说明；今天打开全文核对"
        },
        {
          "label": "Barista Hustle · The Grinder Paper: Explained（2017-01-30）",
          "url": "https://www.baristahustle.com/the-grinder-paper-explained/",
          "reliability": "中高 · 论文合作方的通俗解读，给出众数下降约 31%、20 °C 到 −19 °C 变化最大等细节；有作者个人观点，已区分；今天打开全文核对"
        },
        {
          "label": "Perfect Daily Grind · Does grinding frozen coffee damage your grinder?（采访 Maxwell Colonna-Dashwood、Christopher Hendon）",
          "url": "https://perfectdailygrind.com/?p=101939",
          "reliability": "中 · 行业媒体采访论文作者，含含水约 2%、密封防水汽、盲测印象等说法，属口述，非实验数据；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧一台带笑脸的鼠尾草绿磨豆机，旁边一只小冷冻盒里，一堆戴毛线围巾和耳罩的咖啡豆在微微发抖；磨豆机前一小堆颗粒整齐的粉，旁边一堆褪色、夹着大块和粉尘的乱粉；一支蓝色温度计靠在机身上。图内无字。",
      "image_alt": "手绘水彩漫画：右侧笑脸的鼠尾草绿磨豆机旁，冷冻盒里一堆戴毛线围巾和耳罩的咖啡豆在发抖；磨豆机前一堆颗粒整齐的粉，旁边一堆夹着大块和粉尘的乱粉；一支蓝色温度计靠在机身上；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "豆子从冷冻室拿出来，\n要不要等**回温**再磨？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "不用等：冷豆更**脆**，\n一次崩裂、大块更少，\n粒径分布更**窄**。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "豆温越低，研磨越「齐」",
        "steps": [
          {
            "label": "室温 20 °C：分布宽，大块更容易从刀盘溜出",
            "color": "#C58962"
          },
          {
            "label": "冰箱冷冻 −19 °C：变化最大的一步，豆子可能跨过「变脆」转变",
            "color": "#9CAF94"
          },
          {
            "label": "干冰 −79 °C / 液氮 −196 °C：众数继续变小，四档合计降约 31%",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-28.png",
      "tag": ""
    },
    {
      "date": "2026-12-29",
      "code": "PO6",
      "branch": "注水",
      "level": "深入",
      "lesson_no": 86,
      "title": "最后那一晃，转的是什么？Rao Spin 打散通道、压平粉床，但转太久会把细粉送到滤纸底",
      "summary": "Rao Spin 是注完水后端起滤杯轻轻转几圈，让粉浆旋转起来。它做两件事：把注水时形成的通道打散，让粉床最后落成平平的一层，水没有捷径可走（Barista Hustle, 2020）。但转太久，细粉会沉到滤纸底部堵住出口——Gagné 实测转 7 秒比转 2 秒，滴滤慢了约 50 秒（Coffee ad Astra, 2019）。",
      "body": "**第一层：通道从哪来。** Coffee ad Astra 的 Jonathan Gagné 解释：干粉比湿粉更「排斥」水。第一道水一旦在粉面找到一条小沟，后面的水就更愿意沿着同一条路走，因为周围的粉还是干的。一个粉床往往会长出好几条这样的**通道**。结果是同一杯里两种粉：通道里的粉被反复冲刷，萃取过度（涩、干）；通道旁边的粉几乎没被碰到，萃取不足（偏酸、单薄）。这就是**萃取不均**——杯子「又酸又涩」的典型来源。\n\n**第二层：一转为什么能打散通道、压平粉床。** 旋转时，站在滤杯里看，粉浆里的东西都受到一股向外的力（离心力）。顺着通道往下流的水被推出通道，去润湿旁边较干的粉——相当于在水平方向把粉浆重新混了一次。停下后，被搅起来的粉在重力下重新均匀沉降，最后落成**平的粉床**。Barista Hustle 引 Rao 的话：它「减少最后滴滤阶段的通道，每次都留下平的粉床」——粉床没有凹坑，水就没有捷径。为什么要在后段用「转」而不靠注水本身？SCA《咖啡冲煮手册》（Lingle, 1996）说，要均匀润湿和萃取，水必须把每颗粒子托起、分开。注水越到后面，粉浆越深，水流的冲击被缓冲掉，搅动力不够，于是需要机械搅动。一个侧面证据：Barista Hustle 访谈的一家店，并排测试时单杯萃取率没有明显变化；但几个月调参下来，咖啡师选定的平均萃取率高了整整 **1 个百分点**——萃取更均匀了，才能萃得更多而不涩，等于抬高了萃取上限。\n\n**第三层：为什么不能多转。** Gagné 的解释：同样受向外的力，大颗粒的质量随尺寸的立方增长，水的阻力只随平方增长，所以**大颗粒被推向杯壁更多**，细粉趁机沉到最底下，堵住滤纸。他的实测：不控制转多久时，总时间能差约 20 秒，萃取率差约 0.7%；固定后，转 7 秒滴滤要 5:18，转 2 秒只要 4:28，调好研磨后，转 2 秒的那杯更明亮好喝。Barista Hustle 提出另一种可能：像「巴西坚果效应」，随机晃动让大颗粒上浮、细粉下沉——**机制目前没有定论**。他们还做了个小实验：普通滤纸下，不转平均 260.5 秒、转 219.5 秒；把粉床以上那圈滤纸用硅胶封住后，不转 321 秒、转 493 秒。说明旋转确实会让底部变堵，只是普通滤纸里被上部纸壁增加的流量抵消了（这是 BH 的推测）。\n\n**对你意味着什么。** 你喜欢低酸、丝滑饱满、柔和，最怕的正是萃取不均带来的「又酸又涩」。回家恢复冲煮后，「最后一段注完后轻转 1–2 秒」可以作为一个单独的变量来试：看粉床平不平、总时间稳不稳、尾韵有没有少一点涩。",
      "takeaways": [
        "通道的根源：干粉排斥水，水一旦找到路就会一直走那条路；通道里萃取过度、旁边萃取不足，一杯里又酸又涩（Coffee ad Astra, 2019）。",
        "旋转把通道里的水推出去润湿干粉，停下后粉浆均匀沉降成平的粉床，最后滴滤没有捷径；一家店长期调参后平均萃取率高了约 1 个百分点（Barista Hustle, 2020）。",
        "转多了会让细粉沉到底部堵住滤纸：转 7 秒比 2 秒滴滤慢约 50 秒；机制是离心分选还是「巴西坚果效应」尚无定论——够打散通道就停。"
      ],
      "try_today": "1. 旅途中路过咖啡馆点手冲时，留意咖啡师最后一段注完后有没有端起滤杯转一下、转了几秒。\n2. 滴完后看一眼粉床：转过的通常是平的一层；没转的常见中间凹、杯壁挂粉。\n3. 在 Notion 记一句：转没转、粉床平不平、杯子有没有涩。\n4. 回家后的实验计划先写下：同一配方两杯，只差「最后一段后转 2 秒 / 不转」，比较总时间和尾韵。",
      "try_big": "转 2 秒，别转 7 秒",
      "sources": [
        {
          "label": "Coffee ad Astra · Why Spin the Slurry?（Jonathan Gagné 与 Scott Rao 合写，2019-01-09）",
          "url": "https://coffeeadastra.com/2019/01/09/why-spin-the-slurry/",
          "reliability": "中高 · 天体物理学者的物理解释 + 个人实测（转 7 秒 vs 2 秒的滴滤时间、约 0.7% 萃取率波动）；单人实验、非同行评审，机制部分是推理；今天打开全文核对"
        },
        {
          "label": "Barista Hustle · The Rao Spin（2020-08-21）",
          "url": "https://www.baristahustle.com/the-rao-spin/",
          "reliability": "中高 · 咖啡教育机构文章，含咖啡店长期萃取率观察、硅胶滤纸对照小实验，并引用 SCA 冲煮手册（Lingle, 1996）；样本小、部分为推测，已在正文区分；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧一只带笑脸的白色陶瓷锥形滤杯坐在玻璃分享壶上，一只手轻轻转动滤杯，杯里的粉浆转成柔和的小漩涡；旁边一颗皱眉的咖啡豆小人抬手示意「别转太久」，脚边一小堆细粉；淡鼠尾草绿水彩晕染。图内无字。",
      "image_alt": "手绘水彩漫画：右侧笑脸的白色锥形滤杯坐在玻璃分享壶上，一只手轻轻转动滤杯，粉浆转成小漩涡；旁边一颗皱眉的咖啡豆小人抬手示意别转太久，脚边一小堆细粉；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "注完水，粉面坑坑洼洼，\n水总走**老路**？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "轻轻**转 2 秒**：通道打散、\n粉床落平；转太久，\n细粉会**堵底**。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "转多久：从打散通道到堵住滤纸",
        "steps": [
          {
            "label": "不转：后段水流被深粉浆缓冲，通道和凹坑留到最后",
            "color": "#C58962"
          },
          {
            "label": "轻转约 2 秒：通道被打散，粉床落平，滴滤稳定",
            "color": "#9CAF94"
          },
          {
            "label": "转 7 秒：大颗粒被甩向杯壁，细粉沉底堵纸，滴滤慢约 50 秒",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-29_v2.png",
      "tag": ""
    },
    {
      "date": "2026-12-30",
      "code": "PR6",
      "branch": "处理法",
      "level": "深入",
      "lesson_no": 87,
      "title": "处理法的后半场：豆子为什么要「慢慢晒干」？热风伤的是细胞膜，水活度管的是「能动的水」",
      "summary": "处理法常被讲成「怎么发酵」，其实还有后半场——干燥：把种子从约 40–50% 的含水率降到 11–12%（Perfect Daily Grind, 2020）。干太快、太热，会破坏种子的细胞膜，成分外漏、风味早衰；干太慢、太潮，微生物又会带来异味发酵（PLOS One, 2021；PDG, 2020）。最后决定能不能稳稳放到你手里的，不只是含水率，而是水活度。",
      "body": "**第一层：干燥在做什么。** 刚处理完的咖啡（带羊皮纸的水洗豆，或整颗果实的日晒豆）含水率约 40–50%，要降到 11–12% 才能安全存放和出口（Perfect Daily Grind, 2020）。决定干燥快慢的是两件事：温度和气流；环境太潮，水分出不去，豆子就干不下来。PDG 给的上限：带羊皮纸的豆不要超过 40 °C，日晒豆不要超过 45 °C；只靠晒，水洗豆大约 6–9 天，日晒和蜜处理大约 10–14 天。\n\n**第二层：为什么不能干得太快、太热——细胞膜。** 上一课（PR5）说过，豆子在处理时种子还活着。干燥的温度会直接作用在种子的细胞上。巴西团队在 PLOS One（2021）用滚筒干燥机对比 40 °C 和 60 °C 热风：60 °C 时**细胞膜结构受损**，豆子更容易变质；温度越高，测到的**电导率和钾离子渗出**显著增加（P<0.01）——这两个指标就是用来看细胞膜还完不完整的：膜破了，细胞里的离子才会漏进浸泡水里。杯测结果也一致：日晒豆在 60 °C 下干的分数最低，在晒场上慢慢晒的最好。作者还引用前人研究：高海拔的豆配合 40 °C 以下干燥，香气和风味最好。可以把细胞膜想成一个个「小保鲜袋」：袋子完整，糖、酸和香气前体都锁在里面，烘焙时才能按部就班地变成风味；袋子被热风烫破，里面的东西提前接触氧气、互相反应，咖啡就会更快变得平淡、发木。\n\n**第三层：为什么也不能太慢——还有「水活度」这件事。** 太慢、太潮，水在豆子里停留太久，微生物会继续工作，变成不受控的发酵，带来不想要的味道（PDG, 2020）。所以讲究的做法是「慢而匀」：PDG 2017 访谈的一位哥伦比亚生产者，前 3–5 天全遮阴，把含水率从 45% 降到 25%（这是最容易长霉的阶段，要尽量快）；接下来约 10 天半遮阴降到 13–14%；最后两天全晒降到约 10%，温度不超过 35 °C——整个过程 15–20 天，层要薄、要通风。干完以后，看的不只是含水率。SICC 的解释：含水率说的是「有多少水」，**水活度（aw）**说的是「这些水有多自由」。被锁在豆子结构里的水几乎不惹事；能自由移动的水才会喂养霉菌、推动老化反应。两批豆含水率同样 11%，水活度可能不一样，干燥不均就是原因之一。很多品控团队把生豆的水活度放在约 0.55–0.65；Royal Coffee 提到 SCA 现在的标准给出的是 0.7 的上限，ITC 建议含水率 11–12%、低于 10% 会掉品质。Royal 自己的实验还显示：生豆会很快跟着环境湿度走，一袋 15% 含水率的苏门答腊豆，在湿度约 49% 的仓库里用麻袋装，前三天每天掉约 1 个百分点，最后稳定在约 9%。\n\n**对你意味着什么。** 你喜欢的低酸、丝滑饱满、柔和，很依赖「甜和醇厚」这一面；而干燥伤了细胞膜的豆，最先丢的往往就是这些，杯子会变平、发木。干燥是你在杯里看不见、却一直在付账的一步。好的烘焙商页面会写干燥方式（高架床、天数、是否机械干燥），以后选下一袋豆时，这是一条值得看的线索。",
      "takeaways": [
        "干燥把种子从约 40–50% 含水率降到 11–12%；带羊皮纸的豆不超过 40 °C、日晒豆不超过 45 °C，太潮则水分出不去（Perfect Daily Grind, 2020）。",
        "60 °C 热风比 40 °C 更伤细胞膜：电导率和钾离子渗出显著升高，日晒豆杯测分数最低；膜一破，风味成分更早氧化、老化（PLOS One, 2021）。",
        "含水率看「有多少水」，水活度看「水有多自由」；生豆常见稳定区间约 0.55–0.65 aw，慢而匀（15–20 天、薄层、通风）才能两头都稳（SICC；PDG, 2017；Royal Coffee）。"
      ],
      "try_today": "1. 旅途中买豆或点手冲时，翻一下豆袋或烘焙商页面：有没有写干燥方式（高架床 raised bed、晒场 patio、机械干燥）和天数。\n2. 同一家店如果有两支豆写了不同的干燥方式，喝的时候留意：哪一杯更甜、更圆，哪一杯更平、更「木」。\n3. 在 Notion 记一句：豆名、干燥方式、甜感和尾韵。\n4. 回家挑下一袋豆时，把「干燥方式写得清不清楚」当成一个加分项。",
      "try_big": "慢而匀",
      "sources": [
        {
          "label": "Perfect Daily Grind · A Guide To Coffee Drying（2020-11-24）",
          "url": "https://perfectdailygrind.com/2020/11/a-guide-to-coffee-drying/",
          "reliability": "中 · 行业媒体综述，含设备商 Pinhalense 访谈；温度上限和天数是经验值，不是实验数据；今天打开全文核对"
        },
        {
          "label": "Perfect Daily Grind · How to Improve Quality When Drying Washed Coffees（2017-08）",
          "url": "https://perfectdailygrind.com/2017/08/how-to-improve-quality-when-drying-washed-coffees/",
          "reliability": "中 · 单一生产者的实践方案（分阶段遮阴、15–20 天），适合理解思路，不代表普遍标准；今天打开全文核对"
        },
        {
          "label": "PLOS One · Development and validation of a heated drying air diffusion system to optimize rotary dryers and final coffee quality（2021-06-22）",
          "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0251312",
          "reliability": "高 · 同行评审论文，40 °C vs 60 °C 对照，测电导率、钾离子渗出和杯测；杯测员只有 3 位，样本不大；今天打开全文核对"
        },
        {
          "label": "SICC · Moisture Content vs Water Activity in Coffee",
          "url": "https://www.sicc.coffee/research/moisture-content-vs-water-activity-in-coffee/",
          "reliability": "中高 · 行业研究机构的实用说明，概念清楚；0.55–0.65 aw 是品控常用经验区间；今天打开全文核对"
        },
        {
          "label": "Royal Coffee · The Theory of Relative Humidity – Part 1 (Excerpts)",
          "url": "https://royalcoffee.com/the-theory-of-relative-humidity-part-1-excerpts/",
          "reliability": "中高 · 生豆进口商的储存实验（两支豆、麻袋 vs 密封袋），并汇总 ICO、ITC、SCA 标准；样本少；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：右侧一张遮阴网下的木制高架干燥床，薄薄一层羊皮纸咖啡豆；一颗笑眯眯的咖啡豆小人拿着小耙子躺着「晒太阳」，旁边一颗咖啡豆小人看向背后发烫的滚筒干燥机和一支皱眉的温度计，有点紧张；淡鼠尾草绿水彩晕染。图内无字。",
      "image_alt": "手绘水彩漫画：右侧遮阴网下的木制高架干燥床铺着薄薄一层咖啡豆，一颗咖啡豆小人拿着小耙子悠闲地躺着，另一颗豆子小人紧张地看着背后发烫的滚筒干燥机和皱眉的温度计；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "60 °C 热风一吹，\n半天就干——\n这样不是更**省事**？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "细胞膜会被**烫破**。\n慢而匀地晒，\n甜和香才**锁得住**。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "干燥速度：从烫破细胞到长出异味",
        "steps": [
          {
            "label": "太快太热（如 60 °C 热风）：细胞膜受损，成分外漏，风味早衰、发木",
            "color": "#C58962"
          },
          {
            "label": "慢而匀（≤ 40 °C、薄层、通风，约 15–20 天）：细胞完整，水活度稳定",
            "color": "#9CAF94"
          },
          {
            "label": "太慢太潮：水分出不去，微生物继续工作，不受控发酵带来异味",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-30.png",
      "tag": ""
    },
    {
      "date": "2026-12-31",
      "code": "WA6",
      "branch": "水",
      "level": "深入",
      "lesson_no": 88,
      "title": "水壶底那层白壳：煮水时，「暂时硬度」连同碱度一起沉到壶底",
      "summary": "硬水里的钙、镁如果配着碳酸氢根（也就是碱度），一加热就会反应成碳酸钙沉下来，同时放出 CO₂——这就是水壶里的白垢，也叫「暂时硬度」（Barista Hustle, 2020；LibreTexts）。煮不掉的那部分叫永久硬度，大致 = GH − KH。所以一壶硬水被反复烧，带走的不只是「硬」，还有杯里的酸缓冲。伦敦所在的 Thames Water 供水区全部是硬水，旅途中正好看得见这件事。",
      "body": "**第一层：化学。** 天然水里的钙离子（Ca²⁺）和碳酸氢根（HCO₃⁻）处在一个平衡里：CaCO₃（固体）+ CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻。加热时碳酸氢根分解，CO₂ 跑出水面，平衡被推回左边，碳酸钙（还有碳酸镁）就析出来，挂在壶壁和壶底（LibreTexts）。壶底那层白壳不是「脏」，是水里原本溶着的矿物质换了个形态。\n\n**第二层：三笔账。** Barista Hustle 把水分成三个数：总硬度 GH（钙 + 镁的总量，决定萃取力）、暂时硬度（和碳酸氢根配对、能结垢的那部分硬度）、碱度（碳酸氢根的量，决定能中和多少酸）。多数自来水里 KH = 碱度 = 暂时硬度，于是永久硬度 = GH − KH。例外是软化过的水：碳酸氢根比钙镁还多，一煮所有硬度都能结垢，KH 测出来会比 GH 还高（Barista Hustle, 2020）。\n\n**第三层：回到一杯咖啡。** WA5 讲过，钙、镁是把风味「抓」出来的离子；WA3 讲过，碱度是杯里的酸缓冲。结垢这一步把两样一起减掉：钙镁少了，萃取力降一点；碳酸氢根少了，酸缓冲也降一点。一次烧开具体沉掉多少，取决于水的成分、温度和时间，我今天没找到可靠的量化数据，所以不给数字。能确定的是方向：同一壶水反复烧，剩下的越来越接近永久硬度。\n\n**旅途对照。** Thames Water 说它 65% 的水来自河流、35% 来自地下水源，水一路流经白垩石灰岩，所以整个供水区都是硬水；它的分级是软水 ≤ 100 mg/L（以 CaCO₃ 计）、硬水 200–300、极硬 > 300，并建议不用时把水壶倒空，减少结垢。对照 WA2：纽约自来水硬度平均只有约 32 mg/L，所以你在纽约的水壶几乎不结垢。碱度太高的水会让杯子发平、发闷（Barista Hustle, 2020）——你喜欢低酸，一点碱度是帮手，太多就把甜和香一起压平了。",
      "takeaways": [
        "白垢 = 碳酸钙（和碳酸镁）：加热让碳酸氢根分解、CO₂ 逸出，钙镁随之析出，这部分就是「暂时硬度」（LibreTexts；Barista Hustle, 2020）。",
        "多数自来水里 KH = 碱度 = 暂时硬度，永久硬度 ≈ GH − KH；软化水例外，KH 会高于 GH（Barista Hustle, 2020）。",
        "结垢同时带走萃取力（钙镁）和酸缓冲（碳酸氢根）：反复煮同一壶水，水的性格会变；冲咖啡用新灌的水烧。"
      ],
      "try_today": "1. 打开酒店或住处的水壶看一眼壶底：白色的壳或片 = 碳酸钙，就是被煮出来的暂时硬度。\n2. 泡茶或冲咖啡时，倒掉壶里的剩水，用新灌的水烧，不要把同一壶水反复煮（Thames Water 也建议不用时把壶倒空）。\n3. 买瓶装水时看标签上的钙（Ca）、镁（Mg）和碳酸氢根（HCO₃⁻）：碳酸氢根很高的水，冲出来容易发平。\n4. 在 Notion 记一句：在哪个城市、用什么水、喝起来平不平。回纽约后用同一包豆对照。",
      "try_big": "GH − KH",
      "sources": [
        {
          "label": "Barista Hustle · Water Hardness（2020-09-19）",
          "url": "https://www.baristahustle.com/water-hardness/",
          "reliability": "中高 · 专业咖啡教育平台，概念讲得清楚（GH、KH、暂时与永久硬度、碱度）；是讲解不是实验数据；今天打开全文核对"
        },
        {
          "label": "Chemistry LibreTexts · Hard Water",
          "url": "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Main_Group_Reactions/Hard_Water",
          "reliability": "高 · 大学开放化学教材，给出碳酸氢根分解与碳酸钙析出的平衡式；不涉及咖啡风味；今天打开全文核对"
        },
        {
          "label": "Thames Water · Hard water",
          "url": "https://www.thameswater.co.uk/help/water-and-waste-help/water-quality/hard-water",
          "reliability": "高 · 伦敦供水公司官方页，给硬度分级表和水源构成；没有给具体某个街区的数值；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：伦敦窗台上一只皱眉的绿色电水壶，壶盖打开，壶底一层白色水垢，水里飘着白色小片，CO₂ 小气泡往上冒；旁边一只咖啡滤杯小人举着滤纸像撑伞，一瓶笑着挥手的瓶装水；窗外是雨中的伦敦屋顶和烟囱。图里不要画字。",
      "image_alt": "手绘水彩漫画：伦敦雨天的窗台上，一只皱眉的绿色电水壶打开壶盖，壶底结着白色水垢；旁边一只咖啡滤杯小人和一瓶笑着挥手的瓶装水；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "壶底这层白壳，\n是**脏**了吗？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "是钙和碱度\n一起**沉**下来了——\n用**新灌的水**烧。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "一壶硬水被烧开后，去了哪里",
        "steps": [
          {
            "label": "新灌的硬水：钙镁（萃取力）和碳酸氢根（酸缓冲）都在",
            "color": "#9CAF94"
          },
          {
            "label": "烧开：CO₂ 逸出，碳酸钙结垢，GH 和碱度一起下降",
            "color": "#C58962"
          },
          {
            "label": "反复烧：剩下的越来越接近永久硬度（≈ GH − KH），酸缓冲变少",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2026-12-31.png",
      "tag": ""
    },
    {
      "date": "2027-01-01",
      "code": "RT8",
      "branch": "比例与温度",
      "level": "深入",
      "lesson_no": 89,
      "title": "粉水比管的是浓度，还是萃取率？浸泡式里，萃取率几乎钉在 21%",
      "summary": "浓度（TDS）、萃取率（EY）和粉水比被一条质量守恒式绑在一起：TDS ≈ EY ÷（R − 2.1），R 是水和粉的质量比，2.1 是湿粉吸走的水（Guinard 等, 2023）。UC Davis 的浸泡实验发现，在很宽的粉水比范围内萃取率都约 21%，浓度却大致和粉水比成反比（Liang 等, 2021）。所以在浸泡式里，粉水比几乎只管浓淡；手冲不一样，它会同时动两个数。",
      "body": "**第一层：一条账本式。** 萃取率是「粉里溶进水里的比例」，浓度是「杯里溶解物占多少」。溶出来的东西总量守恒，所以三者互相锁定：TDS ≈ EY ÷（R − R_abs）。R = 水量 ÷ 粉重；R_abs ≈ 2.1，指湿粉饼里留住、没流进杯里的水（Guinard 等, 2023 引言，引 Ristenpart & Kuhl 2021、Liang 等 2021）。代入算一下：萃取率 20%，R = 16 时浓度约 1.44%；R = 15 约 1.55%；R = 17 约 1.34%。萃取率一点没变，光改水量，杯子就从浓到淡。\n\n**第二层：浸泡式是平衡系统。** Liang、Chan、Ristenpart（2021）把浸泡当成「脱附到平衡」：粉里的可溶物和水里的可溶物最后停在一个平衡常数 K 上。模型预测、实验也证实：浓度大致与粉水比成反比，萃取率则几乎与粉水比无关，在很宽的范围里约 21%。更出人意料的是，K 对研磨粗细、烘焙度和 80–99 °C 的水温都不敏感。论文结论很直白：浸泡到平衡时，你能精确控制浓度，但很难控制萃取率，粉水比是最重要的参数。研磨和水温主要改的是「多快到平衡」，而不是终点。\n\n**第三层：手冲为什么不一样。** 手冲是渗滤：新鲜的水不断流过粉层，粉和水之间的浓度差一直在，所以多加水通常不只是稀释，也会多萃一点（这是我根据 EX9 浓度梯度的推论，不是今天来源里的数据）。这也就是为什么在手冲里，改粉水比会同时挪动浓度和萃取率，而在法压壶里它基本只挪浓度。\n\n**回到你的口味。** 1957 年的老控制图把「理想」定在 TDS 1.15–1.35%、萃取率 18–22%（Barista Hustle, 2021）；UC Davis 新的感官与消费者控制图想说明的是：同一包豆，靠研磨和萃取方式能被推到图上不同的角落，尝起来明显不同（UC Davis, 2025）。你喜欢丝滑饱满、低酸：觉得「淡」时，先问是浓度低（粉水比的事）还是萃取不足（研磨的事），别一淡就调细。",
      "takeaways": [
        "TDS ≈ EY ÷（R − 2.1）：浓度、萃取率、粉水比三者被质量守恒锁在一起，2.1 是湿粉留住的水（Guinard 等, 2023）。",
        "浸泡到平衡时，萃取率在很宽的粉水比范围内约 21%，浓度与粉水比大致成反比；研磨、烘焙度和 80–99 °C 水温几乎不改平衡常数（Liang 等, 2021）。",
        "「淡」有两种：浓度低 → 动粉水比；萃取不足 → 动研磨。先分清，再只改一个变量。"
      ],
      "try_today": "1. 旅途中遇到法压壶或浸泡式咖啡，留意一下：它的浓淡几乎全靠放了多少粉，而不是磨多细。\n2. 用纸笔算一遍：萃取率 20% 不变，R = 15、16、17 时浓度各是多少（答案在正文）。\n3. 下次觉得一杯「淡」，先在心里问一句：是水太多，还是没萃出来？\n4. 在 Notion 记一句：喝到的哪一杯让你觉得「淡」，你觉得是哪一种淡。",
      "try_big": "TDS ≈ EY ÷ (R − 2.1)",
      "sources": [
        {
          "label": "Liang, Chan & Ristenpart · An equilibrium desorption model for the strength and extraction yield of full immersion brewed coffee（Scientific Reports, 2021）",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7994670/",
          "reliability": "高 · UC Davis 同行评审论文，模型加实验；只针对浸泡式，不直接适用于手冲；今天打开全文核对"
        },
        {
          "label": "Guinard 等 · A new Coffee Brewing Control Chart relating sensory properties and consumer liking to brew strength, extraction yield, and brew ratio（Journal of Food Science, 2023）",
          "url": "https://doi.org/10.1111/1750-3841.16531",
          "reliability": "高 · 同行评审论文；今天读到摘要与引言里的守恒式和 R_abs ≈ 2.1，全文页面加载超时，未读全文"
        },
        {
          "label": "UC Davis College of Engineering · UC Davis Coffee Center Contributes Research to New Brewing Control Chart（2025-01-02）",
          "url": "https://engineering.ucdavis.edu/news/uc-davis-coffee-center-contributes-research-new-brewing-control-chart",
          "reliability": "中高 · 大学官方新闻稿，介绍新控制图的来历；不含具体数值；今天打开全文核对"
        },
        {
          "label": "Barista Hustle · Towards a Common Coffee Control Chart（2021-10-02）",
          "url": "https://www.baristahustle.com/towards-a-common-coffee-control-chart/",
          "reliability": "中高 · 专业咖啡教育平台，给出 1957 年老控制图的范围和近年高萃取趋势；是综述不是实验；今天打开全文核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左半幅大面积留白给气泡）：一只笑眯眯、液面平稳的法压壶，旁边一只皱眉的陶瓷滤杯正被手冲壶不断注入新水；前景一台笑脸厨房秤像跷跷板，一端是一小堆咖啡粉，一端是一颗水滴小人；中间一只小纸杯。图里不要画字。",
      "image_alt": "手绘水彩漫画：右侧一只微笑的法压壶液面平稳，旁边的滤杯被手冲壶持续注水、一脸忙乱；前景笑脸厨房秤像跷跷板，一端咖啡粉、一端水滴小人；左半幅暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "太**淡**了，\n是没萃出来吗？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "先看**粉水比**——\n它管浓淡；\n**研磨**管萃取。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "萃取率 20% 不变，只改粉水比 R",
        "steps": [
          {
            "label": "R = 15：浓度约 1.55%，偏浓",
            "color": "#5B4636"
          },
          {
            "label": "R = 16：浓度约 1.44%",
            "color": "#C58962"
          },
          {
            "label": "R = 17：浓度约 1.34%，偏淡",
            "color": "#9CAF94"
          }
        ]
      },
      "image": "images/2027-01-01.png",
      "tag": ""
    },
    {
      "date": "2027-01-02",
      "code": "FD6",
      "branch": "滤杯与滤纸",
      "level": "深入",
      "lesson_no": 90,
      "title": "真正在过滤的是粉层，不是滤纸：涩感可能是一道「过滤题」，边缘溜走的水就是漏洞",
      "summary": "Coffee ad Astra 的 Jonathan Gagné 提出一个假说：咖啡里造成涩感的物质很难溶于水，在粉浆里多半以没溶解的颗粒「漂着」。所以避免涩感更像一道过滤题——够厚、平整、水流均匀的粉层，过滤能力比滤纸本身还强；通道和沿 V60 边缘绕过粉层的旁路水，就是这张网的漏洞（Gagné, 2022）。磨得太细会从破碎细胞里放出更多涩感物质，粉层再厚也拦不全。",
      "body": "**第一层：涩感物质「溶不进去」。** Gagné（2022）转述咖啡科学家 Samo Smrke 的说法：近来有研究可能找到了咖啡涩感的主要物质（名称要等论文发表才公开）。它的溶解度强烈依赖水温，而且不是线性的——在常规冲煮温度下大多溶不进水，以固态颗粒漂在粉浆里。这反而是好事：如果它像其他风味物质一样溶得进去，就会跟着穿过粉层进杯，几乎躲不掉；正因为溶不进去，它才有机会被「拦下」。\n\n**第二层：主滤网是粉层。** Gagné 在 2019 年的滤纸显微分析里就写过：拦截细粉的活，大部分是粉层在做，滤纸的小孔是最后一道（Gagné, 2019）。2022 年他更进一步：只要粉层够厚、水流均匀，粉层的过滤能力比滤纸还强。所以涩感不直接是「水流均不均」的问题，而是过滤的问题——通道里水走得快、拦得差；V60 里沿粉层边缘绕过去的旁路水，干脆没经过这张网。\n\n**第三层：磨太细为什么躲不开。** 粉磨得越细，被打破的细胞越多，放出来的不溶涩感物质与粉的总表面积成正比。粉层不是完美的滤网，放出来的多了，漏进杯的那一小部分也就尝得出来。Gagné 和 Thibaut Paggen 用 SOL 滤杯磨到接近意式、萃取率约 26%：厚滤纸、粉层全程平整、没有旁路、流速正常，依然明显发涩，Scott Rao 也觉得这杯更涩。他还试过 70 °C 冲煮：萃取率冲到约 27% 也不涩，但酸质和风味变得很平淡。另外，加压会让粉粒间的水流更快、更能把不溶物带进杯——他认为这就是爱乐压压得越用力越涩的原因。\n\n**诚实的边界。** 这是基于实验观察和与科学家交流的假说，不是定论；Samo Smrke 本人也说，不溶颗粒是否直接造成舌头上的涩感，还需要更多研究。\n\n**回到你的口味。** 你要的是丝滑、柔和，最怕干、涩。这一课给的思路是：一杯发涩时，先想「过滤哪里漏了」——水有没有贴着滤纸边缘冲下去、粉层平不平、有没有在压——再想研磨；而「调细」这条路有天花板，过了就会撞上涩感墙。",
      "takeaways": [
        "涩感物质在常规冲煮温度下大多不溶，以颗粒漂在粉浆里，所以避免涩感主要是过滤问题（Gagné, 2022，假说）。",
        "够厚、平整、水流均匀的粉层是比滤纸更强的滤网；通道和 V60 边缘的旁路水是漏洞（Gagné, 2019、2022）。",
        "磨太细会放出更多涩感物质，粉层再好也拦不全；压得越用力越涩。觉得涩，先查过滤漏洞，再动研磨。"
      ],
      "try_today": "1. 在咖啡馆看吧台冲 V60：注水时水流是落在粉层中间，还是贴着滤纸边缘冲下去（后者就是旁路）。\n2. 冲完看滤杯里的粉渣：是平平一层，还是四周挂着高高的粉墙。\n3. 喝到一杯发干、发涩的手冲，回想一下：磨得是不是很细、粉层平不平。\n4. 在 Notion 记一句：哪一杯让你觉得涩，你猜漏在哪里。",
      "try_big": "粉层 > 滤纸",
      "sources": [
        {
          "label": "Coffee ad Astra（Jonathan Gagné）· The Mechanism Behind Astringency in Coffee（Patreon 公开文章，2022-07-18）",
          "url": "https://www.patreon.com/coffeeadastra/posts/mechanism-behind-69258415",
          "reliability": "中高 · 天体物理学家的系统家庭实验，加上与咖啡科学家 Samo Smrke 的交流；是假说，涩感物质的论文当时未发表；今天打开全文核对"
        },
        {
          "label": "Coffee ad Astra（Jonathan Gagné）· An In-Depth Analysis of Coffee Filters（2019-08-04）",
          "url": "https://coffeeadastra.com/2019/08/04/an-in-depth-analysis-of-coffee-filters-2/",
          "reliability": "中高 · 显微镜拍孔隙加流速测量，方法公开；只用了「粉层承担大部分拦截细粉」这一段；今天打开核对"
        }
      ],
      "illustration_prompt": "手绘水彩漫画（方向 A，暖奶油素描纸 #F4EEE1，左上与中上大面积留白给气泡）：剖面视角的锥形陶瓷滤杯，里面一层厚厚平整的咖啡粉层被画成一群手拉手的小咖啡粒，像一张细密的网，把几颗皱眉的、毛茸茸的小「涩味」颗粒拦在上面；滤杯边缘有一道细细的水流偷偷沿滤纸和杯壁溜下去，带着一颗涩味颗粒，滤纸一脸惊讶；下方一只小玻璃分享壶接着咖啡。墨线加柔和绿色与奶油色水彩，速写本纸感，器物有表情，带点幽默。图里不要画任何文字。",
      "image_alt": "手绘水彩漫画：一只一脸担心的绿色陶瓷锥形滤杯，里面的粉层长着一双皱眉的眼睛，一道细细的水流沿滤纸边缘偷偷溜下去；下方玻璃分享壶接着咖啡；左上和中上暖奶油素描纸留白给气泡。",
      "bubbles": [
        {
          "text": "怎么又**涩**了？\n滤纸不是拦住了吗？",
          "x": 3,
          "y": 12,
          "tail": "right"
        },
        {
          "text": "真正的滤网是**粉层**——\n别让水从**边上**溜走。",
          "x": 3,
          "y": 44,
          "tail": "right"
        }
      ],
      "gradient": {
        "label": "涩感颗粒能不能被拦下",
        "steps": [
          {
            "label": "粉层厚、平、水流均匀：大部分被粉层拦下",
            "color": "#9CAF94"
          },
          {
            "label": "通道或边缘旁路：一部分绕过粉层",
            "color": "#C58962"
          },
          {
            "label": "磨到接近意式：放出太多，粉层也拦不全",
            "color": "#5B4636"
          }
        ]
      },
      "image": "images/2027-01-02.png",
      "tag": ""
    }
  ],
  "beans": [
    {
      "id": "giant-steps",
      "name": "Giant Steps",
      "roaster": "Blue Bottle",
      "type": "拼配 · 偏深烘",
      "notes": "巧克力、厚重 · 产地：乌干达、巴布亚新几内亚、苏门答腊（有机拼配）",
      "roastDate": "2026-09-16"
    },
    {
      "id": "devocion-house-honey",
      "name": "House Blend Honey",
      "roaster": "Devoción",
      "type": "拼配 · 水洗 · 烘焙度未标注",
      "notes": "蜂蜜、橙花、焦糖、一点尤加利 · 产地：哥伦比亚，海拔 1,750–1,850 m（官网）",
      "roastDate": "2026-11-12"
    }
  ],
  "recipe": {
    "label": "冰冲 · 今日（Devoción 照旧 5 段，养豆第 38 天）",
    "dose": 30,
    "water": 230,
    "tempC": 95,
    "grind": "5.9",
    "grindPrev": "5.9",
    "target": "2:50–3:10",
    "ice": 120,
    "why": "<b>今天不改变量：继续把 5 段这杯测完。</b>11/21 之后还没有新的冲煮记录，一次只改一个变量，先测完 5 段再决定调刻度还是调段数。<br><br><b>今天的课 FD5 和这杯的关系</b>：你手上的 Blue Bottle 滤杯正是平底结构，天生偏向低酸、甜润、饱满。倒粉后轻轻晃平粉层，加上 5 段低水位注水（别直接冲侧壁滤纸），能把平底均匀萃取的优势发挥到最好。<br><br><b>看什么</b>：收尾的干苦有没有少 + 总时间 + 醇厚度一句 + 评分 1–5。超过 3:10 而且收尾干涩，下次调粗到 6.1；变薄、偏酸，下次退回 4 段。",
    "prep": [
      "豆袋舀完挤出空气、封紧，放阴凉干燥处，<b>不放冰箱</b>。今天是养豆第 38 天，已过 Devoción 官网建议的 30 天线一周多，风味会慢慢往下走，尽快喝完。",
      "S3 归零：把外圈顺时针转到底，让“0”对准红标。",
      "把外圈<b>逆时针转到 5.9</b>。",
      "<b>研磨前喷水（开始喷了的话今天照旧）</b>：豆子放进小碗，喷雾瓶在约 20 cm 外喷 4–5 下，晃匀，马上磨。没有喷雾瓶就用沾湿的勺柄搅几圈。湿豆不要倒回袋子。",
      "磨 30 g Devoción House Blend Honey。",
      "把 Fellow 设到 <b>95 °C</b>。",
      "分享壶里先放 <b>120 g 冰</b>。",
      "把 Blue Bottle 滤纸放进滤杯，<b>先架在马克杯上</b>，用约 100 g 热水冲透滤纸，倒掉这杯水，再把滤杯移到装好冰的分享壶上。<b>预湿水不能进分享壶</b>，免得冰提前化。",
      "倒入粉，轻轻铺平，整套放上秤。",
      "按 <b>TARE</b> 归零：之后秤上读数只算热水。",
      "<b>先按秤上的 Timer 键</b>，确认读数开始走动，再开始闷蒸。"
    ],
    "timeline": [
      {
        "t": "0:00–0:40",
        "action": "闷蒸：开头约 10 秒注到 60 g，然后等。",
        "total": "60 g",
        "kind": "pour"
      },
      {
        "t": "0:40–1:05",
        "action": "第 2 段：注到 105 g，然后等。",
        "total": "105 g",
        "kind": "pour"
      },
      {
        "t": "1:05–1:30",
        "action": "第 3 段：注到 150 g，然后等。",
        "total": "150 g",
        "kind": "pour"
      },
      {
        "t": "1:30–1:55",
        "action": "第 4 段：注到 190 g，然后等。",
        "total": "190 g",
        "kind": "pour"
      },
      {
        "t": "1:55 起",
        "action": "第 5 段：注到 230 g，停止注水，等滴滤。",
        "total": "230 g",
        "kind": "pour"
      },
      {
        "t": "2:50–3:10",
        "action": "滴滤结束。<b>记下这时的计时器读数</b>，它就是总时间。晃匀，倒进杯里。刷牙后至少等 30 分钟再喝。",
        "total": "230 g + 120 g 冰",
        "kind": "end"
      }
    ],
    "pourNote": "左列是<b>计时器上的时间段</b>，从按下 Timer 开始累计。每段开头先注到目标重量，其余时间是等待滴滤。秤上读数只算热水，冰在 TARE 前已经放好。",
    "ifThen": [
      {
        "if": "更厚了，但收尾更干、更涩",
        "then": "涩比薄更是问题：下次调粗到 <b>6.1</b>，其他不变"
      },
      {
        "if": "还是薄、偏酸",
        "then": "萃取仍不足：下次调细到 <b>5.7</b>，其他不变"
      },
      {
        "if": "厚度和质地都满意",
        "then": "把这套记成 Devoción 冰冲的「最佳配方」"
      }
    ],
    "bean": "devocion-house-honey"
  },
  "brews": [
    {
      "n": 1,
      "date": "2026-10-02",
      "bean": "giant-steps",
      "grind": "7.0",
      "tempC": 93,
      "dose": 30,
      "water": 350,
      "time": "≈2:30",
      "taste": "偏酸，醇厚度不足，偶尔有过度烘焙的味道",
      "score": null,
      "diagnosis": "萃取不足",
      "next": "S3 调细到 6.6",
      "status": "done"
    },
    {
      "n": 2,
      "date": "2026-10-03",
      "bean": "giant-steps",
      "grind": "6.6",
      "tempC": 93,
      "dose": 30,
      "water": 350,
      "time": "≈3:45（估计）",
      "taste": "热的时候：酸感仍明显，但入口顺了很多。咽下后不回酸。尾韵偏醇厚。不明亮，也不算美味。放凉后：入口很浓。酸感仍在。苦味浮出来了。香气弱，像普通热美式。评分 5.5–6 / 10。",
      "score": "5.5–6 / 10",
      "diagnosis": "总时间没测准（没按 Timer）。放凉后发苦，说明有一部分萃取过度或萃取不均",
      "next": "S3 保持 6.6。先按 Timer，再严格按注水表的开始时刻注水，测出真实总时间",
      "status": "done"
    },
    {
      "n": 3,
      "date": "",
      "bean": "giant-steps",
      "grind": "6.6",
      "tempC": 93,
      "dose": 30,
      "water": 350,
      "time": "目标 3:00–3:15",
      "taste": "",
      "score": null,
      "diagnosis": "",
      "next": "",
      "status": "planned"
    },
    {
      "n": 4,
      "date": "2026-11-21",
      "bean": "devocion-house-honey",
      "grind": "5.9",
      "tempC": 95,
      "dose": 30,
      "water": 210,
      "time": "未报",
      "taste": "比较清新的酸；入口不平衡的怪，收尾干苦、平滑，无回甘",
      "score": null,
      "diagnosis": "冰冲：壶里 140 g 冰 + 210 g 热水，闷蒸 0:45。总时间和评分未报；喝前刚刷完牙，只作参考",
      "next": "冰水比例改为 120 g 冰 + 230 g 热水，其余不变",
      "status": "done"
    }
  ],
  "todos": [
    {
      "text": "Devoción 冰冲第 2 杯待报告：把总时间、评分 1–5、厚度和质地发给我。",
      "done": false
    },
    {
      "text": "11/29 热冲 Devoción 待报告：把总时间和评分 1–5 发给我。",
      "done": false
    },
    {
      "text": "冲第 2 杯（2026-10-03）：S3 6.6，约 3:45（估计），评分 5.5–6 / 10。",
      "done": true
    },
    {
      "text": "注册 Fellow（register.fellowproducts.com）",
      "done": true
    },
    {
      "text": "在 Notion 建好 Coffee Log（豆子表 + 冲煮表）",
      "done": true
    }
  ],
  "gear": [
    {
      "id": "s3",
      "name": "Timemore 栗子 S3",
      "sub": "手摇磨豆机 · 绿色 · 每格 0.015 mm",
      "quick": [
        [
          "归零",
          "1. 把底部锁紧旋钮顺时针拧到最紧。<br>2. 把外圈顺时针转到底，让“0”对准红标。"
        ],
        [
          "调粗 / 调细",
          "从 0 起：<b>逆时针转 = 调粗</b>，顺时针转 = 调细。"
        ],
        [
          "手冲区间",
          "说明书范围 <b>5.0–8.0</b> · 当前刻度 <b>冰冲 5.9 / 热冲 6.2</b>"
        ],
        [
          "每次装豆",
          "最多 30 g"
        ]
      ],
      "details": [
        {
          "h": "说明书研磨表（刻度；说明书的单位写作 Clicks）",
          "table": [
            [
              "Espresso",
              "0 – 1.0"
            ],
            [
              "Moka",
              "0.5 – 2.0"
            ],
            [
              "Pour over",
              "5.0 – 8.0"
            ],
            [
              "French press",
              "8.0 – 9.0"
            ]
          ]
        },
        {
          "h": "刻度怎么读",
          "p": "外圈每两个整数之间约有 10 格。1 格 = 0.015 mm。例如：“调细 3 格”就是 7.0 → 6.7。"
        },
        {
          "h": "部件",
          "p": "A 盖子<br>B 折叠摇把<br>C 外调刻度盘<br>D 机身<br>E 底部锁紧旋钮：不要用它调研磨。平时保持拧紧。逆时针拧几圈，可以取出内磨芯。<br>F 粉仓<br>G 硅胶垫"
        },
        {
          "h": "折叠",
          "p": "折叠：<br>1. 把延伸管向外拉，离开机身。<br>2. 把摇把向下折。<br>使用：<br>1. 抬起摇把。<br>2. 把摇把卡进自锁位。"
        },
        {
          "h": "故障 & 保养",
          "p": "刻度盘太松时：<br>1. 握住机身，轻轻晃动摇把。<br>2. 听到“咔”一声，就好了。<br>3. 如果还是松，取出磨芯，清洁磨芯。<br>清洁时只用刷子或气吹。<b>不要用任何液体</b>。磨芯很锋利。建议不要自己拆换磨芯。"
        },
        {
          "h": "说明书矛盾处",
          "p": "说明书里有一句：“从 START POINT 顺时针转到所需刻度”。这句话和“顺时针 = 调细”矛盾。请以“从 0 逆时针转 = 调粗”为准。"
        }
      ]
    },
    {
      "id": "fellow",
      "name": "Fellow Stagg EKG Pro",
      "sub": "电热手冲壶 · Woodland + Walnut · 0.9 L",
      "badge": "已注册 ✓",
      "quick": [
        [
          "开 / 待机",
          "按一下旋钮"
        ],
        [
          "设温度",
          "转动旋钮。单位已设为 °C。"
        ],
        [
          "计时",
          "长按旋钮 2 秒，启动 Brew Stopwatch"
        ],
        [
          "Pre-boil",
          "<b>保持关闭</b>。纽约自来水本身安全。打开它只会多等几分钟。"
        ]
      ],
      "details": [
        {
          "h": "菜单（Menu 键）",
          "p": "General（WiFi / 语言）· Units °F/°C · Altitude（设 <b>0 ft</b>）· Pre-boil · Chime · Schedule · Hold 15/30/45/60 min · Guide mode"
        },
        {
          "h": "Pre-boil 是什么",
          "p": "说明书原文：“Boil to sanitize water before heating to your target temperature”。意思是：水壶先把水烧开消毒，再降到目标温度。它对味道的影响可以忽略。但每壶水要多等几分钟。"
        },
        {
          "h": "规格 & 保修",
          "p": "1000–1200 W · 保修 2 年 · 已注册（不买延保）· WiFi / 固件更新用 Fellow app · <b>不要放在炉灶上</b>"
        }
      ]
    },
    {
      "id": "scale",
      "name": "Timemore 黑镜 Basic 3",
      "sub": "电子秤 · 白色 · 0.1 g · <b>无蓝牙</b>",
      "keymap": true,
      "quick": [
        [
          "左下 · 时钟",
          "<b>Timer</b>：短按 = 开始 / 暂停。长按 = 重置。"
        ],
        [
          "右上 · 饼图",
          "<b>Ratio</b>：短按 = 记录粉重。长按 = 打开 / 关闭粉水比。"
        ],
        [
          "右下 · 电源",
          "<b>TARE</b>：短按 = 归零。长按 = 休眠。"
        ],
        [
          "侧边开关",
          "拨到 off = 关机。拨向 M = 开机，并切换模式（标准 / 手冲 / 意式）。"
        ]
      ],
      "details": [
        {
          "h": "手冲模式",
          "p": "1. 按 TARE 归零。<br>2. 倒入粉。<br>3. 短按 Ratio。<br>4. 按 Timer。秤开始 3 秒倒计时。<br>秤检测到注水后，会自动开始计时。停止注水 40 秒后，秤会自动停止计时。"
        },
        {
          "h": "其他按键",
          "p": "长按 Timer 4 秒：打开 / 关闭声音。<br>快速连按 TARE 6 次：切换 g / oz。<br>意式模式下，重量变化超过 50 g 时，秤会自动唤醒。"
        },
        {
          "h": "规格",
          "p": "0.2–2000 g · Type-C 5V/1A–2A · 1600 mAh · 闲置 3 分钟自动关机 · 不防水"
        },
        {
          "h": "蓝牙",
          "p": "这台秤没有蓝牙，不能连接 App。所以你要手动记录数据。如果以后想自动记录重量 / 流速曲线，你需要换一台蓝牙秤。例如 Acaia，或者带蓝牙的 Timemore 黑镜型号。"
        }
      ]
    },
    {
      "id": "dripper",
      "name": "Blue Bottle 陶瓷滤杯",
      "sub": "日本有田 Kyuemon 窑 · 专用滤纸",
      "quick": [
        [
          "滤纸",
          "<b>不要预湿</b>"
        ],
        [
          "研磨粗细",
          "像粗海盐"
        ],
        [
          "水温",
          "90.5–96 °C（195–205 °F）"
        ],
        [
          "粉重 / 350 g 水",
          "拼配 30 g · 单品 22–24 g"
        ]
      ],
      "details": [
        {
          "h": "为什么拼配用 30 g，单品用 22–24 g",
          "p": "拼配豆烘得偏深，容易萃取。多用一些粉（粉水比约 1:11.7），醇厚度和甜感会更强。浅烘单品较难萃取。它需要更多水（粉水比约 1:15），才能冲出清晰度和酸质。闷蒸水量：拼配 60 g，单品 40 g。"
        },
        {
          "h": "对照：Fellow 小册子配方",
          "p": "参数：93.5–96 °C · 20 g / 320 g（1:16）· 研磨粗细：中至中粗 · 总时间 2:45–3:30<br>步骤：<br>1. 预湿滤纸。<br>2. 闷蒸：注水到 40 g，等 30–40 s。<br>3. 依次注水到 150 g → 250 g → 320 g（秤上累计重量）。"
        }
      ]
    }
  ],
  "method": {
    "summary": "大多数人只记“豆子 + 参数 + 一句口感”。长期最有价值的，是能跨杯、跨袋比较的数据。",
    "minimal": [
      "豆子",
      "养豆天数（自动算）",
      "S3 刻度",
      "粉重 / 水量",
      "水温 °C",
      "总时间",
      "一句口感",
      "评分 1–5",
      "下次改什么"
    ],
    "perBag": [
      "烘焙商",
      "产地",
      "处理法",
      "品种",
      "烘焙度",
      "烘焙日期",
      "价格 / 重量",
      "官方风味",
      "最佳配方",
      "是否回购"
    ],
    "compound": [
      "<b>养豆天数 × 风味</b>（按烘焙商分）：从第 7–10 天开始记录。之后每 3–5 天记一次。",
      "<b>你自己的 S3 刻度地图</b>：按处理法 × 烘焙度，记下最佳刻度。",
      "<b>“下次改 X”</b>：一次只改一个变量（参考 <a href=\"https://www.baristahustle.com/wp-content/uploads/2021/09/Coffee-Compass.pdf\">Coffee Compass</a>）。",
      "<b>偏好画像</b>：有一位作者记录了 3 年、200 多款豆。这位作者发现，80% 的高分豆是水洗非洲豆（<a href=\"https://www.smkfh.com/gao-bie-za-luan-wu-zhang-jian-li-ni-de-ge-ren/\">来源</a>）。",
      "<b>成本 / 库存</b>（算每杯成本）· <b>维护日期</b> · 有折射仪时，记录浓度 TDS / 萃取率 EY（<a href=\"https://www.scottrao.com/blog/2018/10/4/using-extraction-levels-to-rate-grinders\">Scott Rao</a>）"
    ],
    "pitfalls": [
      "记录疲劳：只在调新豆或做实验时详细记录。日常记录在 30 秒内完成。",
      "评分要用固定锚点：1 = 免费也不喝，5 = 愿意多付钱。进阶可参考 <a href=\"https://sca.coffee/sca-news/sca-new-cva-cupping-standards-7ga28\">SCA CVA</a>。",
      "不要写“细一点 / 好喝”。要写具体内容，例如“7.0 → 6.6 / 黑巧、尾韵微涩”。",
      "心情、湿度、每杯拍照都是可选项。"
    ],
    "tools": [
      {
        "name": "Notion 两表",
        "rec": true,
        "desc": "豆子表 + 冲煮表。用公式自动算养豆天数和每杯成本。推荐。"
      },
      {
        "name": "Beanconqueror",
        "desc": "免费。讨论里提到最多。字段丰富，可以导出数据。",
        "url": "https://beanconqueror.com/blog/customize-your-workflow/"
      },
      {
        "name": "Filtru",
        "desc": "专门的咖啡日志 App，界面更简洁。",
        "url": "https://getfiltru.com/coffee-journal-app/"
      }
    ],
    "sources": [
      [
        "Reddit · 记录哪些变量",
        "https://www.reddit.com/r/pourover/comments/18eapiv/starting_a_pourover_log_what_variables_should_i/"
      ],
      [
        "Reddit · 大家怎么记",
        "https://www.reddit.com/r/pourover/comments/1rp3a93/how_do_you_folks_log_your_brews/"
      ]
    ]
  },
  "changelog": [
    {
      "date": "2027-01-02",
      "items": [
        "推送 Morning Gradient 第 90 课 FD6「真正在过滤的是粉层，不是滤纸：涩感可能是一道「过滤题」」：滤杯与滤纸分支第二节深入课（来源：Coffee ad Astra 2022 涩感机制文、2019 滤纸分析，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2027-01-02.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送。",
        "新闻：48 小时内 Daily Coffee News、Perfect Daily Grind、Sprudge 与 X 上没有新的值得说的消息。"
      ]
    },
    {
      "date": "2027-01-01",
      "items": [
        "推送 Morning Gradient 第 89 课 RT8「粉水比管的是浓度，还是萃取率？浸泡式里，萃取率几乎钉在 21%」：比例与温度分支第二节深入课（来源：Liang 等 2021 Scientific Reports、Guinard 等 2023 Journal of Food Science、UC Davis 2025、Barista Hustle 2021）。",
        "配图：方向 A 手绘水彩，路径 images/2027-01-01.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送。",
        "新闻：Daily Coffee News 12/31 报道欧盟零毁林法规（EUDR）已于 12/30 对中大型经营者生效，小微经营者期限为 2027-06-30。"
      ]
    },
    {
      "date": "2026-12-31",
      "items": [
        "推送 Morning Gradient 第 88 课 WA6「水壶底那层白壳：煮水时，「暂时硬度」连同碱度一起沉到壶底」：水分支第二节深入课（来源：Barista Hustle 2020、Chemistry LibreTexts、Thames Water，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-31.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送。",
        "新闻：Daily Coffee News 12/30 年度科学回顾（WCR 大型品种试验、对罗布斯塔「抗气候」说法的质疑、Libex 杂交种）；同日报道哥本哈根大学 61 人研究：常喝咖啡的人肠道菌群更丰富、小肠 pH 更低（相关性研究，未证明健康收益）。"
      ]
    },
    {
      "date": "2026-12-30",
      "items": [
        "推送 Morning Gradient 第 87 课 PR6「处理法的后半场：豆子为什么要「慢慢晒干」？」：处理法分支第二节深入课（来源：PLOS One 2021、Perfect Daily Grind 2020/2017、SICC、Royal Coffee，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-30.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送。",
        "新闻：Daily Coffee News 12/29 年度回顾——欧盟毁林法规（EUDR）对大中型企业 12/30 起生效、小企业 2027-06-30；家用器材年度回顾提到 Cosori Juni 的粉床振动、Breville Spiral Luxe 一键研磨冲煮。"
      ]
    },
    {
      "date": "2026-12-29",
      "items": [
        "推送 Morning Gradient 第 86 课 PO6「最后那一晃，转的是什么？」：注水分支第二节深入课（来源：Coffee ad Astra 2019、Barista Hustle 2020，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-29_v2.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送。",
        "新闻：Daily Coffee News 12/28 年度回顾——研磨器材越来越「专门化」（Option-O 双头 Lagom GDS、Muvna Mammoth 可换刀盘仓、April × Timemore 手摇磨）。"
      ]
    },
    {
      "date": "2026-12-28",
      "items": [
        "推送 Morning Gradient 第 85 课 GR6「冷冻的豆子要不要回温再磨？冷豆更脆，碎得更「齐」」：研磨分支第二节深入课（来源：Uman 等 2016 Scientific Reports、Barista Hustle 2017、Perfect Daily Grind 采访，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-28.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：近 48 小时假期，Daily Coffee News、Perfect Daily Grind 与 Sprudge 均无新的值得说的新闻。"
      ]
    },
    {
      "date": "2026-12-27",
      "items": [
        "推送 Morning Gradient 第 84 课 TA11「糖几乎烤光了，咖啡为什么还会「甜」？」：品鉴与风味分支第一节深入课（来源：SCA 2024 咖啡甜感研究、Barista Hustle 2018，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-27.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：近 48 小时圣诞假期，行业新闻很少；Sprudge 12/25 在 X 提醒第 18 届 Sprudgie Awards 读者投票开放到 2027-01-10（入围名单 12/18 公布，Notable Roaster 里有纽约 Coffee Project NY 和巴黎 Tanat Coffee）。"
      ]
    },
    {
      "date": "2026-12-26",
      "items": [
        "推送 Morning Gradient 第 83 课 EX9「同样 20% 萃取率，为什么手冲更锋利、浸泡更圆润？从浓度梯度看两套「风味均衡器」」：萃取原理分支第二节深入课（来源：Coffee ad Astra 2019、Scott Rao 2017，当天打开全文核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-26.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：Daily Coffee News 12/24：Rabobank 分析指巴西米纳斯吉拉斯州有约 16.2 万公顷待修复牧场可无毁林改种阿拉比卡；Nespresso 确认调整胶囊配方（10 颗装 Melozio Vertuo 粉重从 125 g 缩至 108 g，引发变淡争议）；SCA 三位资深高管离任；同日 2026 商用设备年度盘点聚焦「高浓萃取、多饮品矩阵、台下锅炉」，Atomic Coffee 与 Overpotential 推出低压电流电化学风味处理冷萃 Potential。"
      ]
    },
    {
      "date": "2026-12-25",
      "items": [
        "今日一课 IN6（行业与文化 · 深入）：精品咖啡的「50 吨分水岭」——拆解小烘焙商扩张后风味为何向「安全牌」收拢的采购、烘焙产能与渠道三层机制（也完成了 13 个分支全部「深入」级别的首轮覆盖）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-25.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：Daily Coffee News 12/24：Rabobank 报告巴西米纳斯吉拉斯州有 16.2 万公顷待修复牧场可做零毁林扩产；Nespresso 确认调整部分胶囊，Business Insider 测得 10 颗装 Melozio Vertuo 粉重由 125 g 减至 108 g（缩水近 14%）；SCA 宣布三位资深高管离任。Daily Coffee News 12/23–24：2026 年度盘点巨头并购（KDP 180 亿美元收购 JDE Peet's、Blue Bottle 易主瑞幸控股股东）与商用器具「更浓缩、隐藏锅炉、自动手冲」趋势。"
      ]
    },
    {
      "date": "2026-12-24",
      "items": [
        "推送 Morning Gradient 第 81 课 MA6「刀盘的「一生」：从新刀「磨合」到钝刀「碾碎」，磨豆机里正在发生什么物理变化？」：器具维护分支第一节深入课（来源：Jonathan Gagné 2019 Coffee ad Astra、Barista Hustle 2021 Cupping with old burrs、Barista Hustle 2020 Changing Grinder Burrs，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-24.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：Daily Coffee News 12/23：发布 2026 商业盘点《Big Coffee Got Even Bigger》，除 KDP 180 亿美元收购 JDE Peet's 外，重点点名中国咖啡资本出海（雀巢确认将 Blue Bottle 出售给瑞幸最大股东、瑞幸与 Mubadala 10 亿美元交易、库迪拓展美国），并指美国商超咖啡涨至新高下精品咖啡需求依然坚挺；Perfect Daily Grind 12/23：报道瑰夏（Gesha）正从巴拿马走向玻利维亚、秘鲁、巴西、台湾与印度（如 Subko 烘焙印度泰米尔纳德邦日晒瑰夏），烘焙商逐渐按各产区风土独立表达瑰夏，而非只拿巴拿马做唯一标尺。"
      ]
    },
    {
      "date": "2026-12-23",
      "items": [
        "推送 Morning Gradient 第 80 课 OR6「「风土」不是玄学，也不是「火山土」：决定产区风味的核心，其实是温度拉慢的成熟时钟」：产区分支第一节深入课（来源：Williams 等 2022 Foods / PMC9265435、Ahmed 等 2021 Frontiers in Plant Science，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-23.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：Daily Coffee News 12/22：发布 2026 美国东北部 10 家亮眼新开咖啡馆年度盘点，纽约多家入榜（布鲁克林全预约制的 Field Study Coffee、乌克兰资深从业者创立的 Simpl Coffee，以及南加州东进纽约的 Canyon Coffee 与 Goodboybob）；Perfect Daily Grind 12/22：探讨客制化特调饮品在精品咖啡圈的地位（18–34 岁消费者中 3/4 偏爱定制饮品，今年布鲁塞尔世界咖啡调酒大赛 WCIGS 冠军是来自中国的 Andy Philein，精品店用自制低糖糖浆可让特调与单品并存）。"
      ]
    },
    {
      "date": "2026-12-22",
      "items": [
        "推送 Morning Gradient 第 79 课 VA5「全世界的阿拉比卡，骨子里都带一半罗布斯塔？从 35 万年前的基因瓶颈，到 F1 杂交种如何兼顾好喝与抗病」：豆种分支第一节深入课（来源：Salojärvi 等 2024 Nature Genetics、World Coffee Research 2019 F1 Hybrids Explainer、World Coffee Research 2024 Arabica Genome，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-22.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：Daily Coffee News 12/21：韩国最大连锁咖啡 Mega MGC Coffee（本土超 4,500 店）首次进军美国，在曼哈顿 Flatiron（14 W. 23rd St.）直营试营业（美式 $3.95、拿铁 $4.95，主打大杯平价与韩式炒谷粉等特色饮品）；Perfect Daily Grind 12/21：剖析精品烘焙商难以跨出本地市场的瓶颈（本地竞争拥挤、跨城高固定成本、需专职销售与先投设备）。"
      ]
    },
    {
      "date": "2026-12-21",
      "items": [
        "推送 Morning Gradient 第 78 课 RO6「把豆子冻进冰箱，到底冻住了什么？低温按下的不是「冰冻」，是老化时钟的慢放键」：烘焙与养豆分支第二节深入课（来源：Uman & Hendon 等 2016 Scientific Reports、Manchester Coffee Archive 2022、Perfect Daily Grind 2025-09-11，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-21.png。",
        "旅游期间（2026-12-21 至 2027-01-10）：暂停冲煮参数与养豆天数推送，两袋豆子已在冰箱冷冻保存。",
        "新闻：X 12/20：印度奥里萨邦 Koraput 咖啡在 Parab 2026 节用 543,210 颗咖啡豆（75 公斤）拼出「KORAPUT COFFEE」创吉尼斯世界纪录，推广当地原住民荫栽阿拉比卡；DCN 与 PDG 周末未更新（最新为 12/18）。"
      ]
    },
    {
      "date": "2026-12-20",
      "items": [
        "推送 Morning Gradient 第 77 课 FD5「平底滤杯为什么更容易甜？滤杯形状改的不是流速，是整块粉层的受水均匀度」：滤杯与滤纸分支第一节深入课（来源：Frost 等 2019 PubMed 31269246、SCA Coffee Decoded 2026-11-09、Coffee ad Astra 2020，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-20.png。",
        "今日冰冲：配方不变，照旧 5 段（60/105/150/190/230 g；S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；Devoción 养豆第 38 天。",
        "新闻：Sprudge 12/18：布鲁克林 Partners Coffee（Bedford 店）12/23 10:00–15:00 办免费客座咖啡师活动（2027 韩国手冲冠军 Kun Park 等，带来首尔 Felt Coffee 多支豆子）；Daily Coffee News 12/18：ICO 报告 2025/26 全球生豆出口创 1.2391 亿袋新高（罗布斯塔涨 12.3% 首破 5000 万袋）；Sprudge 12/18：第 18 届 Sprudgie Awards 入围公布，纽约 Coffee Project NY 入围 Notable Roaster。"
      ]
    },
    {
      "date": "2026-12-18",
      "text": "新增第 75 课 WA5（水 · 深入）：《镁、钙、钠都是矿物质，为什么只有镁和钙能把风味「抓」出豆子》+ 手绘配图；Devoción 养豆第 36 天，冰冲配方照旧 5 段。"
    },
    {
      "date": "2026-12-17",
      "items": [
        "推送 Morning Gradient 第 74 课 PR5「豆子晒太阳时还活着：日晒和水洗的差别，一部分是种子自己长出来的」：处理法分支第一节深入课（来源：Bytof 2007 / Selmar 2006 PubMed 摘要、Selmar 2005 ASIC 论文，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-17.png。",
        "今日冰冲：配方不变，照旧 5 段（60/105/150/190/230 g；S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），先测完昨天的改动。",
        "新闻：Daily Coffee News 12/16：印尼研究用两种乳酸菌发酵 72 小时，把一支利比里卡的杯测分从 77.71 提到 87.57（Heliyon，2026 年 10 月）；Daily Coffee News 12/16：首届 Best of Canephora Brazil 拍卖，冠军批次每公斤 $700（每磅 $317.51）。"
      ]
    },
    {
      "date": "2026-12-16",
      "items": [
        "推送 Morning Gradient 第 73 课 PO5「粉层上那摊水有多高：一段注多少，决定多少水绕过咖啡」：注水分支第一节深入课（来源：Coffee ad Astra · The Four Rules of Optimal Coffee Percolation，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-16.png。",
        "今日冰冲：只改注水分段，4 段改 5 段（60/105/150/190/230 g，每段 40–45 g），其余不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）。",
        "新闻：Sprudge 12/14：Communal Space（Pasadena）的 Aaron Zhao 赢得 2027 美国烘焙师锦标赛（Kona 举办），将代表美国参加 2027 年 4 月新奥尔良的世界赛；Perfect Daily Grind 12/15：Simonelli 集团与 Camerino 大学的联合研究中心 RICH 办了首届 Science-Driven Coffee Cup，130 多人、来自 16 个国家。"
      ]
    },
    {
      "date": "2026-12-15",
      "items": [
        "推送 Morning Gradient 第 72 课 GR5「磨豆时的静电：粉为什么乱飞、抱团，喷一下水为什么管用」：研磨分支第一节深入课（来源：University of Oregon 新闻稿转述 Matter 2023 论文；Clive Coffee 对 Hoffmann RDT 实验的分析，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-15.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），只加研磨前喷水 4–5 下。",
        "新闻：Daily Coffee News 12/14：Frontiers in Plant Science 研究用危地马拉 Antigua 7 年杯测数据推算，高升温情景下咖啡平均价值最多降 15.6%。"
      ]
    },
    {
      "date": "2026-12-14",
      "items": [
        "推送 Morning Gradient 第 71 课 MA5「壶底那层白：水垢怎么来，会不会让 95 °C 不准」：器具维护分支进阶第 2 课，补满这一格（来源：Chemistry LibreTexts Hard Water；NYC DEP 2025 水质报告；Fellow 帮助中心与博客，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-14.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；冲前看一眼壶底有没有水垢。",
        "新闻：48 小时内没有值得说的。"
      ]
    },
    {
      "date": "2026-12-13",
      "items": [
        "推送 Morning Gradient 第 70 课 FD4「滤纸也是一道阀门：孔有多大，会不会被细粉堵住」：滤杯与滤纸分支进阶第 2 课，补满这一格（来源：Coffee ad Astra 2019 滤纸分析；The Coffee Compass Blue Bottle 滤杯评测，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-13.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；预湿时加量一个空杯基线。",
        "新闻：Perfect Daily Grind 12/11 周报：Terres de Café 在巴黎 Légendes 开放咖啡 omakase（每场最多 6 人、90 分钟、手冲 / ibrik / 冷冻浓缩玛奇朵 / 意式四段）；Starbucks 抹茶销售额超 10 亿美元，三年翻三倍，带动下午客流。"
      ]
    },
    {
      "date": "2026-12-12",
      "items": [
        "推送 Morning Gradient 第 69 课 RT6「粉水比没变，粉层变薄了：配方为什么不能直接除以 2」：比例与温度分支进阶第 2 课，补满这一格（来源：Scott Rao 2025 / 2020；Barista Hustle P 3.02；Devoción 官网，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-12.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；袋底不够 30 g 时给出 25 g 缩比版本。",
        "新闻：Perfect Daily Grind 12/11 引 ICO：2025-26 全球生豆出口创纪录 1.2391 亿袋，罗布斯塔 +12.3%、阿拉比卡 −5%，四年短缺后回到约 300 万袋过剩；Daily Coffee News 12/11 引 Reuters：哥伦比亚 2027 年开始种耐热新阿拉比卡品种 fronterra，适合海拔 800–1,200 m。"
      ]
    },
    {
      "date": "2026-12-11",
      "items": [
        "推送 Morning Gradient 第 68 课 IN5「「83 分」是谁打的：SCA 把一张总分表拆成了四张」：行业与文化分支进阶第 2 课，补满这一格（来源：SCA 官网 CVA / Standards / What is Specialty Coffee；Sprudge 2023，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-11.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；描述和喜好分两栏记。",
        "新闻：Sprudge 12/9 气候研究：危地马拉 17 个农场 2015–2021 年杯测分平均降 0.9 分，对应价格降 13.6%；Sprudge 12/10 首尔与 Ediya 等签约，回收咖啡馆咖啡渣（全市约 19,000 家店，每天约 57 吨）。"
      ]
    },
    {
      "date": "2026-12-10",
      "items": [
        "推送 Morning Gradient 第 67 课 VA4「哥伦比亚一半的咖啡是 Castillo：带罗布斯塔血统，就一定不好喝吗？」：豆种分支进阶第 2 课，补满这一格（来源：World Coffee Research；Cenicafé 2018；Coffeelands 2015；Devoción 官网，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-10.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；喝时分辨焦糖可可一侧和涩干一侧。",
        "新闻：Daily Coffee News 12/9 Caffree 融资 600 万美元，用酶把冲好的咖啡里的咖啡因转成可可碱；Daily Coffee News 12/9 实验处理法的隐性成本：墨西哥 Chiapas 约 1,000 kg 鲜果实验失败，最后进了速溶合同。"
      ]
    },
    {
      "date": "2026-12-09",
      "items": [
        "推送 Morning Gradient 第 66 课 WA4「滤水壶里有两样东西：活性炭去氯，树脂会吃掉碱度」：水分支进阶第 2 课，补满这一格（来源：Barista Hustle；Brita 官网；Home-Barista 论坛，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-09.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；先记下冲咖啡用的是哪种水。",
        "新闻：Daily Coffee News 12/8 印尼研究用 AI 电子鼻区分两组阿拉比卡，准确率 95%；Perfect Daily Grind 12/8 精品咖啡里的 omakase（交给咖啡师安排的品鉴套餐）。"
      ]
    },
    {
      "date": "2026-12-08",
      "items": [
        "推送 Morning Gradient 第 65 课 RO5「第 26 天的豆子：香气不是一起变老的」：烘焙与养豆分支深入第 1 课（来源：Glöss et al. Chimia 2014；Devoción 官网，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-08.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10）；磨前先闻整豆和粉，记香气基线；豆袋挤空气封紧。",
        "新闻：Daily Coffee News 12/7 厄瓜多尔农场基因检测：按 Sidra / Gesha 买的种子，四组里两组不符；Daily Coffee News 12/7 纽约新烘焙商 Earnest Pursuit 用带单向排气阀的可重复用铁罐装豆。"
      ]
    },
    {
      "date": "2026-12-07",
      "items": [
        "推送 Morning Gradient 第 64 课 MA4「磨豆机里的旧粉：残粉、氧化的油和那一口陈味」：器具维护分支进阶第 1 课（来源：Timemore S3 说明书；Huynh-Ba et al. ASIC 摘要；Perfect Daily Grind 2021；Coffearium；Barista Hustle；Devoción 官网，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-07.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），磨豆前先刷干净 S3。",
        "新闻：过去 48 小时没有值得说的。"
      ]
    },
    {
      "date": "2026-12-06",
      "items": [
        "推送 Morning Gradient 第 63 课 IN4「一袋 $25.25，生豆只占几块钱：C 价格、保底价和直采」：行业与文化分支进阶第 1 课（来源：ICE 合约页；Daily Coffee News 11/18、11/19；Perfect Daily Grind 12/1；Barista Hustle；Devoción 官网，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-06.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），继续低而稳的注水，等反馈再动下一个变量。",
        "新闻：Sprudge 12/4 Palatti 手冲电热壶在北美正式零售（$179.99；两种可换壶嘴，1 °C 调温，60 分钟保温）；Daily Coffee News 12/4 厄瓜多尔研究：咖啡果自然发酵里的酵母有益生菌潜力（只在实验室阶段）。"
      ]
    },
    {
      "date": "2026-12-05",
      "items": [
        "推送 Morning Gradient 第 62 课 PR4「叫 Honey，其实是水洗：发酵怎样给酸定调」：处理法分支进阶补到第 2 课（来源：Devoción 官网；Zhang et al. 2019；Barista Hustle 课程页与 2023 文章，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-05.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），不加新变量，继续低而稳的注水。",
        "新闻：Perfect Daily Grind 12/4 周报：哥伦比亚咖啡种植者协会明年开始种低海拔品种 Fronterra；2026 世界爱乐压大赛 12/6 在墨西哥城举行。"
      ]
    },
    {
      "date": "2026-12-04",
      "items": [
        "推送 Morning Gradient 第 61 课 PO4「壶嘴离粉多高：注水高度就是搅动的力度」：注水分支进阶补到第 2 课（来源：Barista Hustle 2021；Coffee ad Astra 2020；Scott Rao 2016，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-04.png。",
        "今日冰冲：配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），只改注水高度：低而稳，水柱不碎。",
        "新闻：Daily Coffee News 12/3 报道格鲁吉亚 Shavi Coffee 在华盛顿 D.C. 开始烘焙，进入美国市场。"
      ]
    },
    {
      "date": "2026-12-03",
      "items": [
        "推送 Morning Gradient 第 60 课 RT5「壶里 95 °C，粉层里没有 95 °C：萃取温度看的是「浆」」：比例与温度分支进入进阶（来源：Barista Hustle 2020；Coffee ad Astra 2018；Batali 等 2020 Scientific Reports，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-03.png。",
        "今日冰冲：Devoción 第 2 杯配方仍不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），新增两条保温小动作：预湿时烫透陶瓷滤杯、段间不让粉层露出。",
        "新闻：Daily Coffee News 12/2 报道本轮 El Niño 冲击小农，Solidaridad 估计哥伦比亚今年咖啡已减产约 20–30%。"
      ]
    },
    {
      "date": "2026-12-02",
      "items": [
        "推送 Morning Gradient 第 59 课 WA3「碱度怎样吃掉酸：冰冲的「缓冲账」」：水分支进入进阶（来源：SCA《25》第 9 期 Wellinger；Coffee ad Astra 2018，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-02.png。",
        "今日冰冲：Devoción 第 2 杯配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），新增一项确认：冰块和热水用同一种水。",
        "新闻：Daily Coffee News 12/1 报道日本昭和药科大学的小样本研究（20 人、无对照组）：闻 5 分钟现煮咖啡香后，自评紧张、疲劳等负面情绪下降。"
      ]
    },
    {
      "date": "2026-12-01",
      "items": [
        "整理：冲煮记录补上 Devoción 冰冲 #1（11/21，来自 Coffee Log）；待办改成 Devoción 第 2 杯和 11/29 热冲待报告；S3 当前刻度改为冰冲 5.9 / 热冲 6.2；三节复盘课号改为 REV1–REV3。",
        "推送 Morning Gradient 第 58 课 FD3「滤纸要不要预湿：纸味、贴壁和冰冲的坑」（来源：Coffee ad Astra 2019；Trade Coffee，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-12-01.png。",
        "今日冰冲：Devoción 第 2 杯配方不变（S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10），备料改成在马克杯上预湿滤纸再移到冰壶上。",
        "新闻：Daily Coffee News 11/30 报道曼哈顿 Nolita 一带的 Park at Kims（119 Elizabeth St.），主打韩国烘焙商的多烘焙商咖啡馆；Sprudge 近 48 小时以 Cyber Monday 促销为主。"
      ]
    },
    {
      "date": "2026-11-30",
      "items": [
        "推送 Morning Gradient 第 57 课 FD2「醇厚度从哪来：滤纸挡住了什么」：第三阶段结束，回到滤杯与滤纸分支（来源：Barista Hustle 2021；Gloess et al. 2013；PubMed 28873752、29735059，当天打开核对）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-30.png。",
        "今日冰冲换成 Devoción 第 2 杯，只改冰水比：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g，目标 2:50–3:10。",
        "新闻：近 48 小时 Daily Coffee News、Perfect Daily Grind、Sprudge 以节日礼物和促销清单为主，没有值得单独说的。"
      ]
    },
    {
      "date": "2026-11-29",
      "items": [
        "推送 Morning Gradient 第 56 课「第三阶段复盘：冰咖啡和冷萃」：11 课（EX5–EX8 等）收成「烘焙度 → 萃取方式 → 稀释与温度」三层（来源：Rao, Fuller & Grim 2020；Batali et al. 2022，当天复核）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-29.png。",
        "今日冰冲沿用 Giant Steps 基准，不改变量：S3 6.3 / 30 g 粉 / 140 g 冰 / 93 °C 热水 210 g；11/21 后没有新的在家冲煮记录，对照实验结果待补。",
        "新闻：DCN 11/27 周报：Chuck Mack Design 发布不锈钢螺旋滤器 Lefty（浸泡 + 滤滴二合一）；World Coffee Research 等开发 DNA 检测工具，加快阿拉比卡育种；据 Bloomberg，星巴克请花旗、摩根士丹利筹备可能出售日本业务。"
      ]
    },
    {
      "date": "2026-11-28",
      "items": [
        "推送 Morning Gradient 第 55 课 EX8「Giant Steps：冰冲 vs 冷萃对照实验」（来源：Batali et al. 2022 Foods；SCA News Batali 解读；Batali et al. 2020 Scientific Reports；Steen et al. 2017 Food Chemistry 摘要）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-28.png。",
        "今日冰冲换成 Giant Steps 对照杯，基准配方不改：S3 6.3 / 30 g 粉 / 140 g 冰 / 93 °C 热水 210 g / 参考总时间 2:30–3:00。",
        "冷萃兑水从 1:1 改成主杯 1:0.5，为了让估算浓度（约 2.0%）和冰冲对齐；1:1 作可选第三杯。",
        "新闻：PDG 11/27 周报：Global Coffee Awards 欧洲赛立陶宛 Huracán Coffee 总冠军（含植物奶 Flat White 金奖）；美国 11/26 提议对 14 个经济体加关税，巴西、越南、印尼、印度在列，咖啡可能仍豁免；illycaffè 据报考虑 2027 年上市。"
      ]
    },
    {
      "date": "2026-11-27",
      "items": [
        "推送 Morning Gradient 第 54 课 OR5「什么豆子适合冰冲和冷萃」（来源：Rao, Fuller & Grim 2020；Rao & Fuller 2018；Stumptown 冷萃 FAQ）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-27.png。",
        "今日冰冲配方沿用 11/23（Devoción 第 2 杯还没冲）：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g / 目标总时间 2:50–3:10。",
        "为 11/28 EX8 对照实验给出冷萃配方：Giant Steps 50 g + 冷的过滤水 265 g（1:5.3），冰箱浸泡约 16 小时，1:1 兑水。",
        "新闻：Sprudge 11/26 在 X 上宣布年度奖项（Best New Cafe、Notable Roaster 等）开放提名；Blue Bottle 11/25 在 X 上重新上架越南 Quang Tri 96B Excelsa 日晒豆（非阿拉比卡，仅线上）。"
      ]
    },
    {
      "date": "2026-11-26",
      "items": [
        "推送 Morning Gradient 第 53 课 MA3「冷萃怎么存才安全」（来源：Lopane et al. 2024；21 CFR 113.3；BioFoodTech 冷萃说明页；Stumptown 客服页）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-26.png。",
        "今日冰冲配方沿用 11/23（Devoción 第 2 杯还没冲）：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g / 闷蒸 0:00–0:45 / 目标总时间 2:50–3:10。",
        "预告：11/28 EX8 Giant Steps 冰冲 vs 冷萃对照实验，冷萃需最晚 11/27 晚上开泡；11/27 推送要附冷萃配方。",
        "新闻：Daily Coffee News 11/25 报道 USDA FAS 报告：印尼 2026/27 产季咖啡产量预计降 8.2% 至 1,135 万袋（每袋 60 kg），主要因洪水和长期干旱；苏门答腊北部阿拉比卡下调到 135 万袋。"
      ]
    },
    {
      "date": "2026-11-25",
      "items": [
        "推送 Morning Gradient 第 52 课 IN3「氮气冷萃：气泡怎样让口感变滑」（来源：Lee & Devereux 2011；Angeloni et al. 2020；Claassen et al. 2021；SCA News 合作方稿件）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-25.png。",
        "今日冰冲配方沿用 11/23（Devoción 第 2 杯还没冲）：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g / 闷蒸 0:00–0:45 / 目标总时间 2:50–3:10。",
        "新闻：Daily Coffee News 11/24 报道牛津大学一项近 98 万人的英国研究：偏好「很烫」饮品的人，食管鳞癌相对风险约为偏好「温」的 3.17 倍（观察性研究，不能证明因果）。"
      ]
    },
    {
      "date": "2026-11-24",
      "items": [
        "推送 Morning Gradient 第 51 课 PO3「冷滴：不浸泡，让冷水慢慢过」（来源：Córdoba et al. 2021；Wang et al. 2025；JayArr 整理的 Hario Water Dripper 说明书；Angeloni et al. 2019）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-24.png。",
        "今日冰冲配方沿用 11/23（Devoción 第 2 杯还没冲）：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g / 闷蒸 0:00–0:45 / 目标总时间 2:50–3:10。",
        "新闻：Daily Coffee News 11/23 报道一项 59 篇研究、约 205 万人的荟萃分析：喝咖啡与抑郁几率低 13% 相关（观察性研究，不能证明因果）。"
      ]
    },
    {
      "date": "2026-11-23",
      "items": [
        "推送 Morning Gradient 第 50 课 RT4「冷萃浓缩液和稀释」（来源：Stumptown 冷萃 FAQ；Blue Bottle Hario 冷萃瓶指南；Kwok et al. 2020；Cordoba et al. 2019）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-23.png。",
        "今日冰冲配方：Devoción 第 2 杯，只改冰和热水的分配：S3 5.9 / 30 g 粉 / 120 g 冰 / 95 °C 热水 230 g / 闷蒸 0:00–0:45 / 目标总时间 2:50–3:10。",
        "新闻：近 48 小时 Daily Coffee News、Perfect Daily Grind、X 上无值得说的咖啡新闻。"
      ]
    },
    {
      "date": "2026-11-22",
      "items": [
        "推送 Morning Gradient 第 49 课 EX7「冷萃为什么喝起来更低酸」（来源：Rao & Fuller 2018；Cordoba et al. 2019；SCA News 25-15 UC Davis pH / 可滴定酸研究）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-22.png。",
        "今日冰冲配方沿用 11/19（Devoción 第 1 杯仍未冲）：S3 5.9 / 30 g 粉 / 140 g 冰 / 95 °C 热水 210 g / 闷蒸 0:00–0:45 / 目标总时间 2:40–3:00；附可选冷萃 vs 冰冲并排对比。",
        "新闻：近 48 小时 Daily Coffee News、Perfect Daily Grind 无新的重要内容（最新一期 11/20 已在昨天写过）。"
      ]
    },
    {
      "date": "2026-11-21",
      "items": [
        "推送 Morning Gradient 第 48 课 EX6「冷萃的萃取动力学：时间、温度、研磨、比例」（来源：Fuller & Rao 2017；Cordoba et al. 2019；Kwok et al. 2020；Stumptown、Blue Bottle 官方冷萃指南）。",
        "配图：方向 A 手绘水彩，路径 images/2026-11-21.png。",
        "今日冰冲配方沿用 11/19（Devoción 第 1 杯仍未冲）：S3 5.9 / 30 g 粉 / 140 g 冰 / 95 °C 热水 210 g / 闷蒸 0:00–0:45 / 目标总时间 2:40–3:00；附可选家用冷萃小试（Giant Steps，约 28 g : 350 g，中粗，6–8 小时）。",
        "新闻：PDG 11/20 周报，ICE 认证阿拉比卡库存 11/16 降到 186,414 袋，27 年来最低；DCN 11/20 周报，Bosch 北美新款 VeroCafe 全自动咖啡机带冷萃模式。"
      ]
    },
    {
      "date": "2026-11-20",
      "items": [
        "推送 Morning Gradient 第 47 课 TA10「低温怎样改变香气和酸感」（来源：Talavera et al. 2005 Nature；Adhikari et al. 2019；UC Davis Ristenpart 团队消费者试喝研究）。",
        "配图：方向 A 手绘水彩，images/2026-11-20.png。",
        "今日冰冲配方沿用 11/19（昨天没冲）：S3 5.9 / 30 g 粉 / 140 g 冰 / 95 °C 热水 210 g / 闷蒸 0:00–0:45 / 目标总时间 2:40–3:00。",
        "新闻：DCN 11/19，巴西 2026/27 产季估计创纪录 72.5 百万袋，但后期大雨拉低了部分阿拉比卡的品质。"
      ]
    },
    {
      "date": "2026-11-19",
      "items": [
        "推送 Morning Gradient 第 46 课 RT3「热水与冰的比例：稀释和浓度」（来源：James Hoffmann《Better than cold brew》视频；Blue Bottle Hot Over Ice 指南）。",
        "配图：方向 A 手绘水彩，images/2026-11-19.png。",
        "换新豆：Devoción House Blend Honey（烘焙日期 2026-11-12），加入豆子列表。",
        "今日冰冲配方：S3 5.9 / 30 g 粉 / 140 g 冰 / 95 °C 热水 210 g / 闷蒸 0:00–0:45 / 目标总时间 2:40–3:00。",
        "新闻：DCN 11/18，FDA 撤销二氯甲烷的几项食品用途（2027-01-11 生效），但脱因咖啡用途仍待另一份请愿裁定。"
      ]
    },
    {
      "date": "2026-11-18",
      "items": [
        "推送 Morning Gradient 第 45 课 EX5「冰手冲为什么要磨细」，第三阶段（冰咖啡和冷萃）开课（来源：Blue Bottle Hot Over Ice 指南；PDG《What is flash brew coffee?》）。",
        "配图：方向 A 手绘水彩，images/2026-11-18.png。",
        "今日冲煮配方改为冰冲：S3 6.1（比基准 6.3 调细 2 格）/ 30 g 粉 / 140 g 冰 / 93 °C 热水 210 g / 目标总时间 2:30–2:50。",
        "Giant Steps 养豆第 63 天；新闻：DCN 11/17 报道 UK Biobank 研究，咖啡与帕金森风险的关联可能取决于 CYP1A2 咖啡因代谢基因。"
      ]
    },
    {
      "date": "2026-11-17",
      "items": [
        "推送 Morning Gradient 第 44 课「第二阶段复盘：气味与豆子」（来源：Coffee Review 2012 Low-Acid Coffees；SCA 风味轮使用说明八步）。",
        "配图：方向 A 手绘水彩，images/2026-11-17.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增：给香气卡每格贴来源标签（烘焙 / 豆子 / 说不清）。",
        "Giant Steps 养豆第 62 天，余量估约 250 g（未核实）。新闻：DCN 11/16 专栏，美国 CBP 今年发布首个针对咖啡的强迫劳动进口禁令，欧盟强迫劳动法规明年全面生效。"
      ]
    },
    {
      "date": "2026-11-16",
      "items": [
        "推送 Morning Gradient 第 43 课 TA9「盲闻 Giant Steps：给它写一张香气卡」（来源：SCA 风味轮使用说明八步；Blue Bottle Giant Steps 官方页）。",
        "配图：方向 A 手绘水彩，images/2026-11-16.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增五格香气卡（干香、湿香、入口、放凉、尾韵），先盲写再对照豆袋。",
        "Giant Steps 养豆第 61 天，约 280 g。新闻：48 小时内 DCN、PDG 无新报道；Sprudge 在 X 上重推了 11/9 的旧文（Ohio State 用化学预测生豆风味）。"
      ]
    },
    {
      "date": "2026-11-15",
      "items": [
        "推送 Morning Gradient 第 42 课 TA8「气味对照练习：咖啡旁边放参照物」（来源：WCR Sensory Lexicon 2.0；Cain 1979 Science 摘要）。",
        "配图：方向 A 手绘水彩，images/2026-11-15.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增 3 个参照物对照闻。",
        "Giant Steps 养豆第 60 天，约 280 g。新闻：DCN 11/13 周报，肯塔基大学开设咖啡科学与文化证书（含「咖啡感官科学」课）；ICO 10 月综合价 2.6126 美元/磅，环比 −0.3%。"
      ]
    },
    {
      "date": "2026-11-14",
      "items": [
        "推送 Morning Gradient 第 41 课 OR4「低酸醇厚的豆子怎么挑」（来源：Coffee Review 2012 低酸咖啡杯测；Blue Bottle 酸度说明页；Regions Coffee Supply 低酸指南）。",
        "配图：方向 A 手绘水彩，images/2026-11-14.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「两个词」练习和下一袋清单。",
        "Giant Steps 养豆第 59 天，约 280 g。新闻：PDG 11/13 周报，ICE 公制阿拉比卡期货首批成交；Cecafé 巴西 10 月出口 532.7 万袋创纪录。"
      ]
    },
    {
      "date": "2026-11-13",
      "items": [
        "推送 Morning Gradient 第 40 课 IN2「怎么读豆袋」（来源：Arco Coffee 豆袋指南；Mug Cult 豆袋指南；Blue Bottle Giant Steps 官方页）。",
        "配图：方向 A 手绘水彩，images/2026-11-13.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「豆袋五问」和官网三种风味（可可 / 烤棉花糖 / 全麦饼干）0–3 分对照。",
        "Giant Steps 养豆第 58 天，约 280 g。48 小时内无值得说的新闻。"
      ]
    },
    {
      "date": "2026-11-12",
      "items": [
        "推送 Morning Gradient 第 39 课 PR3「处理法如何改变香气」（来源：Molecules 2026 采后香气标记物综述；Moon & Kim 2020 水洗 / 日晒电子鼻研究；Perfect Daily Grind 2026-11-11 长时间发酵报道）。",
        "配图：方向 A 手绘水彩，images/2026-11-12.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「日晒型 / 水洗型 / 湿刨型」三栏处理法打分。",
        "Giant Steps 养豆第 57 天，约 280 g。新闻：Perfect Daily Grind 11/11，超长发酵（96–740 小时）趋势，研究显示时间长不等于分数高；Daily Coffee News 11/11，UNSW 石墨烯氧化物膜可在冲好后去除约 47% 咖啡因（早期实验）。"
      ]
    },
    {
      "date": "2026-11-11",
      "items": [
        "推送 Morning Gradient 第 38 课 OR3「产区风味：巴西、哥伦比亚、苏门答腊」（来源：Coffee Review 2018 巴西报告、2021 哥伦比亚报告、2016 苏门答腊报告；Coffearium 湿刨法词条）。",
        "配图：方向 A 手绘水彩，images/2026-11-11.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「巴西型 / 哥伦比亚型 / 苏门答腊型」三栏参照打分。",
        "Giant Steps 养豆第 56 天，约 280 g。新闻：Daily Coffee News 11/10，GCP 报告大买家可持续采购占比从约 75% 降到 69%；11/9，巴西 7 个再生农业农场的成本与产量研究。"
      ]
    },
    {
      "date": "2026-11-10",
      "items": [
        "推送 Morning Gradient 第 37 课 VA3「品种与香气：从波旁到埃塞原生种」（来源：World Coffee Research 品种目录；Bertrand 等 2012 Food Chemistry；Seninde & Chambers 2020 Beverages 综述；Blue Bottle Giant Steps 官方页）。",
        "配图：方向 A 手绘水彩，images/2026-11-10.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增翻豆袋查品种，以及「品种 / 产地型」与「烘焙型」香气两栏打分。",
        "Giant Steps 养豆第 55 天，约 280 g。新闻：Sprudge 11/9，Ohio State 想用生豆化学预测风味、帮育种挑品种；Daily Coffee News 11/9，巴西 7 个再生农业农场的成本与产量研究。"
      ]
    },
    {
      "date": "2026-11-09",
      "items": [
        "推送 Morning Gradient 第 36 课 RO4「深烘香气：焦糖、可可与烟熏」（来源：Obando & Figueroa 2024 Molecules；Yang 等 2016 Food Chemistry；Angeloni 等 2021 Molecules）。",
        "配图：方向 A 手绘水彩，images/2026-11-09.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增焦糖 / 可可 / 烟熏三层打分，烟熏压过可可时下次改水温到 91 °C。",
        "Giant Steps 养豆第 54 天，约 280 g。新闻：48 小时内 Daily Coffee News 和 Perfect Daily Grind 都没有新稿（最近一篇是 11/6）。"
      ]
    },
    {
      "date": "2026-11-08",
      "items": [
        "推送 Morning Gradient 第 35 课 RO1「烘焙度如何改变香气」（来源：Laukaleja & Kruma 2019 FoodBalt 综述；Mayer, Czerny, Grosch 1999 摘要；Barista Hustle 美拉德说明；Blue Bottle Giant Steps 官方页）。",
        "配图：方向 A 手绘水彩，images/2026-11-08.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增干粉/湿粉/入口「产地香还是烘焙香」判断。",
        "Giant Steps 养豆第 53 天，约 280 g。新闻：PDG Español 11/7，咖啡馆通过店内自烘应对绿咖啡涨价（文中注明 Stronghold 为赞助商）。Daily Coffee News 自 11/6 周报之后没有新稿。"
      ]
    },
    {
      "date": "2026-11-07",
      "items": [
        "推送 Morning Gradient 第 34 课 TA7「风味轮进阶：从大类到具体描述」（来源：SCA Flavor Wheel 八步用法；WCR Sensory Lexicon；Sage/SCAA 科学导读）。",
        "配图：方向 A 手绘水彩，images/2026-11-07.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增干粉/湿粉/入口风味轮命名（内圈→外圈）。",
        "Giant Steps 养豆第 52 天，约 280 g。新闻：哥斯达黎加减产预估 10–15%（DCN 11/6）；Icafe 预测 2026/27 全球过剩约 970 万袋（PDG 11/6）。"
      ]
    },
    {
      "date": "2026-11-06",
      "items": [
        "推送 Morning Gradient 第 33 课 TA6「怎么练鼻子：每天五分钟气味训练」（来源：Hummel 等 2009；Steen 等 2023）。",
        "配图：方向 A 手绘水彩，images/2026-11-06.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；冲前增加可可粉 vs 红糖气味对照。",
        "Giant Steps 养豆第 51 天，约 280 g。新闻：Kew 文献综述质疑罗布斯塔“气候韧性”叙事（Daily Coffee News，11/5）。"
      ]
    },
    {
      "date": "2026-11-05",
      "items": [
        "推送 Morning Gradient 第 32 课 TA5「关键香气分子 · 咖啡香从哪来」（来源：Chen 等 2025，Foods）。",
        "配图：方向 A 手绘水彩，images/2026-11-05.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增干粉、湿粉、杯中三次闻香。",
        "Giant Steps 养豆第 50 天，约 280 g。新闻：肯尼亚启动咖啡风味图谱；Kraft Heinz 以 6.5 亿美元出售北美咖啡业务（Daily Coffee News，11/4）。"
      ]
    },
    {
      "date": "2026-11-04",
      "items": [
        "推送 Morning Gradient 第 31 课 TA4「嗅觉入门 · 鼻前嗅与鼻后嗅」，第二阶段（气味与豆子）开始（来源：Paravisini 等 2019，PLOS ONE）。",
        "配图：方向 A 手绘水彩，images/2026-11-04.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增鼻前嗅 + 捏鼻子试验。",
        "Giant Steps 养豆第 49 天，约 280 g。新闻：Keurig Dr Pepper 与 Luckin 公布季度财报（Daily Coffee News，11/3）。"
      ]
    },
    {
      "date": "2026-11-03",
      "items": [
        "推送 Morning Gradient 第 30 课「第一个月复盘」（来源：Batali, Ristenpart, Guinard 2020，Scientific Reports）。这是课程总表里最后一节已排的课。",
        "配图：方向 A 手绘水彩，images/2026-11-03.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15，重点是按下 Timer、测准总时间。",
        "Giant Steps 养豆第 48 天，约 280 g。新闻：Wilfa 在美国成立分公司并推出新滴滤机和 Uniform EVO 磨豆机（Daily Coffee News，11/2）。"
      ]
    },
    {
      "date": "2026-11-02",
      "items": [
        "推送 Morning Gradient 第 29 课 TA3「杯测入门」（来源：Royal Coffee 杯测指南；Barista Hustle Cupping Protocols v2；SCA 官方 CVA 标准公告）。",
        "配图：方向 A 手绘水彩，images/2026-11-02.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增可选的 11 g 小杯测，和手冲并排对照。",
        "Giant Steps 养豆第 47 天，约 280 g。48 小时内没有值得说的新闻。"
      ]
    },
    {
      "date": "2026-11-01",
      "items": [
        "推送 Morning Gradient 第 28 课 IN1「纽约咖啡地图」（来源：Village Voice 2017；Fresh Cup 2016；Eater NY 2017；Devoción 官网门店与菜单页）。",
        "配图：方向 A 手绘水彩，images/2026-11-01.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增可选的门店对照：上午去 Devoción 点热的 Dorado Blend。",
        "Giant Steps 养豆第 46 天，约 280 g。新闻：Blue Bottle 美国门店默认奶改回牛奶；哥本哈根大学研究称影响咖啡味道的是碱度而不是硬度；旧金山 Outset Coffee 因房东纠纷关掉两家店。"
      ]
    },
    {
      "date": "2026-10-31",
      "items": [
        "推送 Morning Gradient 第 27 课 GR4「磨豆机与粒径分布」（来源：Coffee ad Astra；Uman et al. 2016 Scientific Reports；Barista Hustle IM 2.03 与 EK43 Part Two；TIMEMORE 官网 S3 产品页）。",
        "配图：方向 A 手绘水彩，images/2026-10-31.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增“看粉”：取约 1 g 粉撒在白纸上拍照，看大颗粒和细粉。",
        "Giant Steps 养豆第 45 天，约 280 g。新闻：潘伟（中国）获 2026 世界咖啡师大赛冠军，Keurig 推出 Alta；纽约 Earnest Pursuit 用 300 g 铁罐装豆。"
      ]
    },
    {
      "date": "2026-10-30",
      "items": [
        "推送 Morning Gradient 第 26 课 GR2「建立你的 S3 刻度地图」（来源：TIMEMORE 官网 S3 产品页；S3 说明书；Brew Coffee Home 测评；Coffeeholic 对照表；CoffeeHQ；Barista Hustle 论坛）。",
        "配图：方向 A 手绘水彩，images/2026-10-30.png。",
        "下一杯配方的「如果…就…」：放凉后发苦时的调粗步子从 2 格改成 3 格（6.6 → 6.9），和今天讲的最小步子一致。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增冲前校零点。",
        "Giant Steps 养豆第 44 天，约 280 g。新闻：Bodum 在美国召回约 590 万个法压壶。"
      ]
    },
    {
      "date": "2026-10-29",
      "items": [
        "推送 Morning Gradient 第 25 课 MA2「除垢与磨豆机清洁」（来源：TIMEMORE Chestnut S3 说明书；1Zpresso 官方 FAQ；Comandante FAQ；大島敬大 S3 拆解记录）。",
        "配图：方向 A 手绘水彩，images/2026-10-29.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增冲前清 S3、拆过要重新找零点、先磨 2–3 g 倒掉。",
        "Giant Steps 养豆第 43 天，约 280 g。新闻：Perfect Daily Grind 讲咖啡变凉过程中的风味变化和温度追踪。"
      ]
    },
    {
      "date": "2026-10-28",
      "items": [
        "推送 Morning Gradient 第 24 课 MA1「滤杯与手冲壶的日常清洁」（来源：Fellow 帮助中心清洁除垢说明；Fellow Stagg EKG Pro Gear Guide；Blue Bottle 滤杯产品页；Espresso Engineers 维护说明）。",
        "配图：方向 A 手绘水彩，images/2026-10-28.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增冲前洗滤杯和分享壶、检查壶底水垢。",
        "Giant Steps 养豆第 42 天，约 280 g。新闻：Perfect Daily Grind 讲高端拼配；Daily Coffee News 报道翻面拍照的 AI 生豆瑕疵检测原型。"
      ]
    },
    {
      "date": "2026-10-27",
      "items": [
        "推送 Morning Gradient 第 23 课 RO3「豆子怎么存」（来源：Smrke 等 2022 Food Packaging and Shelf Life；Cotter & Hopfer 2018 Beverages；Penn State 2019 报道；NCA 存储页）。",
        "配图：方向 A 手绘水彩，images/2026-10-27.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增称豆后挤空气封袋、可选 30 g 分装冷冻。",
        "Giant Steps 养豆第 41 天，约 280 g。新闻：DiFluid 推出 RS Extract 折射仪（4–65 °C 直接测 TDS）。"
      ]
    },
    {
      "date": "2026-10-26",
      "items": [
        "推送 Morning Gradient 第 22 课 EX4「通道效应：又酸又苦」（来源：Scott Rao 2016 闷蒸文；Jonathan Gagné 2019 转杯物理客座文；Barista Hustle 2020 The Rao Spin）。",
        "配图：方向 A 手绘水彩，images/2026-10-26.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增滴滤后看粉床、热和放凉各尝一口。",
        "Giant Steps 养豆第 40 天，约 280 g（340−30−30）。近 48 小时没有值得说的咖啡新闻。"
      ]
    },
    {
      "date": "2026-10-25",
      "items": [
        "推送 Morning Gradient 第 21 课 TA2「风味轮怎么用」（来源：Spencer 等 2016 Journal of Food Science 论文；SCA 风味轮八步用法存档；SCA & WCR 风味轮 V.2 原图）。",
        "配图：方向 A 手绘水彩，images/2026-10-25.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；注水表改成时间段写法；新增风味轮三时刻练习和醇厚度一词记录。",
        "Giant Steps 养豆第 39 天，约 280 g（340−30−30）。新闻：Blue Bottle 世贸中心店员工 10/21 宣布组建工会；2026 世界咖啡师大赛在巴拿马开赛，阿拉比卡期货升到 8 月下旬以来最高。"
      ]
    },
    {
      "date": "2026-10-24",
      "items": [
        "推送 Morning Gradient 第 20 课 VA2「常见品种：铁皮卡、波旁、瑰夏」（来源：World Coffee Research 品种目录 Typica、Bourbon、Geisha (Panama) 三页）。",
        "配图：方向 A 手绘水彩，images/2026-10-24.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「在咖啡馆对比波旁或铁皮卡和瑰夏，哪杯更厚、哪杯更亮」。",
        "Giant Steps 养豆第 38 天，约 280 g（340−30−30）。新闻：De’Longhi 以 6.625 亿欧元把对 La Marzocco 和 Eversys 专业咖啡业务的持股从约 61% 提到 88%。"
      ]
    },
    {
      "date": "2026-10-23",
      "items": [
        "推送 Morning Gradient 第 19 课 VA1「阿拉比卡与罗布斯塔」（来源：Oestreich-Janzen《Chemistry of Coffee》Elsevier 2010、World Coffee Research 2024-11、Daily Coffee News 2026-10-22）。",
        "配图：方向 A 手绘水彩，images/2026-10-23.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「看袋子背面是否写 100% arabica」。",
        "Giant Steps 养豆第 37 天，约 280 g（340−30−30）。新闻：WCR 32 个阿拉比卡品种的多点试验发表，带罗布斯塔等外源抗病基因的品种产量更高、更抗叶锈病；Weber Workshops 重新设计 EG-1 磨豆机内部。"
      ]
    },
    {
      "date": "2026-10-22",
      "items": [
        "推送 Morning Gradient 第 18 课 PR2「蜜处理与厌氧」（来源：Perfect Daily Grind 2025-01、Coffee Review 2021-05、NCA About Coffee · Processes）。",
        "配图：方向 A 手绘水彩，images/2026-10-22.png（这次图片文件成功落到 box 上了）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增「在咖啡馆试一杯蜜处理或厌氧」的观察。",
        "Giant Steps 养豆第 36 天，约 280 g（340−30−30）。新闻：Daily Coffee News 介绍 Blue Bottle 釜山店的设计；Blueprint Coffee 把生豆关税退款返还给批发客户和顾客。"
      ]
    },
    {
      "date": "2026-10-21",
      "items": [
        "推送 Morning Gradient 第 17 课 PR1「水洗 vs 日晒」（来源：NCA About Coffee · Processes、Perfect Daily Grind 2024-07）。早上 6:49 那次因额度用完没跑成，这是补跑。",
        "配图：方向 A 手绘水彩，images/2026-10-21.png。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增观察「看豆袋上写没写处理法」。",
        "Giant Steps 养豆第 35 天，约 280 g（340−30−30）。新闻：印度咖啡推广者 Joseph John 博士去世，享年 88 岁；Little Nest Coffee Roasters 在底特律郊区开业。"
      ]
    },
    {
      "date": "2026-10-20",
      "items": [
        "推送 Morning Gradient 第 16 课 OR2「海拔与风味」（来源：Worku 等 Food Research International 2018、Hu 等 Foods 2024、Barista Hustle T 1.03 Willem Boot、Barista Hustle T 1.03.1 Luiz Saldanha）。",
        "配图：已生成，但文件没落到 box 上，image 留空（占位）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增观察「看豆袋上有没有写海拔」。",
        "Giant Steps 养豆第 34 天，约 280 g（340−30−30）。新闻：「100% Kona」造假案追加 4 项联邦税务指控，审判可能推迟；Roast 杂志公布 2027 年度烘焙商（Dessert Oasis、Utopian Coffee）。"
      ]
    },
    {
      "date": "2026-10-19",
      "items": [
        "推送 Morning Gradient 第 15 课 OR1「咖啡带与主要产区」（来源：NOAA Climate.gov Climate & Coffee、Bunn 等 PLOS ONE 2015、Coffee Review Sumatra Coffees、Good Eggs Giant Steps 商品页）。",
        "配图：已生成，但文件没落到 box 上，image 留空（占位）。",
        "豆子卡补上 Giant Steps 产地：乌干达、巴布亚新几内亚、苏门答腊。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增观察「看豆袋上的产地」。",
        "Giant Steps 养豆第 33 天，约 280 g（340−30−30）。新闻：Sprudge 报道西西里已能小量种出阿拉比卡（气候变暖的副作用）；2027 年 7 项世界咖啡大赛的时间地点全部敲定（世界手冲大赛和杯测赛在波哥大）。"
      ]
    },
    {
      "date": "2026-10-18",
      "items": [
        "推送 Morning Gradient 第 14 课 GR3「细粉与均匀度」（来源：Scientific Reports 2024 fines in espresso、Coffee ad Astra Grind Size and Uniformity、Scott Rao happy medium fines、Barista Hustle The Grinder Paper Explained）。",
        "配图：本回合 GenerateImage 不可用，image 留空（占位）；昨日 PO2 同理无图。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增观察「磨完粉看一眼粒径分布」。",
        "Giant Steps 养豆第 32 天，约 280 g（340−30−30）。新闻：近 48 小时内无特别值得说的（夏威夷联邦咖啡研究项目昨日已提）。"
      ]
    },
    {
      "date": "2026-10-17",
      "items": [
        "推送 Morning Gradient 第 13 课 PO2「分段注水与流速」（来源：Coffee ad Astra Extraction Uniformity and Channeling、Barista Hustle P 1.06 The Mechanics of Pouring、Manual Coffee Brewing Pulse vs Continuous）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15；新增注水要点「下一段开始前不露床」。",
        "Giant Steps 养豆第 31 天，约 280 g。新闻：夏威夷大学牵头的联邦咖啡与可可研究项目（DCN）；哥伦比亚 2025/26 产量与出口降超 12%（PDG 周报）。"
      ]
    },
    {
      "date": "2026-10-16",
      "items": [
        "推送 Morning Gradient 第 12 课 WA2「纽约自来水能冲吗」（来源：NYC DEP 2025 水质年报、DEP Drinking Water FAQs、Coffee ad Astra Water for Coffee Extraction、Barista Hustle Water Hardness）。",
        "配图：images/2026-10-16.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。Giant Steps 养豆第 30 天；新闻无值得说的。"
      ]
    },
    {
      "date": "2026-10-15",
      "items": [
        "推送 Morning Gradient 第 11 课 WA1「水里的矿物质」（来源：SCA Water and the Taste of Coffee、SCA 25/9 Wellinger、Coffee ad Astra Water for Coffee Extraction、Barista Hustle Water Hardness）。",
        "配图：images/2026-10-15.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：分清硬度与碱度两轴；新闻无值得说的。"
      ]
    },
    {
      "date": "2026-10-14",
      "items": [
        "推送 Morning Gradient 第 10 课 EX3「TDS 与萃取率」（来源：SCA/UC Davis Towards a New Brewing Chart、Coffee ad Astra Dynamics + Measuring EY、Barista Hustle Coffee Compass）。",
        "配图：images/2026-10-14.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：分清浓度（TDS）与萃取率（EY）两轴。"
      ]
    },
    {
      "date": "2026-10-13",
      "items": [
        "推送 Morning Gradient 第 9 课 RT1「粉水比」（来源：SCA/UC Davis Towards a New Brewing Chart、SCA 310-2021、Coffee ad Astra、Barista Hustle Coffee Compass）。",
        "配图：images/2026-10-13.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：分清「浓」与「偏酸」。"
      ]
    },
    {
      "date": "2026-10-12",
      "items": [
        "推送 Morning Gradient 第 8 课 FD1「滤杯形状与流速」（来源：SCA/UC Davis Flat vs Cone、Scott Rao、Coffee ad Astra、Prima Coffee Blue Bottle 滤杯对比）。",
        "配图：images/2026-10-12.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：滴滤时粉床是否平整、水是否从中心孔均匀流下。"
      ]
    },
    {
      "date": "2026-10-11",
      "items": [
        "推送 Morning Gradient 第 7 课 EX2「第一周复盘 · 萃取的三个变量」（来源：UC Davis 两篇 Scientific Reports 论文）。",
        "配图：images/2026-10-11.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。重点只有一个：按 Timer，测准总时间。"
      ]
    },
    {
      "date": "2026-10-10",
      "items": [
        "推送 Morning Gradient 第 6 课 PO1「闷蒸在做什么」。",
        "配图：images/2026-10-10.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：闷蒸结束时有没有干粉团；配方页“如果…就…”加了一条闷蒸 75 g 的规则。"
      ]
    },
    {
      "date": "2026-10-09",
      "items": [
        "推送 Morning Gradient 第 5 课 RT2「水温怎么选」（10/7–10/8 暂停期间漏推，课程整体顺延 2 天，一课不跳）。",
        "配图：images/2026-10-09.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增：留一口放凉 20 分钟，用来判断下一杯要不要降到 91 °C。"
      ]
    },
    {
      "date": "2026-10-06",
      "items": [
        "推送 Morning Gradient 第 4 课 RO2「深烘豆的养豆期」。",
        "配图：images/2026-10-06.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。新增观察：闷蒸鼓起多高、整豆和研磨后的香气。"
      ]
    },
    {
      "date": "2026-10-05",
      "items": [
        "推送 Morning Gradient 第 3 课 GR1「研磨粗细与流速」。",
        "配图：images/2026-10-05.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。先按 Timer，拿到真实总时间再决定要不要动刻度。"
      ]
    },
    {
      "date": "2026-10-04",
      "items": [
        "推送 Morning Gradient 第 2 课 TA1「好酸 vs 坏酸」。",
        "配图：images/2026-10-04.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 3 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。先按 Timer。品鉴重点：区分酸质与偏酸。"
      ]
    },
    {
      "date": "2026-10-03",
      "items": [
        "记入第 2 杯（2026-10-03）：S3 6.6 / 93 °C / 30 g : 350 g / 总时间约 3:45（估计，没按 Timer）/ 评分 5.5–6 / 10。",
        "第 2 杯的口感：热的时候入口顺，不回酸，尾韵偏醇厚。放凉后苦味浮出来。香气弱。",
        "冲煮日记改为第 3 杯计划：S3 保持 6.6，先按 Timer，严格按注水表的开始时刻注水，目标总时间 3:00–3:15。",
        "修改前的 data.js 备份在 backup/v9-pre-brew2-20261003-1732/。"
      ]
    },
    {
      "date": "2026-10-03",
      "items": [
        "新增页面「市场研究」（research.html）：全自动手冲咖啡机市场研究。",
        "这个页面使用 Hermes Design 风格（致敬 Nous Research）。其他页面保持原样。",
        "Notion 新增「市场研究 · Market Notes」库。报告全文也写在那里。"
      ]
    },
    {
      "date": "2026-10-03",
      "items": [
        "推送 Morning Gradient 第 1 课 EX1「偏酸 = 萃取不足？」。",
        "配图：images/2026-10-03.png（方向 A 水彩插画）。",
        "今日冲煮计划仍是第 2 杯：S3 6.6 / 93 °C / 30:350 / 目标总时间 3:00–3:15。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "全站文字按 ASD-STE100 简明语言规则改写：短句、一句一事、主动语态、步骤编号。",
        "统一术语（见 ROUTINE.md 的术语表）。例如：“格”统一指 S3 的 1 格 = 0.015 mm；“刻度”只指 S3 上的数字。",
        "注水表说明：所有时间都是从按下 Timer 开始累计的开始时刻。",
        "修改前的版本备份在 backup/v7-pre-ste/。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "Morning Gradient 课程体系改为 13 个分支 × 3 个级别（每格 2 课，共 78 课）。每个分支有课号前缀（EX / GR / WA …）。",
        "示例课换成正式第 1 课 EX1「偏酸 = 萃取不足？」（2026-10-03）。内容与 Notion「Morning Gradient · Lessons」一致。",
        "课程卡显示课号。来源标注可靠度。课程地图每格显示“✓ 已学 / 2”。",
        "今日卡片改为方向 A（用户 2026-10-02 选定）。",
        "方向 A 卡片包含：一幅大水彩插画、1–2 个对话气泡、大标题、短解释、“酸 → 甜 · 醇厚度 → 苦 · 涩”水彩圆点、鼠尾草绿“今天试试”便签。卡片仍可展开全文。",
        "内置霞鹜文楷 / Caveat 字体子集（assets/fonts/，约 4.4 MB）。Mac 上没装这两款字体，也能正常显示。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "拆成多页静态站：index（Morning Gradient）/ brew-today / brews / gear / about。",
        "各页共用 assets/style.css、assets/app.js、data/data.js（window.LR_DATA）。在 file:// 下也能直接打开。",
        "Morning Gradient 改为课程体系：分支 × 级别地图、按分支筛选的往期、展开全文、配图（images/）。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "命名为 Latent Roast / Morning Gradient（原“豪力的咖啡手册” / “今日咖学”）"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "信息架构调整：Morning Gradient → 冲煮日记 → 全部记录 → 装备（默认折叠）。",
        "新增 daily 每日知识卡数组（先放 1 条示例）。页面显示日期等于今天的那条；没有就显示最新一条。页面附“往期”列表。",
        "“记录方法”和“更新日志”移到页脚“关于”，默认折叠。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "页面改为“手册”结构：当前配方 / 冲煮记录 / 装备速查 / 记录方法 / 更新日志。",
        "注水表改成“计时器读数 | 动作 | 秤上累计重量”。表下说明：时间是开始时刻，不是持续时长。",
        "当前配方改为第 2 杯计划：S3 7.0 → 6.6，目标总时间 3:00–3:15。",
        "记入第 1 杯：7.0 / 93 °C / 30:350 / ≈2:30。判断为萃取不足。",
        "Fellow 已注册，不买延保。建议关闭 Pre-boil。",
        "内容和排版分离：所有内容放在顶部的 JSON 里。"
      ]
    },
    {
      "date": "2026-10-02",
      "items": [
        "初版：装备到齐汇报、第一杯配方、装备指南、记录方法研究。"
      ]
    }
  ],
  "research": {
    "title": "全自动手冲咖啡机 · 市场研究",
    "kicker": "MARKET NOTES · 001 · AUTO POUR-OVER",
    "date": "2026-10-03",
    "notion": "https://app.notion.com/p/3ee5c472f0c581118c4be6316370bf73",
    "lede": "2026 年 9 月，两家大公司进入了全自动手冲机市场。Cosori 在 9 月 10 日发布 Juni。Breville 在 9 月最后一周发布 Spiral Luxe。这份报告整理了主要玩家、用户群、竞争格局和用户反馈。每个数字都附来源链接和可靠度。",
    "method": "研究时间：2026-10-03（ET）。来源：行业媒体、官网、上手评测、X 帖子。Reddit 和京东商品页拦截了抓取，所以本报告不引用它们的原帖。没有找到可靠的销量或市场份额数据，所以本报告不写市场规模。",
    "findings": [
      "**品类正在升温。** 2026 年 9 月有两家大家电公司入场：Cosori Juni（9/10，$299.99 起）和 Breville Spiral Luxe（9 月底，$599.95）。[S11][S1]",
      "**$600 是主战场。** xBloom Studio（$599）和 Spiral Luxe（$599.95）都内置磨豆机，价格几乎相同。[S5][S1]",
      "**两家的路线不同。** xBloom 是单杯、蓝牙 App、有 xPod 豆仓生态。Spiral Luxe 不联网，出 20 oz 一壶，靠按键和屏幕操作。[S5][S1]",
      "**$300–$450 是入门档。** Cosori Juni 不带磨豆机。Gevi BrewOne 带 60 mm 平刀，官网现价 $449。[S11][S17]",
      "**xBloom 有中国背景。** 创始团队来自 Apple。种子轮 1500 万美元来自中国投资方。国内以“钢琴师”名称销售，一位用户 2024 年花 3888 元购入。[S8][S10]",
      "**可靠性是最大风险。** Gevi 有水量传感器故障的用户报告。xBloom 评测提到学习曲线和单次最多 25 g 粉。[X3][S7]",
      "**Spiral Luxe 还没有真实用户反馈。** 截至 10/3，X 上只有发布类帖子。建议等 4–8 周的独立评测再判断。[X6]",
      "**商用端已成熟。** 布鲁克林的 Poursteady 在 SCA 2015 获最佳新品，零售价 $7,875 起。[S20][S21]"
    ],
    "players": [
      {
        "name": "Breville Spiral Luxe",
        "maker": "Breville Group（悉尼；旗下有 Baratza、Lelit）",
        "kind": "大公司",
        "price": "$599.95",
        "launch": "2026-09（Breville 官网、Williams Sonoma）",
        "grinder": "内置 40 mm 平刀，无级调节",
        "cups": "一壶 20 oz（约 590 ml）",
        "pods": "无豆仓生态；可用预磨粉",
        "connect": "不联网（无 Wi-Fi / 蓝牙）",
        "notes": [
          "喷嘴按螺旋路径移动注水。",
          "可调粉水比、水温、注水段数和停顿。",
          "水温只有 3 档：190 / 198 / 205 °F（约 88 / 92 / 96 °C）。",
          "按粉水比算粉重，再按时间定量研磨。"
        ],
        "src": [
          "S1",
          "S3"
        ]
      },
      {
        "name": "xBloom Studio",
        "maker": "TBDx Inc（2021 年成立于硅谷）",
        "kind": "创业公司",
        "price": "$599（国内约 3888 元）",
        "launch": "初代 2022；Studio 现售",
        "grinder": "内置 48 mm 锥刀，80 档，每档 18.75 μm",
        "cups": "单杯 8–11 oz；最多 25 g 粉",
        "pods": "xPod 整豆豆仓 + NFC 配方卡；也可用自己的豆",
        "connect": "蓝牙 5.0 + App",
        "notes": [
          "内置秤，精度 0.1 g。",
          "注水方式：中心、绕圈、螺旋。",
          "水箱 946 ml；可接水管。",
          "xPod 8 颗装 $17–28。"
        ],
        "src": [
          "S5",
          "S6",
          "S7",
          "S10"
        ]
      },
      {
        "name": "Cosori Juni",
        "maker": "Cosori（VeSync 旗下，加州 Tustin）",
        "kind": "大公司",
        "price": "$299.99（玻璃壶）/ $349.99（不锈钢壶）",
        "launch": "2026-09-10",
        "grinder": "无",
        "cups": "锥形篮最多 600 ml；平底篮最多 1.5 L",
        "pods": "无",
        "connect": "VeSync App；扫豆袋生成 AI 配方",
        "notes": [
          "篮子旋转，喷嘴移动，做 360° 螺旋注水。",
          "水温 80–96 °C。",
          "可选震动，注水前整平粉层。",
          "SCA 认证；2026 红点奖。"
        ],
        "src": [
          "S11",
          "S12"
        ]
      },
      {
        "name": "Fellow Aiden",
        "maker": "Fellow（旧金山）",
        "kind": "专业品牌",
        "price": "$399.95",
        "launch": "现售",
        "grinder": "无",
        "cups": "单杯到 10 杯（1.5 L）",
        "pods": "无；Fellow Drops 按周推豆，配方自动同步",
        "connect": "App（预约、配方、固件）",
        "notes": [
          "双淋水头，不是移动喷嘴。",
          "可调闷蒸和脉冲注水。",
          "SCA 认证。",
          "保温壶 1 小时后实测 160.9 °F（约 71.6 °C）。"
        ],
        "src": [
          "S13",
          "S14"
        ]
      },
      {
        "name": "Gevi BrewOne 4-in-1",
        "maker": "Gevi（中国制造）",
        "kind": "专业品牌",
        "price": "$449（官网促销；原价 $699.99）",
        "launch": "2021 年起",
        "grinder": "内置 60 mm 平刀，51 档",
        "cups": "1–4 杯；水箱 640 ml",
        "pods": "无",
        "connect": "触屏；配方可保存和分享",
        "notes": [
          "内置秤，精度 0.1 g。",
          "三个旋转出水口。",
          "研磨、称重、烧水、冲煮四合一。",
          "2021 红点奖。"
        ],
        "src": [
          "S17",
          "S18"
        ]
      },
      {
        "name": "Hiroia Hikaru",
        "maker": "Hiroia（台湾；最初是 Hario 参与的合资公司）",
        "kind": "专业品牌",
        "price": "$799",
        "launch": "2023",
        "grinder": "无",
        "cups": "最多 3 杯；水箱 700 ml",
        "pods": "无",
        "connect": "蓝牙 5.2 + App；二维码分享配方",
        "notes": [
          "中心淋水头，5 个出水孔，不绕圈。",
          "10 档流速：3–12 ml/s。",
          "水温 80–96 °C。",
          "内置秤；附 V60 滤杯。"
        ],
        "src": [
          "S15",
          "S1"
        ]
      },
      {
        "name": "Ratio Eight S2",
        "maker": "Ratio（美国）",
        "kind": "专业品牌（相邻品类）",
        "price": "$699",
        "launch": "现售",
        "grinder": "无",
        "cups": "最多 40 oz（约 1.2 L）",
        "pods": "无",
        "connect": "无；一键两档配方",
        "notes": [
          "这是设计型滴滤机，不是移动喷嘴。",
          "实木、手吹玻璃、不锈钢水路。",
          "放在这里做审美参照。"
        ],
        "src": [
          "S19"
        ]
      },
      {
        "name": "Poursteady PS1 / PS2",
        "maker": "Steady Equipment（纽约布鲁克林）",
        "kind": "商用",
        "price": "PS2 $7,875 起；PS1 5 杯 $12,508 起",
        "launch": "PS1 获 SCA 2015 最佳新品",
        "grinder": "无",
        "cups": "同时冲 2–5 杯；约每分钟 1 杯",
        "pods": "无",
        "connect": "Wi-Fi / 以太网；Web App 同步配方",
        "notes": [
          "需要台下锅炉。",
          "面向咖啡馆。"
        ],
        "src": [
          "S20",
          "S21"
        ]
      },
      {
        "name": "Hiroia Samantha II",
        "maker": "Hiroia（台湾）",
        "kind": "商用",
        "price": "$1,599",
        "launch": "现售",
        "grinder": "无",
        "cups": "商用单头",
        "pods": "无",
        "connect": "蓝牙 + Wi-Fi；云端管理多台",
        "notes": [
          "自动进水和排水。",
          "15 档流速：2–16 ml/s。",
          "App 只支持 iOS。"
        ],
        "src": [
          "S16"
        ]
      },
      {
        "name": "百胜图 Barsetto O2（BAP-O2）",
        "maker": "百胜图（广东）",
        "kind": "国内品牌",
        "price": "未核实（京东页无法打开）",
        "launch": "2022 年获红顶奖提名",
        "grinder": "内置 60 mm 镀钛刀盘",
        "cups": "未核实",
        "pods": "无",
        "connect": "Wi-Fi + 小程序分享配方",
        "notes": [
          "三条水柱，360° 环绕注水。",
          "世界冲煮冠军杜嘉宁代言。"
        ],
        "src": [
          "S22"
        ]
      }
    ],
    "others": "还有三个已确认存在的玩家：Hario Smart 7（2016，品类早期产品）、韩国 iRhea（商用）、Hiroia 初代 Samantha（2018，台湾）。来源：[S1]。本报告没有核实它们的现价。",
    "groups": [
      {
        "who": "忙碌的手冲爱好者",
        "want": "要手冲的味道，但早上没时间。",
        "fit": "Spiral Luxe、xBloom Studio",
        "why": "Breville 公开把这群人列为第一目标。两台都内置磨豆机，省掉最慢的一步。",
        "src": [
          "S1"
        ]
      },
      {
        "who": "胶囊机升级用户",
        "want": "要一键方便，也要现磨精品豆。",
        "fit": "xBloom（xPod）、Spiral Luxe",
        "why": "xPod 把烘焙商的配方写进 NFC 卡。Breville 也点名这群人。",
        "src": [
          "S1",
          "S6"
        ]
      },
      {
        "who": "探索型单杯用户",
        "want": "每天换豆，想认识新烘焙商。",
        "fit": "xBloom Studio",
        "why": "xPod 来自多家美国精品烘焙商，CoffeeGeek 称它是好的“季节性探索服务”。",
        "src": [
          "S6"
        ]
      },
      {
        "who": "家庭 / 多人",
        "want": "一次冲一壶，价格敏感。",
        "fit": "Cosori Juni、Fellow Aiden",
        "why": "Juni 最多 1.5 L，$299.99 起。Aiden 单杯到 10 杯。",
        "src": [
          "S11",
          "S13"
        ]
      },
      {
        "who": "参数玩家",
        "want": "要逐段控制流速、水温和停顿。",
        "fit": "Gevi BrewOne、Hiroia Hikaru、xBloom App",
        "why": "Gevi 有实时 Barista Mode。Hikaru 有 10 档流速和自建配方。",
        "src": [
          "S18",
          "S15"
        ]
      },
      {
        "who": "咖啡馆 / 酒店 / 办公室",
        "want": "稳定出杯，减少培训。",
        "fit": "Poursteady、Samantha II、iRhea",
        "why": "这些机器支持多头同冲、云端同步和自动进水。",
        "src": [
          "S20",
          "S16",
          "S1"
        ]
      }
    ],
    "tiers": [
      {
        "tier": "入门 · $300–$450",
        "items": "Cosori Juni $299.99 / $349.99 · Fellow Aiden $399.95 · Gevi BrewOne $449（促销）",
        "src": [
          "S11",
          "S13",
          "S17"
        ]
      },
      {
        "tier": "主战场 · ~$600（内置磨豆）",
        "items": "xBloom Studio $599 · Breville Spiral Luxe $599.95",
        "src": [
          "S5",
          "S1"
        ]
      },
      {
        "tier": "设计 / 纯粹 · $700–$800",
        "items": "Ratio Eight S2 $699（相邻品类）· Hiroia Hikaru $799",
        "src": [
          "S19",
          "S15"
        ]
      },
      {
        "tier": "商用 · $1,599 起",
        "items": "Samantha II $1,599 · Poursteady PS2 $7,875 起 · PS1 5 杯 $12,508 起",
        "src": [
          "S16",
          "S21"
        ]
      }
    ],
    "axes": [
      "**磨豆机：内置 vs 不内置。** 内置的有 xBloom、Spiral Luxe、Gevi、百胜图 O2。不内置的有 Juni、Aiden、Hikaru。内置磨豆机让价格跳到 $450–$600。",
      "**出杯量：单杯 vs 一壶。** xBloom 只做单杯（最多 25 g 粉）。Spiral Luxe 出 20 oz。Juni 和 Aiden 能出 1.5 L。",
      "**生态：豆仓 vs 开放。** 只有 xBloom 有 xPod 豆仓生态。它仍然允许用自己的豆和 Kalita Wave 155 滤纸。Fellow 用 Drops 推豆，但不锁定。",
      "**联网：App / AI vs 离线。** Juni 主打 AI 配方和口味反馈。xBloom 和 Aiden 靠 App 编配方。Spiral Luxe 完全离线，只在本机保存配方。",
      "**注水方式：移动喷嘴 vs 淋水头。** Spiral Luxe、xBloom、Juni、Gevi 模仿人手绕圈。Hikaru 和 Aiden 用固定淋水头。Hiroia 认为绕圈容易注水不均。"
    ],
    "chinaUS": [
      "**美国市场：大公司靠渠道。** Breville 在自家官网和 Williams Sonoma 销售。Cosori 先在官网卖，之后上 Amazon。Fellow Aiden 在官网销售，并附 $25 的 Fellow Drops 咖啡额度。[S1][S11][S13]",
      "**xBloom：美国公司，中国资本。** TBDx 总部在旧金山湾区。2022 年种子轮 1500 万美元来自一组中国投资方。首批 11 家烘焙商里有 1 家在中国。[S8]",
      "**中国市场：xBloom 以“钢琴师”销售。** 京东有 FW-02C 型号页（本次无法打开）。数字尾巴一位用户 2024 年自费 3888 元购入。他建议用自己的豆，不建议买鲜豆杯，原因是口味少、成本高。[S10]",
      "**国内竞品：百胜图 O2。** 它把研磨、称重和冲煮做成一体，有 Wi-Fi 小程序。官方称它获红点奖和红顶奖提名。现价没有核实。[S22]",
      "**X 上的地域信号。** xBloom 的 X 讨论大量来自海湾地区（科威特、沙特）和日本。日本有用户通过租赁试用。这些是个人帖子，只能当作信号。[X2][X9][X10]",
      "**缺口。** 本次没有找到可靠的中国或美国销量 / 份额数据。“xBloom 在中国很大”这一说法，本报告无法用公开数据证实。"
    ],
    "feedback": [
      {
        "product": "xBloom Studio",
        "pros": [
          "CoffeeGeek：出杯达到“比赛级”；三个预设可一键出杯，不用手机。[S6]",
          "Tom's Guide：App 很好；秤很灵敏；磨豆机能力强。[S7]",
          "国内用户：不懂手冲也能喝到满意的一杯。[S10]"
        ],
        "cons": [
          "Tom's Guide：三个旋钮没有标签，上手有学习曲线；单次最多 25 g 粉，不适合一壶。[S7]",
          "CoffeeGeek：水箱小；磨豆机磨不到意式细度。Tom's Guide 的结论相反：能磨意式，但流速偏快。[S6][S7]",
          "韩国用户：配方最多 9 段注水，10 段配方要改写。[X1]"
        ]
      },
      {
        "product": "Breville Spiral Luxe",
        "pros": [
          "Engadget 称它是“明显高端”的厨房电器。这是发布新闻，不是实测。[S3]",
          "40 mm 小刀盘是有意的取舍，目的是缩小机身。[S1]"
        ],
        "cons": [
          "截至 10/3，X 上只有发布帖（如 @kotecinho 9/30 的帖子约 1.2 万次浏览），没有真实用户反馈。[X6]",
          "水温只有 3 档。按时间定量研磨，不是称重定量。[S1]",
          "Engadget：更便宜的机器也能做得不错，只是没有螺旋注水和内置磨豆。[S3]"
        ]
      },
      {
        "product": "Cosori Juni",
        "pros": [
          "功能最多的入门款：AI 配方、震动整粉、1.5 L 大容量。[S11]",
          "海湾地区用户称它是“更便宜的 xBloom 竞品”。[X7]"
        ],
        "cons": [
          "T3 质疑手冲机是否需要 AI。T3 只写了新闻，没有实测。[S12]",
          "不带磨豆机。真实口味评测还很少。"
        ]
      },
      {
        "product": "Fellow Aiden",
        "pros": [
          "Yahoo 实测：使用简单，口感饱满，单杯到 10 杯都行。[S14]",
          "X 用户：用了一年以上，出杯稳定。[X5]"
        ],
        "cons": [
          "Yahoo 实测：保温壶 1 小时后只有 160.9 °F，是测试过的机器里最低；机身大多是塑料。[S14]",
          "X 用户：不想让热水接触大量塑料，换成了 Ratio Eight。[X4]"
        ]
      },
      {
        "product": "Gevi BrewOne",
        "pros": [
          "Coffeeness：可编程程度高；平刀出色；适合极客。[S18]",
          "官网评论：客服响应快。官网评论由品牌托管，可靠度偏低。[S17]"
        ],
        "cons": [
          "日本用户：水量传感器故障导致机器无法使用，换传感器后恢复；他称这是该机型的“老毛病”。[X3]",
          "官网评论：有人遇到水位读取失败、磨豆机故障；有人说出水碰不到粉层边缘，中间冲出坑。[S17]",
          "Coffeeness：学习曲线陡。[S18]"
        ]
      },
      {
        "product": "Hiroia Hikaru",
        "pros": [
          "官方：中心淋水头 + 变流速，避免绕圈不均。[S15]",
          "X 用户：自动机清洁频繁，他推荐 Hikaru 这类更简单的机器。[X8]"
        ],
        "cons": [
          "$799 且不带磨豆机。真实用户反馈很少。"
        ]
      }
    ],
    "takeaways": [
      "**先想清楚要省哪一步。** 你现在用 S3 手摇磨。每天最费时的是手摇研磨，不是注水。只有内置磨豆机的机器（xBloom、Spiral Luxe）能省掉这一步。",
      "**你的口味需要低水温选项。** 你喜欢低酸、丝滑、偏深烘。Spiral Luxe 只有 88 / 92 / 96 °C 三档。Juni、Hikaru 支持 80–96 °C。xBloom 可在 App 里逐段设水温。",
      "**单杯选 xBloom，一壶选 Spiral Luxe。** xBloom 单次最多 25 g 粉。Spiral Luxe 出 20 oz。你一杯用 30 g 粉，超过了 xBloom 的上限。",
      "**Spiral Luxe 先观望。** 它 9 月底才发布。等 4–8 周的独立评测和用户反馈，再决定。",
      "**审美上值得看三台。** Ratio Eight S2（实木 + 手吹玻璃）、xBloom 鼠尾草绿 + 金色款、Fellow Aiden（极简立方体）。",
      "**本地可看商用机。** Poursteady 在布鲁克林。纽约的精品咖啡馆可能在用它，可以去喝一杯作对照。",
      "**这是一个好的内容选题。** 品类在 9 月升温，中文深度对比很少。Latent Roast 可以做一期“自动手冲 vs S3 手冲”的盲测记录。"
    ],
    "sources": [
      {
        "id": "S1",
        "label": "Daily Coffee News · Breville Enters the Automated Pourover Stream（2026-09-30）",
        "url": "https://dailycoffeenews.com/2026/09/30/breville-enters-the-automated-pourover-stream-with-the-spiral-luxe-brewer/",
        "rel": "高 · 行业媒体（Roast Magazine），有 Breville 采访原话和品类历史"
      },
      {
        "id": "S2",
        "label": "Daily Coffee News · Weekly Coffee News（2026-10-02）",
        "url": "https://dailycoffeenews.com/2026/10/02/weekly-coffee-news-marketplace-launches-dollys-new-coffee-commercial/",
        "rel": "高 · 你给的线索；确认了 $599.95 和发布"
      },
      {
        "id": "S3",
        "label": "Engadget · Breville's New $600 Coffee Machine（2026-09-30）",
        "url": "https://www.engadget.com/2273802/brevilles-new-600-coffee-machine-makes-pour-overs-from-scratch/",
        "rel": "中高 · 科技媒体，基于厂商资料，未上手"
      },
      {
        "id": "S5",
        "label": "xBloom Studio 官网产品页",
        "url": "https://xbloom.com/pages/xbloom-studio",
        "rel": "中高 · 官方规格可信；口味说法是营销"
      },
      {
        "id": "S6",
        "label": "CoffeeGeek · xBloom Studio: Competition-Level Pour Over on Autopilot（2026-07-03）",
        "url": "https://coffeegeek.com/blog/new-products/xbloom-studio-competition-level-pour-over-on-autopilot/",
        "rel": "高 · 专业器具媒体，上手初评；完整评测未发布"
      },
      {
        "id": "S7",
        "label": "Tom's Guide · xBloom Studio review（2025-11-12）",
        "url": "https://www.tomsguide.com/home/coffee-makers/xbloom-studio-coffee-maker-review",
        "rel": "中高 · 数月上手；样机由英国经销商提供"
      },
      {
        "id": "S8",
        "label": "Daily Coffee News · The Forthcoming xBloom（2022-10-12）",
        "url": "https://dailycoffeenews.com/2022/10/12/the-forthcoming-xbloom-automates-single-serve-brews-based-on-roasters-specifications/",
        "rel": "高 · 公司背景、创始人和融资；数据截至 2022"
      },
      {
        "id": "S10",
        "label": "数字尾巴 · 沉浸式体验 xBloom Studio（2024-08-13）",
        "url": "https://www.dgtle.com/article-1707872-1.html",
        "rel": "中 · 单个国内用户自费购买；价格是 2024 年的"
      },
      {
        "id": "S11",
        "label": "PR Newswire · Cosori Juni 发布（2026-09-10）",
        "url": "https://www.prnewswire.com/news-releases/now-available-cosori-brings-precision-engineering-to-specialty-coffee-with-juni-its-premium-automatic-pour-over-coffee-machine-302874802.html",
        "rel": "中高 · 官方新闻稿；规格和价格可信，口味说法是营销"
      },
      {
        "id": "S12",
        "label": "T3 · Cosori's new drip coffee machine（2026-09-14）",
        "url": "https://www.t3.com/home-living/coffee-machines/cosoris-new-drip-coffee-machine-is-hypnotising-to-watch-it-changed-my-mind-about-pour-over-coffee",
        "rel": "中 · 新闻解读，未实测"
      },
      {
        "id": "S13",
        "label": "Fellow · Aiden Precision Coffee Maker 官网",
        "url": "https://fellowproducts.com/products/aiden-precision-coffee-maker",
        "rel": "中高 · 官方规格和价格"
      },
      {
        "id": "S14",
        "label": "Yahoo · Fellow Aiden review（2026-04-28）",
        "url": "https://shopping.yahoo.com/home-garden/kitchen/review/fellow-aiden-coffee-maker-review-190713717.html",
        "rel": "中高 · 多周上手，含保温测温"
      },
      {
        "id": "S15",
        "label": "Hiroia · Hikaru 官网",
        "url": "https://www.hiroia.com/products/hikaru",
        "rel": "中高 · 官方规格和价格"
      },
      {
        "id": "S16",
        "label": "Hiroia · Samantha II 官网",
        "url": "https://www.hiroia.com/products/samantha-ii",
        "rel": "中高 · 官方规格和价格"
      },
      {
        "id": "S17",
        "label": "Gevi · BrewOne 4-in-1 官网",
        "url": "https://gevi.com/products/gevi-brewone-premium-pour-over-coffee-machine",
        "rel": "中 · 官方规格可信；页内评论由品牌托管"
      },
      {
        "id": "S18",
        "label": "Coffeeness · Gevi 4 in 1 Review",
        "url": "https://www.coffeeness.de/en/gevi-4-in-1-review/",
        "rel": "中 · 联盟营销站；内容更新于 2023，价格字段前后矛盾，不引用其价格"
      },
      {
        "id": "S19",
        "label": "Ratio · Eight Series 2 官网",
        "url": "https://ratiocoffee.com/products/ratio-eight-series-2-coffee-maker",
        "rel": "中高 · 官方规格和价格"
      },
      {
        "id": "S20",
        "label": "Poursteady · PS1 官网",
        "url": "https://poursteady.com/automated-pourover-coffee-machines/ps1",
        "rel": "中高 · 官方规格；官网不公开价格"
      },
      {
        "id": "S21",
        "label": "Voltage Coffee Supply · Pour-Over Coffee Machines",
        "url": "https://www.voltagecoffeesupply.com/collections/pour-over-coffee-machines",
        "rel": "中高 · 授权零售商的公开标价"
      },
      {
        "id": "S22",
        "label": "百胜图 · BAP-O2 获红顶奖提名（2022-12-17）",
        "url": "https://barsetto.com/news/details_481_847.html",
        "rel": "中 · 品牌公关稿"
      },
      {
        "id": "X1",
        "label": "X @acidsound · xBloom 最多 9 段注水（2026-06-06）",
        "url": "https://x.com/acidsound/status/2063209841318125812",
        "rel": "低–中 · 单个用户的实操记录"
      },
      {
        "id": "X2",
        "label": "X @nejikuman · 在日本租赁 xBloom（2026-08-10）",
        "url": "https://x.com/nejikuman/status/2086722413430255849",
        "rel": "低 · 个人帖子"
      },
      {
        "id": "X3",
        "label": "X @crazy_yu555666 · Gevi 水量传感器故障（2026-07-19）",
        "url": "https://x.com/crazy_yu555666/status/2079039999966851113",
        "rel": "低–中 · 单个用户；与官网评论里的水位故障一致"
      },
      {
        "id": "X4",
        "label": "X @WestinFlower · 从 Aiden 换到 Ratio Eight（2026-08-14）",
        "url": "https://x.com/WestinFlower/status/2088238197494980911",
        "rel": "低 · 个人观点"
      },
      {
        "id": "X5",
        "label": "X @jeremyjudkins_ · Aiden 用了一年以上（2026-08-30）",
        "url": "https://x.com/jeremyjudkins_/status/2094149790041030920",
        "rel": "低 · 个人帖子"
      },
      {
        "id": "X6",
        "label": "X @kotecinho · Spiral Luxe 发布帖（2026-09-30）",
        "url": "https://x.com/kotecinho/status/2105385330321055926",
        "rel": "低 · 只能说明关注度，不是使用反馈"
      },
      {
        "id": "X7",
        "label": "X @Specialon_ · Juni 是更便宜的 xBloom 竞品（2026-09-10）",
        "url": "https://x.com/Specialon_/status/2097964066954207602",
        "rel": "低 · 个人观点"
      },
      {
        "id": "X8",
        "label": "X @m_schneider · 自动机清洁频繁（2026-06-27）",
        "url": "https://x.com/m_schneider/status/2070783157922590977",
        "rel": "低 · 个人观点"
      },
      {
        "id": "X9",
        "label": "X @itswadha0 · 买了 xBloom，贵但值（2026-06-24）",
        "url": "https://x.com/itswadha0/status/2069896622125769080",
        "rel": "低 · 个人帖子"
      },
      {
        "id": "X10",
        "label": "X @nyaokiyoko · 日本售价 105,050 日元（2026-08-01）",
        "url": "https://x.com/nyaokiyoko/status/2083763500166582471",
        "rel": "低 · 电视节目转帖；价格未核实"
      }
    ]
  }
};
